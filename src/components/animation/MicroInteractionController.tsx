"use client";

import { useEffect, useRef } from "react";
import { gsap } from "../../lib/gsap";
import { useMotionSettings } from "./MotionContext";
import styles from "./micro-interactions.module.scss";

export default function MicroInteractionController() {
  const progressRef = useRef<HTMLDivElement>(null);
  const { motionDisabled } = useMotionSettings();

  useEffect(() => {
    const progress = progressRef.current;
    if (motionDisabled || !progress) return;

    const tween = gsap.fromTo(
      progress,
      { scaleX: 0 },
      {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: document.documentElement,
          start: 0,
          end: "max",
          scrub: true,
          invalidateOnRefresh: true,
        },
      },
    );

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [motionDisabled]);

  useEffect(() => {
    if (motionDisabled) return;

    const hoverPointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)",
    );
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    let removeMagnets = () => {};

    const setupMagnets = () => {
      removeMagnets();
      if (!hoverPointer.matches || reducedMotion.matches) return;

      const cleanups = Array.from(
        document.querySelectorAll<HTMLElement>("[data-magnetic]"),
      ).map((element) => {
        const xTo = gsap.quickTo(element, "x", {
          duration: 0.35,
          ease: "elastic.out(1, 0.6)",
        });
        const yTo = gsap.quickTo(element, "y", {
          duration: 0.35,
          ease: "elastic.out(1, 0.6)",
        });
        const onPointerMove = (event: PointerEvent) => {
          const bounds = element.getBoundingClientRect();
          const offsetX = event.clientX - (bounds.left + bounds.width / 2);
          const offsetY = event.clientY - (bounds.top + bounds.height / 2);
          const distance = Math.hypot(offsetX, offsetY) || 1;
          const strength = Math.min(distance, 6) / distance;
          xTo(offsetX * strength);
          yTo(offsetY * strength);
        };
        const onPointerLeave = () => {
          xTo(0);
          yTo(0);
        };

        element.addEventListener("pointermove", onPointerMove, {
          passive: true,
        });
        element.addEventListener("pointerleave", onPointerLeave);

        return () => {
          element.removeEventListener("pointermove", onPointerMove);
          element.removeEventListener("pointerleave", onPointerLeave);
          gsap.killTweensOf(element, "x,y");
          gsap.set(element, { clearProps: "x,y" });
        };
      });

      removeMagnets = () => {
        cleanups.forEach((cleanup) => cleanup());
      };
    };

    const updateMagnets = () => setupMagnets();
    hoverPointer.addEventListener("change", updateMagnets);
    reducedMotion.addEventListener("change", updateMagnets);
    setupMagnets();

    return () => {
      hoverPointer.removeEventListener("change", updateMagnets);
      reducedMotion.removeEventListener("change", updateMagnets);
      removeMagnets();
    };
  }, [motionDisabled]);

  if (motionDisabled) return null;

  return (
    <div
      ref={progressRef}
      className={styles.scrollProgress}
      aria-hidden="true"
    />
  );
}
