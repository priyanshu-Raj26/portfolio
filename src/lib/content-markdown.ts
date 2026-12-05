import {
  dsaPractice,
  dsaStats,
  education,
  experience,
  links,
  profile,
  projects,
  publicRepositoryCount,
  resumeLink,
  skillGroups,
} from "../content";
import type { ContentLink } from "../content/types";
import { siteUrl } from "./site-url";

const markdownAttribution = "Written in the first person by Priyanshu Raj.";

function availableText(value: string | null | undefined): string | undefined {
  if (!value || /\bTODO\b/i.test(value)) {
    return undefined;
  }

  return value;
}

function linkValue(link: ContentLink): string | undefined {
  return link.isTodo ? undefined : availableText(link.value);
}

function profileLink(label: string): string | undefined {
  const link = links.find((entry) => entry.label === label);
  return link ? linkValue(link.href) : undefined;
}

function markdownLink(label: string, value: string): string {
  const absoluteUrl = /^[a-z][a-z\d+.-]*:/i.test(value)
    ? value
    : new URL(value, siteUrl).toString();
  return `[${label}](${absoluteUrl})`;
}

function renderLinks(): string[] {
  return links.flatMap((entry) => {
    const value = linkValue(entry.href);
    if (!value) {
      return [];
    }

    const label = entry.label === "Email" ? value : entry.label;
    return [
      `- ${markdownLink(label, entry.label === "Email" ? `mailto:${value}` : value)}`,
    ];
  });
}

function renderExperience(): string[] {
  return experience.flatMap((entry) => {
    const heading = `### ${entry.role} — ${entry.organization}`;
    const meta = [entry.period, entry.location]
      .map(availableText)
      .filter((value): value is string => Boolean(value))
      .join(" · ");
    const details = entry.details
      .map(availableText)
      .filter((value): value is string => Boolean(value))
      .map((detail) => `- ${detail}`);
    const metrics =
      entry.metrics && !entry.metrics.isTodo
        ? entry.metrics.value
            .map(availableText)
            .filter((value): value is string => Boolean(value))
            .map((metric) => `- ${metric}`)
        : [];

    return [heading, ...(meta ? [meta] : []), ...details, ...metrics, ""];
  });
}

function renderEducation(): string[] {
  return education.flatMap((entry) => {
    const title = [entry.qualification, entry.field]
      .map(availableText)
      .filter((value): value is string => Boolean(value))
      .join(" / ");
    const schoolAndBoard = [entry.institution, entry.board]
      .map(availableText)
      .filter((value): value is string => Boolean(value))
      .join(" · ");
    const institution = [schoolAndBoard, entry.location]
      .map(availableText)
      .filter((value): value is string => Boolean(value))
      .join(", ");
    const details = [institution, entry.periodOrYear, entry.result]
      .map(availableText)
      .filter((value): value is string => Boolean(value));

    return [`### ${title}`, ...details, ""];
  });
}

function renderSkills(): string[] {
  return skillGroups.flatMap((group) => {
    const availableSkills = group.skills
      .map(availableText)
      .filter((value): value is string => Boolean(value));

    return availableSkills.length
      ? [`- **${group.category}:** ${availableSkills.join(", ")}`]
      : [];
  });
}

function renderDsa(): string[] {
  return [
    `- Platform: ${dsaStats.platform}`,
    `- Username: ${dsaStats.username}`,
    `- Problems solved: ${dsaStats.problemsSolved} (${dsaStats.problemsByDifficulty.easy} easy, ${dsaStats.problemsByDifficulty.medium} medium, ${dsaStats.problemsByDifficulty.hard} hard)`,
    `- Longest streak: ${dsaStats.longestStreakDays} days`,
    `- Active days in the past year: ${dsaStats.activeDaysPastYear}`,
    `- Submissions in the past year: ${dsaStats.submissionsPastYear}`,
    `- Badges: ${dsaStats.badges}, including ${dsaStats.featuredBadge}`,
    `- Contest rating: ${dsaStats.contestRating} after ${dsaStats.contests} contests; top ${dsaStats.topPercent}%`,
    `- Figures as of: ${dsaStats.figuresAsOf}`,
    `- Practice repository: ${dsaPractice.repository} (${dsaPractice.language})`,
    `- Approach: ${dsaPractice.approach}`,
  ];
}

