"use client";

import { useMotionSettings } from "./MotionContext";
import styles from "./motion-toggle.module.scss";

export default function MotionToggle() {
  const { motionOff, reducedMotion, ready, toggleMotion } =
    useMotionSettings();

  return (
    <button
      className={styles.toggle}
      type="button"
      aria-pressed={motionOff}
      aria-label={`Turn motion ${motionOff ? "on" : "off"}`}
      aria-describedby={reducedMotion ? "motion-system-preference" : undefined}
      disabled={!ready}
      onClick={toggleMotion}
    >
      <span className={styles.icon} aria-hidden="true" />
      Motion {motionOff ? "Off" : "On"}
      {reducedMotion && (
        <span id="motion-system-preference" className={styles.srOnly}>
          System reduced-motion preference is active.
        </span>
      )}
    </button>
  );
}
