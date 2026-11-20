import type { Project } from "../../Data/types";
import TagList from "./TagList";
import styles from "../../Styles/Components/ui/ProjectCard.module.css";

interface ProjectCardProps {
  project: Project;
}

function ProjectCard({ project }: ProjectCardProps) {
  const {
    title,
    date,
    dateLabel,
    description,
    roles,
    technologies,
    repoUrl,
    developing = false,
  } = project;

  return (
    <article className={styles['project-card']}>
      <header className={styles['project-card__head']}>
        <h3 className={styles['project-card__title']}>{title}</h3>
        <div className={styles['project-card__meta']}>
          {developing && <span className={styles['project-card__badge']}>Desarrollando</span>}
          <time className={styles['project-card__date']} dateTime={date}>
            {dateLabel}
          </time>
        </div>
      </header>
      <p className={styles['project-card__description']}>{description}</p>
      {roles && roles.length > 0 && (
        <p className={styles['project-card__roles']}>
          <span className={styles['project-card__roles-label']}>
            {roles.length === 1 ? "Rol" : "Roles"}:
          </span>{" "}
          {roles.join(", ")}
        </p>
      )}
      <TagList items={technologies} />
      {repoUrl && (
        <a
          className={styles['project-card__repo']}
          href={repoUrl}
          target="_blank"
          rel="noreferrer"
        >
          Ver repositorio
        </a>
      )}
    </article>
  );
}

export default ProjectCard;
