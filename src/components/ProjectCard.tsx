import { images, type ProjectImageName } from "../content/images";
import type { ProjectEntry } from "../content/types";
import ProjectFrame from "./ProjectFrame";
import ProjectDetailsLink from "./ProjectDetailsLink";
import OptionalLink from "./shared/OptionalLink";
import TagList from "./shared/TagList";
import styles from "./project-card.module.scss";

const projectImages: Record<string, ProjectImageName> = {
  BuildTrack: "buildtrack",
  TravelStay: "travelstay",
  Stocksense: "stocksence",
  "Yarron Chat": "yarron-chat",
  UserBase: "userbase",
};

export default function ProjectCard({
  project,
  index,
}: {
  project: ProjectEntry;
  index: number;
}) {
  const imageName = projectImages[project.name];

  if (!imageName) {
    throw new Error(`Missing image mapping for the ${project.name} project.`);
  }

  const image = images[imageName];
  if (!image) {
    throw new Error(`Missing processed image for the ${project.name} project.`);
  }

  const altText =
    image.alt.isTodo || !image.alt.value
      ? `${project.name} project screenshot`
      : image.alt.value;
  const detailsId = `project-details-${project.name
    .toLowerCase()
    .replace(/\s+/g, "-")}`;

  return (
    <article className={styles.projectCard}>
      <span className={styles.cardIndex} aria-hidden="true">
        {String(index + 1).padStart(2, "0")}
      </span>
      <ProjectFrame
        image={image}
        alt={altText}
        projectName={project.name}
      />
      <div className={styles.projectBody}>
        <h3>{project.name}</h3>
        <p className={styles.projectDescription}>{project.description}</p>
        <TagList items={project.stack.slice(0, 4)} />
        <div className={styles.projectLinks}>
          <OptionalLink label="Live" href={project.links.live} />
          <OptionalLink label="Code" href={project.links.code} />
          <ProjectDetailsLink detailsId={detailsId} />
        </div>
      </div>
    </article>
  );
}
