"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode
} from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "../../lib/gsap";
import { MotionContext } from "./MotionContext";
import MotionToggle from "./MotionToggle";
import ScrollRevealController from "./ScrollRevealController";
import ActiveSectionController from "./ActiveSectionController";
import MicroInteractionController from "./MicroInteractionController";
import ScrambleTextController from "./ScrambleTextController";

const MOTION_STORAGE_KEY = "portfolio-motion-off";

export default function AnimationProvider({
  children
}: {
  children: ReactNode;
}) {
  const [motionOff, setMotionOff] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [ready, setReady] = useState(false);
  const motionDisabled = !ready || motionOff || reducedMotion;
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const initializePreferences = () => {
      try {
        setMotionOff(
          window.localStorage.getItem(MOTION_STORAGE_KEY) === "true"
        );
      } catch (error) {
        console.warn("Unable to read the saved motion preference.", error);
      }

      setReducedMotion(mediaQuery.matches);
      setReady(true);
    };
    const initializeTimer = window.setTimeout(initializePreferences, 0);
    const updateReducedMotion = () => setReducedMotion(mediaQuery.matches);

    mediaQuery.addEventListener("change", updateReducedMotion);

    return () => {
      window.clearTimeout(initializeTimer);
      mediaQuery.removeEventListener("change", updateReducedMotion);
    };
  }, []);

  useEffect(() => {
    if (!ready) return;

    const root = document.documentElement;

    if (motionOff) {
      root.setAttribute("data-motion", "off");
    } else {
      root.removeAttribute("data-motion");
    }

    try {
      if (motionOff) {
        window.localStorage.setItem(MOTION_STORAGE_KEY, "true");
      } else {
        window.localStorage.removeItem(MOTION_STORAGE_KEY);
      }
    } catch (error) {
      console.warn("Unable to save the motion preference.", error);
    }
  }, [motionOff, ready]);

  useEffect(
    () => () => {
      document.documentElement.removeAttribute("data-motion");
    },
    []
  );

  useEffect(() => {
    if (motionDisabled) return;

    const lenis = new Lenis({
      autoRaf: false,
      anchors: true
    });
    lenisRef.current = lenis;
    const removeScrollListener = lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);

    gsap.ticker.lagSmoothing(0);
    gsap.ticker.add(tick);

    return () => {
      gsap.ticker.remove(tick);
      removeScrollListener();
      lenis.destroy();
      if (lenisRef.current === lenis) {
        lenisRef.current = null;
      }
      gsap.ticker.lagSmoothing(500, 33);
    };
  }, [motionDisabled]);

  const toggleMotion = useCallback(() => {
    setMotionOff((current) => !current);
  }, []);
  const stopScrolling = useCallback(() => {
    lenisRef.current?.stop();
  }, []);
  const startScrolling = useCallback(() => {
    lenisRef.current?.start();
  }, []);
  const scrollTo = useCallback(
    (target: HTMLElement) => {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(target, { force: true });
        return;
      }

      target.scrollIntoView({
        behavior: motionDisabled ? "instant" : "smooth",
        block: "start"
      });
    },
    [motionDisabled]
  );

  const contextValue = useMemo(
    () => ({
      motionOff,
      reducedMotion,
      motionDisabled,
      ready,
      toggleMotion,
      stopScrolling,
      startScrolling,
      scrollTo
    }),
    [
      motionOff,
      reducedMotion,
      motionDisabled,
      ready,
      toggleMotion,
      stopScrolling,
      startScrolling,
      scrollTo
    ]
  );

  return (
    <MotionContext.Provider value={contextValue}>
      {children}
      <ScrollRevealController />
      <ActiveSectionController />
      <MicroInteractionController />
      <ScrambleTextController />
      <MotionToggle />
    </MotionContext.Provider>
  );
}
