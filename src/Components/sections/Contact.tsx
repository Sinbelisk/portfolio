import type { Profile, SocialLink } from "../../Data/types";
import { getIcon } from "../../Data/api";
import Section from "../ui/Section";
import AvailabilityBadge from "../ui/AvailabilityBadge";
import styles from "../../Styles/Components/sections/Contact.module.css";

interface ContactProps {
  profile: Profile;
  socialLinks: SocialLink[];
  available: boolean;
}

function Contact({ profile, socialLinks, available }: ContactProps) {
  return (
    <Section
      id="contact"
      title="Contacto"
      accent="contact"
      titleExtra={<AvailabilityBadge available={available} />}
    >
      <p className={styles['contact']}>{profile.contactMessage}</p>
      <div className={styles['contact__primary']}>
        <a className={styles['contact__mail']} href={`mailto:${profile.email}`}>
          Mail me
        </a>
        <span className={styles['contact__email']}>{profile.email}</span>
      </div>
      <p className={styles['contact__social-message']}>{profile.socialMessage}</p>
      <ul className={styles['contact__social']}>
        {socialLinks.map((link) => {
          const Icon = getIcon(link.label);
          return (
            <li key={link.href}>
              <a
                className={styles['contact__social-link']}
                href={link.href}
                target="_blank"
                rel="noreferrer"
              >
                <Icon className={styles['contact__icon']} aria-hidden focusable={false} />
                {link.label}
              </a>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}

export default Contact;
