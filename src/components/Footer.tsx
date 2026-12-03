import { profile } from "../content";
import StatusDot from "./shared/StatusDot";
import styles from "./footer.module.scss";

export default function Footer() {
  return (
    <footer
      id="site-footer"
      data-section="footer"
      className={styles.footer}
    >
      <p className={styles.status}>
        <StatusDot />
        STATUS / {profile.availability[0]}
      </p>
      <a
        className={styles.backToTop}
        href="#main-content"
        data-scramble="hover"
        aria-label="Back to top"
      >
        <span data-scramble-text>Back to top</span>{" "}
        <span aria-hidden="true" data-arrow-direction="up">
          ↑
        </span>
      </a>
    </footer>
  );
}
