import { links, projects, publicRepositoryCount } from "../content";
import ProjectCard from "./ProjectCard";
import ProjectDetail from "./ProjectDetail";
import SectionLabel from "./shared/SectionLabel";
import OptionalLink from "./shared/OptionalLink";
import styles from "./projects.module.scss";

export default function Projects() {
  const githubLink = links.find((link) => link.label === "GitHub")?.href;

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
      <div
        className={styles.projectRow}
        role="region"
        tabIndex={0}
        aria-label="Projects, scrollable row"
      >
        {projects.map((project, index) => (
          <ProjectCard key={project.name} project={project} index={index} />
        ))}
        <article className={styles.projectCard}>
          <div className={styles.moreCard}>
            <h3>More on GitHub</h3>
            <p>{publicRepositoryCount} public repositories on GitHub</p>
            {githubLink && (
              <OptionalLink
                label="More on GitHub"
                href={githubLink}
                className={styles.moreLink}
              />
            )}
          </div>
        </article>
      </div>
      <div className={styles.projectDetails} aria-label="Project details">
        {projects.map((project) => (
          <ProjectDetail key={project.name} project={project} />
        ))}
      </div>
    </section>
  );
}
