"use client";

import { useEffect } from "react";
import { useMotionSettings } from "./MotionContext";

const glyphs = ["0", "1", "/", "·", "—"];
const letterOrDigit = /[\p{L}\p{N}]/u;
const enteredElements = new WeakSet<HTMLElement>();

type ScrambleState = {
  frame: number;
  originalText: string;
  originalMinWidth: string;
};

export default function ScrambleTextController() {
  const { motionDisabled } = useMotionSettings();

  useEffect(() => {
    if (motionDisabled) return;

    const hoverPointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)",
    );
    const elements = Array.from(
      document.querySelectorAll<HTMLElement>("[data-scramble]"),
    );
    const states = new Map<HTMLElement, ScrambleState>();
    const pendingTimers = new Set<number>();
    let observer: IntersectionObserver;

    const getTextNode = (element: HTMLElement) =>
      element.matches("[data-scramble-text]")
        ? element
        : element.querySelector<HTMLElement>("[data-scramble-text]");

    const runScramble = (element: HTMLElement, once = false) => {
      if (once && enteredElements.has(element)) return;
      if (states.has(element)) return;
      const textNode = getTextNode(element);
      if (!textNode) return;

      const originalText = textNode.textContent ?? "";
      const characters = Array.from(originalText);
      const letterCount = characters.filter((character) =>
        letterOrDigit.test(character),
      ).length;
      if (!letterCount) return;

      const originalMinWidth = textNode.style.minWidth;
      const width = textNode.getBoundingClientRect().width;
      textNode.style.minWidth = `${width}px`;

      const duration = Math.min(700, Math.max(420, letterCount * 40));
      const startedAt = performance.now();
      let previousUpdate = startedAt - 40;
      let frame = 0;
      const state: ScrambleState = {
        frame: 0,
        originalText,
        originalMinWidth,
      };
      states.set(element, state);
      if (once) enteredElements.add(element);

      const finish = () => {
        cancelAnimationFrame(frame);
        textNode.textContent = originalText;
        textNode.style.minWidth = originalMinWidth;
        states.delete(element);
      };

      const update = (now: number) => {
        if (now - previousUpdate >= 40 || now - startedAt >= duration) {
          previousUpdate = now;
          const progress = Math.min((now - startedAt) / duration, 1);
          const resolvedCount = Math.min(
            letterCount,
            Math.floor(progress * letterCount + Math.random() * 0.8),
          );
          let lettersSeen = 0;

          textNode.textContent = characters
            .map((character) => {
              if (!letterOrDigit.test(character)) return character;
              const output =
                lettersSeen < resolvedCount
                  ? character
                  : glyphs[Math.floor(Math.random() * glyphs.length)];
              lettersSeen += 1;
              return output;
            })
            .join("");

          if (progress === 1) {
            finish();
            return;
          }
        }

        frame = requestAnimationFrame(update);
        state.frame = frame;
      };

      frame = requestAnimationFrame(update);
      state.frame = frame;
    };

    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (
            entry.isIntersecting &&
            entry.intersectionRatio >= 0.6 &&
            entry.target instanceof HTMLElement
          ) {
            runScramble(entry.target, true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.6 },
    );

    const hoverTargets = elements.filter(
      (element) => element.dataset.scramble === "hover",
    );
    const enterTargets = elements.filter(
      (element) => element.dataset.scramble === "enter",
    );

    const onPointerEnter = (event: PointerEvent) => {
      if (
        event.pointerType === "mouse" &&
        event.currentTarget instanceof HTMLElement
      ) {
        runScramble(event.currentTarget);
      }
    };

    const addHoverListeners = () => {
      if (!hoverPointer.matches) return;
      hoverTargets.forEach((element) => {
        element.addEventListener("pointerenter", onPointerEnter);
      });
    };
    const removeHoverListeners = () => {
      hoverTargets.forEach((element) => {
        element.removeEventListener("pointerenter", onPointerEnter);
      });
    };
    const updateHoverListeners = () => {
      removeHoverListeners();
      addHoverListeners();
    };

    enterTargets.forEach((element) => {
      const bounds = element.getBoundingClientRect();
      const alreadyVisible =
        bounds.bottom > 0 &&
        bounds.top < window.innerHeight &&
        bounds.right > 0 &&
        bounds.left < window.innerWidth;
      if (alreadyVisible) {
        const timer = window.setTimeout(() => {
          pendingTimers.delete(timer);
          runScramble(element, true);
        }, 200);
        pendingTimers.add(timer);
      } else {
        observer.observe(element);
      }
    });

    hoverPointer.addEventListener("change", updateHoverListeners);
    addHoverListeners();

    return () => {
      hoverPointer.removeEventListener("change", updateHoverListeners);
      removeHoverListeners();
      observer.disconnect();
      pendingTimers.forEach((timer) => window.clearTimeout(timer));
      pendingTimers.clear();
      states.forEach((state, element) => {
        cancelAnimationFrame(state.frame);
        const textNode = getTextNode(element);
        if (textNode) {
          textNode.textContent = state.originalText;
          textNode.style.minWidth = state.originalMinWidth;
        }
      });
      states.clear();
    };
  }, [motionDisabled]);

  return null;
}
