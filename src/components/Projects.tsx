import { links, projects, publicRepositoryCount } from "../content";
import ProjectCard from "./ProjectCard";
import ProjectDetail from "./ProjectDetail";
import ProjectMarqueeControls from "./ProjectMarqueeControls";
import SectionLabel from "./shared/SectionLabel";
import OptionalLink from "./shared/OptionalLink";
import styles from "./projects.module.scss";

function ProjectCardSet({
  duplicate,
  githubLink,
}: {
  duplicate: boolean;
  githubLink: ReturnType<typeof getGitHubLink>;
}) {
  return (
    <div
      className={`${styles.cardSet} ${duplicate ? styles.duplicateSet : ""}`}
      aria-hidden={duplicate || undefined}
    >
      {projects.map((project, index) => (
        <ProjectCard
          key={project.name}
          project={project}
          index={index}
          duplicate={duplicate}
        />
      ))}
      <article
        className={`${styles.projectCard} ${styles.moreProjectCard}`}
        data-project-card
      >
        <div className={styles.moreCard}>
          <h3>More on GitHub</h3>
          <p>{publicRepositoryCount} public repositories on GitHub</p>
          {githubLink && (
            <OptionalLink
              label="More on GitHub"
              href={githubLink}
              className={styles.moreLink}
              tabIndex={duplicate ? -1 : undefined}
            />
          )}
        </div>
      </article>
    </div>
  );
}

function getGitHubLink() {
  return links.find((link) => link.label === "GitHub")?.href;
}

export default function Projects() {
  const githubLink = getGitHubLink();

  return (
    <section
      id="projects"
      data-section="artifacts"
      className={styles.section}
      tabIndex={-1}
      aria-labelledby="artifacts-title"
    >
      <SectionLabel
        id="artifacts-title"
        number="04"
        name="ARTIFACTS"
        title="Projects built."
        payoff="Details matter."
      />
      <ProjectMarqueeControls>
        <div
          className={styles.projectRow}
          role="region"
          tabIndex={0}
          aria-label="Projects, scrollable row"
        >
          <div className={styles.projectTrack}>
            <ProjectCardSet duplicate={false} githubLink={githubLink} />
            <ProjectCardSet duplicate githubLink={githubLink} />
          </div>
        </div>
      </ProjectMarqueeControls>
      <div
        className={styles.projectDetails}
        aria-label="Project details"
        role="group"
        data-reveal-details
      >
        {projects.map((project) => (
          <ProjectDetail key={project.name} project={project} />
        ))}
      </div>
    </section>
  );
}
