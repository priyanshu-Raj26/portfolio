import type { ProjectEntry } from "../content/types";
import styles from "./project-detail.module.scss";

export default function ProjectDetail({ project }: { project: ProjectEntry }) {
  const detailsId = `project-details-${project.name
    .toLowerCase()
    .replace(/\s+/g, "-")}`;

  return (
    <details id={detailsId} className={styles.projectDetail}>
      <summary>{project.name}</summary>
      <ul>
        {project.details.map((detail) => (
          <li key={detail}>{detail}</li>
        ))}
      </ul>
    </details>
  );
}
