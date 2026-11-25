import type { CSSProperties } from "react";
import { getIconEntry } from "../../Data/api";
import styles from "../../Styles/Components/ui/SkillList.module.css";

interface SkillListProps {
  items: string[];
}

// Stylized skill pills: brand-colored icon + name
function SkillList({ items }: SkillListProps) {
  return (
    <ul className={styles["skill-list"]}>
      {items.map((name) => {
        const { icon: Icon, color } = getIconEntry(name);
        return (
          <li key={name} className={styles["skill-list__item"]}>
            <Icon
              className={styles["skill-list__icon"]}
              style={{ "--skill-color": color } as CSSProperties}
              aria-hidden
              focusable={false}
            />
            {name}
          </li>
        );
      })}
    </ul>
  );
}

export default SkillList;
