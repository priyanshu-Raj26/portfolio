"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { navigation, resumeLink } from "../content";
import { useMotionSettings } from "./animation/MotionContext";
import styles from "./header.module.scss";

const sectionLinks = navigation.filter((entry) => entry.id !== "contact");
const focusableSelector =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

export default function MobileMenu() {
  const [open, setOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const { stopScrolling, startScrolling } = useMotionSettings();

  const closeMenu = useCallback(() => {
    setOpen(false);
    window.requestAnimationFrame(() => menuButtonRef.current?.focus());
  }, []);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 48rem)");
    const closeOnDesktop = () => {
      if (mediaQuery.matches) {
        setOpen(false);
        if (panelRef.current?.contains(document.activeElement)) {
          window.requestAnimationFrame(() => {
            document
              .querySelector<HTMLAnchorElement>('#site-header > a[href="#contact"]')
              ?.focus();
          });
        }
      }
    };

    mediaQuery.addEventListener("change", closeOnDesktop);
    return () => mediaQuery.removeEventListener("change", closeOnDesktop);
  }, []);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    stopScrolling();

    const focusableElements = () =>
      [
        menuButtonRef.current,
        ...Array.from(
          panelRef.current?.querySelectorAll<HTMLElement>(focusableSelector) ?? [],
        ),
      ].filter((element): element is HTMLElement => Boolean(element));

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu();
        return;
      }

      if (event.key !== "Tab") return;
      const elements = focusableElements();
      const first = elements[0];
      const last = elements[elements.length - 1];
      const activeElement = document.activeElement;
      const activeIsFocusable =
        activeElement instanceof HTMLElement && elements.includes(activeElement);

      if (event.shiftKey && (activeElement === first || !activeIsFocusable)) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && (activeElement === last || !activeIsFocusable)) {
        event.preventDefault();
        first?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    panelRef.current
      ?.querySelector<HTMLElement>(focusableSelector)
      ?.focus();

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      startScrolling();
    };
  }, [closeMenu, open, startScrolling, stopScrolling]);

  return (
    <>
      <button
        ref={menuButtonRef}
        className={styles.menuButton}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-navigation-panel"
        onClick={() => setOpen((current) => !current)}
      >
        Menu
      </button>
      <button
        className={`${styles.backdrop} ${open ? styles.backdropOpen : ""}`}
        type="button"
        aria-label="Close menu"
        aria-hidden="true"
        tabIndex={-1}
        onClick={closeMenu}
      />
      <div
        id="mobile-navigation-panel"
        ref={panelRef}
        className={`${styles.mobilePanel} ${open ? styles.mobilePanelOpen : ""}`}
        aria-hidden={!open}
        inert={!open}
      >
        <nav className={styles.mobileNav} aria-label="Section navigation">
          {sectionLinks.map((entry) => (
            <a key={entry.id} href={`#${entry.id}`} onClick={closeMenu}>
              {entry.label}
            </a>
          ))}
          <a
            href={resumeLink.href.value}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Resume (PDF)"
            onClick={closeMenu}
          >
            Resume
          </a>
        </nav>
      </div>
    </>
  );
}