function renderProjects(): string[] {
  return projects.flatMap((project) => {
    const period = availableText(project.period);
    const details = project.details
      .map(availableText)
      .filter((value): value is string => Boolean(value))
      .map((detail) => `- ${detail}`);
    const projectLinks = [
      { label: "Live", link: project.links.live },
      { label: "Code", link: project.links.code },
    ].flatMap(({ label, link }) => {
      const value = linkValue(link);
      return value ? [`- ${markdownLink(label, value)}`] : [];
    });

    return [
      `### ${project.name}`,
      ...(period ? [period] : []),
      availableText(project.category),
      availableText(project.description),
      `**Stack:** ${project.stack.map(availableText).filter((value): value is string => Boolean(value)).join(", ")}`,
      ...(details.length ? ["**Outcomes and details:**", ...details] : []),
      ...projectLinks,
      "",
    ].filter((line): line is string => Boolean(line));
  });
}

export function renderProfileMarkdown(title = profile.name): string {
  const headline = availableText(profile.headline);
  const location = availableText(profile.location);
  const story = availableText(profile.story);
  const approach = availableText(profile.approach);
  const careerVision = availableText(profile.careerVision);
  const roles = profile.interestedRoles
    .map(availableText)
    .filter((value): value is string => Boolean(value));
  const availability = profile.availability
    .map(availableText)
    .filter((value): value is string => Boolean(value));
  const collaborations = profile.collaborationInterests
    .map(availableText)
    .filter((value): value is string => Boolean(value));
  const resume = linkValue(resumeLink.href);

  return [
    `# ${title}`,
    "",
    markdownAttribution,
    "",
    `Canonical URL: ${siteUrl.toString()}`,
    "",
    "## Summary",
    ...(headline ? [headline] : []),
    ...(location ? [`Location: ${location}`] : []),
    ...(story ? ["", story] : []),
    ...(approach ? ["", approach] : []),
    ...(availability.length ? ["", `Availability: ${availability.join(", ")}`] : []),
    ...(roles.length ? [`Roles: ${roles.join(", ")}`] : []),
    ...(careerVision ? ["", "## Career vision", careerVision] : []),
    ...(collaborations.length
      ? ["", "## Collaboration interests", ...collaborations.map((item) => `- ${item}`)]
      : []),
    "",
    "## Experience",
    ...renderExperience(),
    "## Education",
    ...renderEducation(),
    "## Skills",
    ...renderSkills(),
    "",
    "## DSA",
    ...renderDsa(),
    "",
    "## Projects",
    ...renderProjects(),
    "## Contact",
    ...(typeof publicRepositoryCount === "number"
      ? [`- Public repositories: ${publicRepositoryCount}`]
      : []),
    ...renderLinks(),
    ...(resume ? [`- ${markdownLink("Resume (PDF)", resume)}`] : []),
    "",
  ]
    .filter((line): line is string => typeof line === "string")
    .join("\n");
}

export function renderLlmsIndex(): string {
  const email = profileLink("Email");
  const github = profileLink("GitHub");
  const linkedIn = profileLink("LinkedIn");
  const leetCode = profileLink("LeetCode");
  const headline = availableText(profile.headline);
  const roles = profile.interestedRoles
    .map(availableText)
    .filter((value): value is string => Boolean(value));

  return [
    `# ${profile.name}`,
    "",
    markdownAttribution,
    "",
    `Canonical URL: ${siteUrl.toString()}`,
    "",
    ...(headline ? [`> ${headline}`] : []),
    "",
    ...(roles.length ? [`Roles: ${roles.join(", ")}`] : []),
    `Portfolio: ${markdownLink("Full profile", "/about.md")}`,
    "",
    "## Key links",
    ...(email ? [`- ${markdownLink(email, `mailto:${email}`)}`] : []),
    ...(github ? [`- ${markdownLink("GitHub", github)}`] : []),
    ...(linkedIn ? [`- ${markdownLink("LinkedIn", linkedIn)}`] : []),
    ...(leetCode ? [`- ${markdownLink("LeetCode", leetCode)}`] : []),
    "",
    "## Featured projects",
    ...projects.slice(0, 3).flatMap((project) => {
      const link = linkValue(project.links.code) ?? linkValue(project.links.live);
      const description = availableText(project.description);
      return link
        ? [
            `- ${markdownLink(project.name, link)}${description ? ` — ${description}` : ""}`,
          ]
        : [];
    }),
    "",
    `Full profile: ${markdownLink("llms-full.txt", "/llms-full.txt")}`,
    "",
  ].join("\n");
}

export function renderAboutMarkdown(): string {
  return renderProfileMarkdown();
}

