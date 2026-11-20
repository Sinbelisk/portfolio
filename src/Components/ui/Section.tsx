import type { ReactNode } from "react";
import styles from "../../Styles/Components/ui/Section.module.css";

export type SectionAccent =
  "about" | "skills" | "projects" | "experience" | "contact";

const accentClass: Record<SectionAccent, string> = {
  about: styles["section--about"],
  skills: styles["section--skills"],
  projects: styles["section--projects"],
  experience: styles["section--experience"],
  contact: styles["section--contact"],
};

interface SectionProps {
  id: string;
  title: string;
  accent: SectionAccent;
  titleExtra?: ReactNode;
  children: ReactNode;
}

// Shared block wrapper: consistent spacing and per-section accent color
function Section({ id, title, accent, titleExtra, children }: SectionProps) {
  return (
    <section
      id={id}
      className={`${styles["section"]} ${accentClass[accent]}`}
    >
      <header className={styles["section__head"]}>
        <h2 className={styles["section__title"]}>{title}</h2>
        {titleExtra}
      </header>
      {children}
    </section>
  );
}

export default Section;
