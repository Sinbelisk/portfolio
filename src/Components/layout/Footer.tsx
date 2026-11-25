import { getIcon } from "../../Data/api";
import styles from "../../Styles/Components/layout/Footer.module.css";

interface FooterProps {
  name: string;
  repoUrl: string;
  version: string;
}

const CodebergIcon = getIcon("codeberg");

function Footer({ name, repoUrl, version }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className={styles["footer"]}>
      <div className={styles["footer__inner"]}>
        <a
          className={styles["footer__repo-link"]}
          href={repoUrl}
          target="_blank"
          rel="noreferrer"
          aria-label="Ver el código del portafolio en Codeberg"
        >
          <CodebergIcon
            className={styles["footer__repo-icon"]}
            aria-hidden
            focusable={false}
          />
          <span>Código</span>
          <span className={styles["footer__external"]} aria-hidden>
            ↗
          </span>
        </a>
        <strong>{version}</strong>
        <p className={styles["footer__copy"]}>
          © {year} {name}
        </p>
      </div>
    </footer>
  );
}

export default Footer;
