"use client";

import { useEffect } from "react";
import { gsap, ScrollTrigger } from "../../lib/gsap";
import { useMotionSettings } from "./MotionContext";

const sectionSelector =
  "#about, #ascent, #crew, #career-vision, #contact, #projects";
const batchSelectors = [
  "[data-reveal]",
  "[data-reveal-tag]",
  "[data-reveal-details] > details > ul > li",
];

function isInViewport(element: HTMLElement): boolean {
  const bounds = element.getBoundingClientRect();
  return bounds.bottom > 0 && bounds.top < window.innerHeight;
}

function uniqueElements(selectors: string[], roots: HTMLElement[]): HTMLElement[] {
  const elements = new Set<HTMLElement>();

  roots.forEach((root) => {
    selectors.forEach((selector) => {
      root.querySelectorAll<HTMLElement>(selector).forEach((element) => {
        elements.add(element);
      });
    });
  });

  return Array.from(elements);
}

export default function ScrollRevealController() {
  const { motionDisabled } = useMotionSettings();

  useEffect(() => {
    if (motionDisabled) return;

    let active = true;
    let context: ReturnType<typeof gsap.context> | undefined;
    let setupFrame = 0;
    const activeAnimations: gsap.core.Animation[] = [];
    const finalCounters = Array.from(
      document.querySelectorAll<HTMLElement>("[data-count-up]"),
    );

    const setup = () => {
      if (!active || document.documentElement.dataset.motion === "off") {
        return;
      }

      context = gsap.context(() => {
        const roots = Array.from(
          document.querySelectorAll<HTMLElement>(sectionSelector),
        );
        const triggers: ScrollTrigger[] = [];

        const prepare = (
          element: HTMLElement,
          initial: gsap.TweenVars = { opacity: 0, y: 24 },
        ) => {
          if (isInViewport(element)) return false;
          gsap.set(element, initial);
          return true;
        };

        const animate = (
          elements: HTMLElement[],
          options: { stagger?: number; clipPath?: boolean } = {},
        ) => {
          if (!elements.length) return;
          const animatedProperties: gsap.TweenVars = {
            opacity: 1,
            duration: options.clipPath ? 0.9 : 0.7,
            ease: "power3.out",
            stagger: options.stagger ?? 0,
            onStart: () => {
              gsap.set(elements, {
                willChange: options.clipPath ? "clip-path" : "transform, opacity",
              });
            },
            onComplete: () => {
              gsap.set(elements, { clearProps: "willChange" });
            },
          };

          if (options.clipPath) {
            animatedProperties.clipPath = "inset(0% 0 0 0)";
          } else {
            animatedProperties.y = 0;
          }

          activeAnimations.push(gsap.to(elements, animatedProperties));
        };

        const addRevealTrigger = (
          element: HTMLElement,
          callback: () => void,
        ) => {
          if (!prepare(element)) return;
          triggers.push(
            ScrollTrigger.create({
              trigger: element,
              start: "top 85%",
              once: true,
              onEnter: callback,
            }),
          );
        };

        const labels = uniqueElements(["[data-reveal-label]"], roots);
        labels.forEach((label) => {
          addRevealTrigger(label, () => animate([label]));
        });

        roots.forEach((root) => {
          root
            .querySelectorAll<HTMLElement>("h2[data-reveal-heading]")
            .forEach((heading) => {
              if (isInViewport(heading)) return;
              const titleWords = Array.from(
                heading.querySelectorAll<HTMLElement>(
                  "[data-reveal-title-word]",
                ),
              );
              const payoff = heading.querySelector<HTMLElement>(
                "[data-reveal-payoff]",
              );
              const headingTargets = [...titleWords, ...(payoff ? [payoff] : [])];
              headingTargets.forEach((target) => {
                gsap.set(target, { opacity: 0, y: 24 });
              });
              triggers.push(
                ScrollTrigger.create({
                  trigger: heading,
                  start: "top 85%",
                  once: true,
                  onEnter: () => {
                    const titleDuration = 0.7;
                    const titleStagger = 0.06;
                    if (titleWords.length) {
                      activeAnimations.push(
                        gsap.to(titleWords, {
                          opacity: 1,
                          y: 0,
                          duration: titleDuration,
                          stagger: titleStagger,
                          ease: "power3.out",
                          onStart: () =>
                            gsap.set(titleWords, {
                              willChange: "transform, opacity",
                            }),
                          onComplete: () =>
                            gsap.set(titleWords, { clearProps: "willChange" }),
                        }),
                      );
                    }
                    if (payoff) {
                      activeAnimations.push(
                        gsap.to(payoff, {
                          opacity: 1,
                          y: 0,
                          duration: 0.7,
                          delay:
                            titleDuration +
                            Math.max(0, titleWords.length - 1) * titleStagger +
                            0.08,
                          ease: "power3.out",
                          onStart: () =>
                            gsap.set(payoff, {
                              willChange: "transform, opacity",
                            }),
                          onComplete: () =>
                            gsap.set(payoff, { clearProps: "willChange" }),
                        }),
                      );
                    }
                  },
                }),
              );
            });
        });

        const batchTargets = uniqueElements(batchSelectors, roots).filter(
          (element) => prepare(element),
        );
        if (batchTargets.length) {
          triggers.push(
            ...ScrollTrigger.batch(batchTargets, {
              start: "top 85%",
              once: true,
              onEnter: (elements) => {
                const batch = elements as HTMLElement[];
                animate(batch, { stagger: 0.06 });
              },
            }),
          );
        }

        const animateCounter = (counter: HTMLElement) => {
          const target = Number(counter.dataset.countTo);
          if (!Number.isFinite(target)) return;
          const suffix = counter.dataset.countSuffix ?? "";
          const progress = { value: 0 };
          counter.textContent = `0${suffix}`;
          activeAnimations.push(
            gsap.to(progress, {
              value: target,
              duration: 0.9,
              ease: "power3.out",
              onUpdate: () => {
                counter.textContent = `${Math.round(progress.value)}${suffix}`;
              },
              onComplete: () => {
                counter.textContent = `${target}${suffix}`;
              },
            }),
          );
        };
        finalCounters.forEach((counter) => {
          const trigger = ScrollTrigger.create({
            trigger: counter,
            start: "top 85%",
            once: true,
            onEnter: () => animateCounter(counter),
          });
          triggers.push(trigger);
        });

        const portraits = uniqueElements(
          ["[data-reveal-portrait]"],
          roots,
        );
        portraits.forEach((portrait) => {
          if (
            !prepare(portrait, {
              clipPath: "inset(0 0 100% 0)",
            })
          ) {
            return;
          }
          triggers.push(
            ScrollTrigger.create({
              trigger: portrait,
              start: "top 85%",
              once: true,
              onEnter: () => animate([portrait], { clipPath: true }),
            }),
          );
        });

        ScrollTrigger.refresh();
      });

      document.fonts.ready.then(() => {
        if (active) ScrollTrigger.refresh();
      });
    };

    setupFrame = window.requestAnimationFrame(setup);

    return () => {
      active = false;
      window.cancelAnimationFrame(setupFrame);
      activeAnimations.forEach((animation) => animation.kill());
      context?.revert();
      finalCounters.forEach((counter) => {
        counter.textContent = `${counter.dataset.countTo ?? ""}${
          counter.dataset.countSuffix ?? ""
        }`;
      });
    };
  }, [motionDisabled]);

  return null;
}
