import type { Profile } from "../../Data/types";
import Section from "../ui/Section";
import styles from "../../Styles/Components/sections/About.module.css";
interface AboutProps {
  profile: Profile;
}

function About({ profile }: AboutProps) {
  const paragraphs = profile.about.split(/\n{2,}/);

  return (
    <Section id="about" title="Sobre mí" accent="about">
      <div className={styles["about"]}>
        <div className={styles["about__text"]}>
          {paragraphs.map((paragraph, index) => (
            <p key={index} className={styles["about__paragraph"]}>
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </Section>
  );
}

export default About;
