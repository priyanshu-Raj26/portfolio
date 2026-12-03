import { profile, publicRepositoryCount, resumeLink } from "../content";
import { Fragment } from "react";
import { sectionLabelStyles } from "./shared/SectionLabel";
import PhotoImage, { photoImageStyles } from "./shared/PhotoImage";
import StatusDot from "./shared/StatusDot";
import styles from "./hero.module.scss";

export default function Hero() {
  return (
    <section
      id="signal"
      data-section="signal"
      className={styles.hero}
      aria-labelledby="hero-title"
    >
      <div className={styles.heroCopy}>
        <p
          className={`${sectionLabelStyles.sectionLabel} ${styles.heroLabel}`}
        >
          <span data-scramble="enter" data-scramble-text>
            01
          </span>{" "}
          <span data-scramble="enter" data-scramble-text>
            / SIGNAL
          </span>
        </p>
        <p className={styles.heroKicker}>Backend-first. Built to ship.</p>
        <h1 id="hero-title" className={styles.heroTitle}>
          {profile.name.split(" ").map((part, index) => (
            <Fragment key={part}>
              {index > 0 ? " " : null}
              <span className={styles.heroNameLine}>{part}</span>
            </Fragment>
          ))}
        </h1>
        <p className={styles.heroRole}>{profile.headline}</p>
        <div className={styles.availability}>
          <StatusDot />
          {profile.availability[0]}
        </div>
        <div className={styles.heroActions}>
          <a
            className={styles.primaryAction}
            href="#projects"
            data-magnetic
            data-scramble="hover"
            aria-label="View my work"
          >
            <span data-scramble-text>View my work</span>
            <span
              className={styles.buttonArrow}
              aria-hidden="true"
              data-arrow-direction="down"
            >
              ↓
            </span>
          </a>
          <a
            className={styles.secondaryAction}
            href={resumeLink.href.value}
            aria-label="Resume (PDF)"
            target="_blank"
            rel="noopener noreferrer"
            data-magnetic
            data-scramble="hover"
          >
            <span data-scramble-text>Resume</span>
          </a>
        </div>
        <dl className={styles.heroMetadata}>
          <div>
            <dt>Location</dt>
            <dd>{profile.location}</dd>
          </div>
          <div>
            <dt>Public repositories</dt>
            <dd>{publicRepositoryCount}</dd>
          </div>
        </dl>
        <div className={styles.barcode} aria-hidden="true" />
      </div>
      <figure className={styles.heroPortrait}>
        <span className={styles.outlineWord} aria-hidden="true">
          SIGNAL
        </span>
        <div className={styles.portraitFrame}>
          <PhotoImage
            name="hero"
            priority
            sizes="(max-width: 767px) min(80vw, 26rem), (max-width: 1280px) 42vw, 36vw"
            className={styles.portraitPhoto}
          />
          <span className={styles.frameCorner} aria-hidden="true" />
        </div>
        <figcaption className={photoImageStyles.imageCaption}>
          <span>01 / Portrait</span>
          <span>Patna, India</span>
        </figcaption>
      </figure>
    </section>
  );
}
