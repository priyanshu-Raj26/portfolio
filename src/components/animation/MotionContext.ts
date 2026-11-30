"use client";

import { createContext, useContext } from "react";

export type MotionContextValue = {
  motionOff: boolean;
  reducedMotion: boolean;
  motionDisabled: boolean;
  ready: boolean;
  toggleMotion: () => void;
  stopScrolling: () => void;
  startScrolling: () => void;
  scrollTo: (target: HTMLElement) => void;
};

export const MotionContext = createContext<MotionContextValue | null>(null);

export function useMotionSettings() {
  const context = useContext(MotionContext);

  if (!context) {
    throw new Error("useMotionSettings must be used within AnimationProvider.");
  }

  return context;
}
