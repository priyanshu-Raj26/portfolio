"use client";

import { useState, type ReactNode } from "react";
import { useMotionSettings } from "./animation/MotionContext";
import styles from "./projects.module.scss";

export default function ProjectMarqueeControls({
  children,
}: {
  children: ReactNode;
}) {
  const [userPaused, setUserPaused] = useState(false);
  const { motionDisabled } = useMotionSettings();
  const paused = userPaused || motionDisabled;

  return (
    <div
      className={styles.marqueeControls}
      data-paused={paused ? "true" : "false"}
    >
      {children}
      <button
        className={styles.pauseButton}
        type="button"
        aria-label={`${paused ? "Play" : "Pause"} projects marquee`}
        aria-pressed={paused}
        disabled={motionDisabled}
        onClick={() => setUserPaused((current) => !current)}
      >
        {paused ? "Play" : "Pause"}
      </button>
    </div>
  );
}
