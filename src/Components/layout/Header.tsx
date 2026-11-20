import type { NavLink, Theme } from "../../Data/types";
import { useActiveSection } from "../../hooks/useActiveSection";
import ThemeToggle from "./ThemeToggle";
import styles from "../../Styles/Components/layout/Header.module.css";

interface HeaderProps {
  brandName: string;
  navLinks: NavLink[];
  theme: Theme;
  onToggleTheme: () => void;
  hideExtras: boolean;
}

function Header({
  brandName,
  navLinks,
  theme,
  onToggleTheme,
  hideExtras = true,
}: HeaderProps) {
  const activeHref = useActiveSection(navLinks);

  return (
    <header className={styles["header"]}>
      <a className={styles["header__brand"]} href="#top" hidden={hideExtras}>
        {brandName}
      </a>
      <nav className={styles["header__nav"]} aria-label="Navegación principal">
        <ul className={styles["header__nav-list"]}>
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                className={styles["header__link"]}
                href={link.href}
                aria-current={activeHref === link.href ? "location" : undefined}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div className={styles["header__toggle"]}>
        <ThemeToggle
          theme={theme}
          onToggle={onToggleTheme}
          hidden={hideExtras}
        />
      </div>
    </header>
  );
}

export default Header;
