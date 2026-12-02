"use client";

import { createPortal } from "react-dom";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type MouseEvent,
} from "react";
import { navigation, resumeLink } from "../content";
import { useMotionSettings } from "./animation/MotionContext";
import styles from "./header.module.scss";

const sectionLinks = navigation.filter((entry) => entry.id !== "contact");
const focusableSelector = 'a[href], button:not([disabled])';
const subscribeToMount = () => () => {};
const getClientMountSnapshot = () => true;
const getServerMountSnapshot = () => false;

export default function MobileMenu() {
  const [open, setOpen] = useState(false);
  const mounted = useSyncExternalStore(
    subscribeToMount,
    getClientMountSnapshot,
    getServerMountSnapshot,
  );
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const ctaRef = useRef<HTMLAnchorElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const releaseScrollLockRef = useRef<() => void>(() => {});
  const { stopScrolling, startScrolling, scrollTo } = useMotionSettings();

  const closeMenu = useCallback(() => {
    releaseScrollLockRef.current();
    setOpen(false);
    window.requestAnimationFrame(() => menuButtonRef.current?.focus());
  }, []);

  const navigateTo = useCallback(
    (event: MouseEvent<HTMLAnchorElement>, targetId: string) => {
      event.preventDefault();
      const target = document.getElementById(targetId);
      closeMenu();
      if (target) {
        window.requestAnimationFrame(() => scrollTo(target));
      }
    },
    [closeMenu, scrollTo],
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 48rem)");
    const closeOnDesktop = () => {
      if (!mediaQuery.matches) return;
      const focusWasInPanel = panelRef.current?.contains(document.activeElement);
      closeMenu();
      if (focusWasInPanel) {
        window.requestAnimationFrame(() => {
          document.getElementById("desktop-contact-cta")?.focus();
        });
      }
    };

    mediaQuery.addEventListener("change", closeOnDesktop);
    return () => mediaQuery.removeEventListener("change", closeOnDesktop);
  }, [closeMenu]);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    const previousRootOverflow = document.documentElement.style.overflow;
    let released = false;
    const releaseScrollLock = () => {
      if (released) return;
      released = true;
      document.body.style.overflow = previousOverflow;
      document.documentElement.style.overflow = previousRootOverflow;
      startScrolling();
    };

    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    stopScrolling();
    releaseScrollLockRef.current = releaseScrollLock;

    const focusableElements = () =>
      [
        ctaRef.current,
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
    panelRef.current?.querySelector<HTMLElement>(focusableSelector)?.focus();

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      releaseScrollLock();
      if (releaseScrollLockRef.current === releaseScrollLock) {
        releaseScrollLockRef.current = () => {};
      }
    };
  }, [closeMenu, open, startScrolling, stopScrolling]);

  if (!mounted) return null;

  return createPortal(
    <>
      <div className={styles.mobileBar}>
        <a
          ref={ctaRef}
          className={styles.mobileCta}
          href="#contact"
          data-magnetic
          onClick={(event) => navigateTo(event, "contact")}
        >
          Let&apos;s talk <span aria-hidden="true">↗</span>
        </a>
        <button
          ref={menuButtonRef}
          className={styles.menuButton}
          type="button"
          aria-expanded={open}
          aria-controls="mobile-navigation-panel"
          onClick={() => {
            if (open) {
              closeMenu();
            } else {
              setOpen(true);
            }
          }}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
      <div
        className={styles.mobileOverlay}
        aria-hidden={!open}
        hidden={!open}
      >
        <button
          className={styles.mobileScrim}
          type="button"
          aria-label="Close menu"
          tabIndex={-1}
          onClick={closeMenu}
        />
        <nav
          id="mobile-navigation-panel"
          ref={panelRef}
          className={styles.mobileNav}
          aria-label="Section navigation"
          inert={!open}
        >
          {sectionLinks.map((entry) => (
            <a
              key={entry.id}
              href={`#${entry.id}`}
              onClick={(event) => navigateTo(event, entry.id)}
            >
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
    </>,
    document.body,
  );
}
