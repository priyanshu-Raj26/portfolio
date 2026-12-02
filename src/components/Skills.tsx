import { dsaPractice, dsaStats, links, skillGroups } from "../content";
import OptionalLink from "./shared/OptionalLink";
import SectionLabel, { sectionLabelStyles } from "./shared/SectionLabel";
import TagList from "./shared/TagList";
import styles from "./skills.module.scss";

function DsaStats() {
  const stats = [
    {
      label: "Problems solved",
      value: dsaStats.problemsSolved,
      suffix: ""
    },
    {
      label: "Longest streak",
      value: dsaStats.longestStreakDays,
      suffix: " days"
    },
    {
      label: "Active days / year",
      value: dsaStats.activeDaysPastYear,
      suffix: ""
    },
    {
      label: "Submissions / year",
      value: dsaStats.submissionsPastYear,
      suffix: ""
    },
    { label: "Badges", value: dsaStats.badges, suffix: "" },
    {
      label: "Contest rating",
      value: dsaStats.contestRating,
      suffix: ` · ${dsaStats.topPercent}%`
    }
  ];
  const repository = links.find((entry) => entry.label === "DSA repository");

  if (!repository) {
    throw new Error('Missing "DSA repository" link in the content layer.');
  }

  return (
    <div className={styles.dsaPanel} id="dsa" tabIndex={-1}>
      <div className={styles.dsaPanelHeader} data-reveal>
        <div>
          <p className={sectionLabelStyles.infoLabel}>
            {dsaStats.platform} / {dsaStats.username}
          </p>
          <h3>Practice, by pattern.</h3>
        </div>
        <OptionalLink
          label="DSA repository"
          href={repository.href}
          className={styles.smallLink}
          underlineSweep
        />
      </div>
      <dl className={styles.statsGrid}>
        {stats.map((stat) => (
          <div key={stat.label} data-reveal>
            <dt>{stat.label}</dt>
            <dd>
              <span
                data-count-up
                data-count-to={stat.value}
                data-count-suffix={stat.suffix}
                aria-hidden="true"
              >
                {stat.value}
                {stat.suffix}
              </span>
              <span className={styles.srOnly}>
                {stat.value}
                {stat.suffix}
              </span>
            </dd>
          </div>
        ))}
      </dl>
      <p className={styles.statsFootnote} data-reveal>
        {dsaStats.problemsByDifficulty.easy} easy /{" "}
        {dsaStats.problemsByDifficulty.medium} medium /{" "}
        {dsaStats.problemsByDifficulty.hard} hard · {dsaPractice.language} ·{" "}
        {dsaStats.figuresAsOf}
      </p>
    </div>
  );
}

export default function Skills() {
  return (
    <section
      id="ascent"
      data-section="ascent"
      className={styles.section}
      aria-labelledby="ascent-title"
    >
      <SectionLabel
        id="ascent-title"
        number="03"
        name="ASCENT"
        title="Skills in layers."
        payoff="Proof in practice."
      />
      <div className={styles.ascentGrid}>
        <div className={styles.skillsColumn} id="skills" tabIndex={-1}>
          <div
            className={styles.staircaseGuide}
            data-staircase-guide
            aria-hidden="true"
          >
            <span className={styles.staircaseDot} />
          </div>
          {skillGroups.map((group, index) => (
            <article
              className={styles.skillGroup}
              key={group.category}
              data-step={index + 1}
              data-staircase-step
              data-staircase-final={
                index === skillGroups.length - 1 ? "true" : undefined
              }
            >
              {index === skillGroups.length - 1 && (
                <span
                  className={styles.stepGlow}
                  data-staircase-glow
                  aria-hidden="true"
                />
              )}
              <span className={styles.stepMarker} aria-hidden="true">
                <span
                  className={styles.stepMarkerFill}
                  data-staircase-marker-fill
                />
              </span>
              <p className={sectionLabelStyles.infoLabel}>
                {String(index + 1).padStart(2, "0")} / {group.category}
              </p>
              <TagList items={group.skills} />
            </article>
          ))}
          <p className={styles.practiceNote} data-reveal>
            {dsaPractice.approach}
          </p>
        </div>
        <DsaStats />
      </div>
    </section>
  );
}
