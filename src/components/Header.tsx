import { navigation } from "../content";
import MobileMenu from "./MobileMenu";
import styles from "./header.module.scss";

export default function Header() {
  const sectionLinks = navigation.filter((entry) => entry.id !== "contact");

  return (
    <header id="site-header" data-section="header" className={styles.header}>
      <nav
        className={styles.headerNav}
        aria-label="Section navigation"
        data-section-navigation
      >
        {sectionLinks.map((entry) => (
          <a
            key={entry.id}
            href={`#${entry.id}`}
            data-scramble="hover"
            aria-label={entry.label}
          >
            <span data-scramble-text>{entry.label}</span>
          </a>
        ))}
      </nav>
      <a
        id="desktop-contact-cta"
        className={styles.headerCta}
        href="#contact"
        data-magnetic
        data-scramble="hover"
        aria-label="Let's talk"
      >
        <span data-scramble-text>Let&apos;s talk</span>
        <span aria-hidden="true" data-arrow-direction="diagonal">
          ↗
        </span>
      </a>
      <div className={styles.mobileMenu}>
        <MobileMenu />
      </div>
    </header>
  );
}
