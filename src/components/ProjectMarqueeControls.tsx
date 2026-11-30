"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { projects } from "../content";
import { useMotionSettings } from "./animation/MotionContext";
import styles from "./projects.module.scss";

const projectNames = [...projects.map((project) => project.name), "More on GitHub"];
const cardSelector = `.${styles.cardSet}:not(.${styles.duplicateSet}) [data-project-card]`;

export default function ProjectMarqueeControls({
  children,
}: {
  children: ReactNode;
}) {
  const [userPaused, setUserPaused] = useState(false);
  const { motionDisabled } = useMotionSettings();
  const paused = userPaused || motionDisabled;
  const controlsRef = useRef<HTMLDivElement>(null);
  const [activeCard, setActiveCard] = useState(0);

  useEffect(() => {
    const root = controlsRef.current;
    const row = root?.querySelector<HTMLElement>(`.${styles.projectRow}`);
    const cards = Array.from(
      root?.querySelectorAll<HTMLElement>(cardSelector) ?? [],
    );
    if (!row || cards.length === 0) return;

    let frame = 0;
    const updateActiveCard = () => {
      frame = 0;
      const maxScroll = row.scrollWidth - row.clientWidth;

      if (row.scrollLeft <= 4) {
        setActiveCard(0);
        return;
      }

      if (row.scrollLeft + row.clientWidth >= row.scrollWidth - 4) {
        setActiveCard(cards.length - 1);
        return;
      }

      const style = window.getComputedStyle(row);
      const scrollPaddingLeft = Number.parseFloat(style.scrollPaddingLeft) || 0;
      const snapLine = row.getBoundingClientRect().left + row.clientLeft + scrollPaddingLeft;
      let closestIndex = 0;
      let closestDistance = Number.POSITIVE_INFINITY;

      cards.forEach((card, index) => {
        const distance = Math.abs(card.getBoundingClientRect().left - snapLine);
        if (distance < closestDistance) {
          closestIndex = index;
          closestDistance = distance;
        }
      });

      setActiveCard(closestIndex);
    };
    const scheduleUpdate = () => {
      if (!frame) {
        frame = window.requestAnimationFrame(updateActiveCard);
      }
    };

    row.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });
    const resizeObserver =
      typeof ResizeObserver === "undefined"
        ? null
        : new ResizeObserver(scheduleUpdate);
    resizeObserver?.observe(row);
    cards.forEach((card) => resizeObserver?.observe(card));
    scheduleUpdate();

    return () => {
      row.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      resizeObserver?.disconnect();
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  const scrollToCard = (index: number) => {
    const root = controlsRef.current;
    const row = root?.querySelector<HTMLElement>(`.${styles.projectRow}`);
    const card = root?.querySelectorAll<HTMLElement>(cardSelector)[index];
    if (!row || !card) return;

    const scrollPaddingLeft =
      Number.parseFloat(window.getComputedStyle(row).scrollPaddingLeft) || 0;
    const rowLeft = row.getBoundingClientRect().left + row.clientLeft;
    const cardLeft = card.getBoundingClientRect().left;
    setActiveCard(index);
    row.scrollTo({
      left: row.scrollLeft + cardLeft - rowLeft - scrollPaddingLeft,
      behavior: motionDisabled ? "instant" : "smooth",
    });
  };

  return (
    <div
      ref={controlsRef}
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
      <div
        className={styles.pagination}
        role="group"
        aria-label="Project pagination"
      >
        {projectNames.map((name, index) => (
          <button
            key={name}
            className={styles.paginationDot}
            type="button"
            aria-label={`Go to project ${index + 1} of ${projectNames.length}: ${name}`}
            aria-current={activeCard === index ? "true" : undefined}
            onClick={() => scrollToCard(index)}
          >
            <span className={styles.paginationDotVisual} aria-hidden="true" />
          </button>
        ))}
      </div>
    </div>
  );
}
