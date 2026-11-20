import type { Profile } from "../../Data/types";
import { getIcon } from "../../Data/api";
import AvailabilityBadge from "../ui/AvailabilityBadge";
import styles from "../../Styles/Components/sections/Introduction.module.css";

const LocationIcon = getIcon("location");

interface IntroductionProps {
  profile: Profile;
  available: boolean;
}

function Introduction({ profile, available }: IntroductionProps) {
  const { name, role, tagline, location } = profile;

  return (
    <section id="home" className={styles['introduction']}>
      <div className={styles['introduction__role-row']}>
        <p className={styles['introduction__eyebrow']}>{role}</p>
        <p className={styles['introduction__location']}>
          <LocationIcon
            className={styles['introduction__location-icon']}
            aria-hidden
            focusable={false}
          />
          {location}
        </p>
      </div>
      <h1 className={styles['introduction__name']}>{name}</h1>
      <p className={styles['introduction__tagline']}>{tagline}</p>
      <div className={styles['introduction__actions']}>
        <a className={styles['introduction__primary']} href="#projects">
          Ver proyectos
        </a>
        <a className={styles['introduction__secondary']} href="#contact">
          Contacto
        </a>
        <AvailabilityBadge available={available} className={styles['introduction__availability']} />
      </div>
    </section>
  );
}

export default Introduction;
