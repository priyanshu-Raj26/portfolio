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

function resolveCssColor(value: string): string {
  const probe = document.createElement("span");
  probe.style.position = "fixed";
  probe.style.visibility = "hidden";
  probe.style.color = value;
  document.body.append(probe);
  const color = window.getComputedStyle(probe).color;
  probe.remove();
  return color;
}

export default function ScrollRevealController() {
  const { motionDisabled } = useMotionSettings();

  useEffect(() => {
    if (motionDisabled) return;

    let active = true;
    let context: ReturnType<typeof gsap.context> | undefined;
    let skillsMatchMedia: ReturnType<typeof gsap.matchMedia> | undefined;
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
          (element) => {
            const isStaircaseTarget =
              element.closest("#skills") !== null &&
              element.matches("[data-staircase-step], [data-reveal-tag]");
            return !isStaircaseTarget && prepare(element);
          },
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

        const skillSteps = Array.from(
          document.querySelectorAll<HTMLElement>(
            "#skills [data-staircase-step]",
          ),
        );
        if (skillSteps.length) {
          skillsMatchMedia = gsap.matchMedia();
          skillsMatchMedia.add(
            "(min-width: 64rem) and (hover: hover)",
            () => {
              const guide = document.querySelector<HTMLElement>(
                "[data-staircase-guide]",
              );
              const dot = guide?.querySelector<HTMLElement>("span");
              if (!guide || !dot) return;

              const tagAnimations: gsap.core.Animation[] = [];
              const activatedSteps = new Set<number>();
              const travelDistance = guide.offsetHeight;
              const activeBorder = resolveCssColor(
                "color-mix(in srgb, var(--accent) 60%, var(--border))",
              );
              const normalBorder = resolveCssColor("var(--border)");

              gsap.set(guide, { scaleY: 0 });
              gsap.set(dot, { y: 0, opacity: 1 });

              const timeline = gsap.timeline({
                scrollTrigger: {
                  trigger: "#ascent",
                  start: "top 65%",
                  end: "bottom 60%",
                  scrub: true,
                },
              });

              timeline
                .to(
                  guide,
                  { scaleY: 1, duration: skillSteps.length, ease: "none" },
                  0,
                )
                .to(
                  dot,
                  {
                    y: travelDistance,
                    duration: skillSteps.length,
                    ease: "none",
                  },
                  0,
                );

              skillSteps.forEach((step, index) => {
                const markerFill =
                  step.querySelector<HTMLElement>(
                    "[data-staircase-marker-fill]",
                  );
                gsap.set(step, { opacity: 0.55 });
                if (markerFill) gsap.set(markerFill, { scale: 0 });

                timeline.to(
                  step,
                  {
                    opacity: 1,
                    borderColor: activeBorder,
                    duration: 0.3,
                    ease: "none",
                  },
                  index,
                );
                if (markerFill) {
                  timeline.to(
                    markerFill,
                    { scale: 1, duration: 0.3, ease: "none" },
                    index,
                  );
                }
                timeline.to(
                  step,
                  {
                    borderColor: normalBorder,
                    duration: 0.3,
                    ease: "none",
                  },
                  index + 0.7,
                );
              });

              const finalGlow =
                skillSteps[skillSteps.length - 1].querySelector<HTMLElement>(
                  "[data-staircase-glow]",
                );
              if (finalGlow) {
                gsap.set(finalGlow, { opacity: 0 });
                timeline.to(
                  finalGlow,
                  { opacity: 1, duration: 0.3, ease: "none" },
                  skillSteps.length - 1,
                );
              }

              timeline.eventCallback("onUpdate", () => {
                if (!timeline.scrollTrigger?.progress) return;
                const currentTime = timeline.time();
                skillSteps.forEach((step, index) => {
                  if (currentTime < index || activatedSteps.has(index)) return;
                  activatedSteps.add(index);
                  const tags = Array.from(
                    step.querySelectorAll<HTMLElement>("[data-reveal-tag]"),
                  );
                  if (!tags.length) return;
                  tagAnimations.push(
                    gsap.fromTo(
                      tags,
                      { opacity: 0.9, y: 5 },
                      {
                        opacity: 1,
                        y: 0,
                        duration: 0.3,
                        stagger: 0.04,
                        ease: "power3.out",
                      },
                    ),
                  );
                });
              });

              const allTags = skillSteps.flatMap((step) =>
                Array.from(
                  step.querySelectorAll<HTMLElement>("[data-reveal-tag]"),
                ),
              );

              return () => {
                tagAnimations.forEach((animation) => animation.kill());
                gsap.set(allTags, { clearProps: "opacity,transform" });
              };
            },
          );
          skillsMatchMedia.add(
            "(max-width: 63.99rem), (hover: none)",
            () => {
              const compactSteps = skillSteps.filter((step) => prepare(step));
              if (!compactSteps.length) return;

              const compactAnimations: gsap.core.Animation[] = [];
              ScrollTrigger.batch(compactSteps, {
                start: "top 85%",
                once: true,
                onEnter: (elements) => {
                  compactAnimations.push(
                    gsap.to(elements, {
                      opacity: 1,
                      y: 0,
                      duration: 0.7,
                      stagger: 0.06,
                      ease: "power3.out",
                    }),
                  );
                },
              });

              return () => {
                compactAnimations.forEach((animation) => animation.kill());
                gsap.set(compactSteps, { clearProps: "opacity,transform" });
              };
            },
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
      skillsMatchMedia?.revert();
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
