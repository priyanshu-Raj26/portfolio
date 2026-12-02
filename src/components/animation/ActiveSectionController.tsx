"use client";

import { useEffect } from "react";
import { navigation } from "../../content";

const sectionLinks = navigation.filter((entry) => entry.id !== "contact");
const linkSelector =
  '#site-header [data-section-navigation] a[href^="#"], #mobile-navigation-panel a[href^="#"]';

export default function ActiveSectionController() {
  useEffect(() => {
    const sections = sectionLinks
      .map((entry) => document.getElementById(entry.id))
      .filter((section): section is HTMLElement => section !== null);
    if (!sections.length || !("IntersectionObserver" in window)) return;

    let activeId: string | null = null;
    let observer: IntersectionObserver | undefined;
    let resizeFrame = 0;

    const updateLinks = () => {
      document.querySelectorAll<HTMLAnchorElement>(linkSelector).forEach((link) => {
        const targetId = link.hash.slice(1);
        if (targetId === activeId) {
          link.setAttribute("aria-current", "true");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    };

    const updateActiveSection = () => {
      const viewportMiddle = window.innerHeight / 2;
      const closestSection = sections
        .map((section, index) => {
          const bounds = section.getBoundingClientRect();
          const distance =
            viewportMiddle < bounds.top
              ? bounds.top - viewportMiddle
              : viewportMiddle > bounds.bottom
                ? viewportMiddle - bounds.bottom
                : 0;
          return { section, index, distance };
        })
        .sort((left, right) => left.distance - right.distance || left.index - right.index)[0]
        ?.section;

      if (closestSection && closestSection.id !== activeId) {
        activeId = closestSection.id;
        updateLinks();
      }
    };

    const createObserver = () => {
      observer?.disconnect();
      const margin = Math.floor(window.innerHeight * 0.49);
      observer = new IntersectionObserver(
        updateActiveSection,
        {
          rootMargin: `-${margin}px 0px -${margin}px 0px`,
          threshold: 0,
        },
      );
      sections.forEach((section) => observer?.observe(section));
      updateActiveSection();
    };

    const scheduleObserverRefresh = () => {
      window.cancelAnimationFrame(resizeFrame);
      resizeFrame = window.requestAnimationFrame(createObserver);
    };

    const linkObserver = new MutationObserver(updateLinks);
    linkObserver.observe(document.body, { childList: true, subtree: true });
    window.addEventListener("resize", scheduleObserverRefresh);
    createObserver();

    return () => {
      observer?.disconnect();
      linkObserver.disconnect();
      window.removeEventListener("resize", scheduleObserverRefresh);
      window.cancelAnimationFrame(resizeFrame);
      document.querySelectorAll<HTMLAnchorElement>(linkSelector).forEach((link) => {
        link.removeAttribute("aria-current");
      });
    };
  }, []);

  return null;
}
