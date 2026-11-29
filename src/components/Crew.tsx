import Experience from "./Experience";
import SectionLabel from "./shared/SectionLabel";
import styles from "./crew.module.scss";

export default function Crew() {
  return (
    <section
      id="crew"
      data-section="crew"
      className={styles.section}
      aria-labelledby="crew-title"
    >
      <SectionLabel
        id="crew-title"
        number="05"
        name="CREW"
        title="Build together."
        payoff="Ship as a team."
      />
      <div className={styles.crewGrid}>
        <Experience />
      </div>
    </section>
  );
}
