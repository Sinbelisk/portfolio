import type { ExperienceItem as ExperienceEntry } from "../../Data/types";
import styles from "../../Styles/Components/ui/ExperienceItem.module.css";

interface ExperienceItemProps {
  item: ExperienceEntry;
}

function ExperienceItem({ item }: ExperienceItemProps) {
  const { role, company, startLabel, endLabel, description } = item;

  return (
    <li className={styles['experience-item']}>
      <article className={styles['experience-item__card']}>
        <p className={styles['experience-item__period']}>
          <time>{startLabel}</time> — <time>{endLabel}</time>
        </p>
        <h3 className={styles['experience-item__role']}>{role}</h3>
        <p className={styles['experience-item__company']}>{company}</p>
        <p className={styles['experience-item__description']}>{description}</p>
      </article>
    </li>
  );
}

export default ExperienceItem;
