import { profile } from "../content";
import MotionToggle from "./animation/MotionToggle";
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
      <MotionToggle />
      <a href="#main-content">Back to top ↑</a>
    </footer>
  );
}
