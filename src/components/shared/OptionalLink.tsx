import type { ContentLink } from "../../content/types";
import styles from "./optional-link.module.scss";

export default function OptionalLink({
  label,
  ariaLabel,
  href,
  className,
  showValue = false,
  isEmail = false,
  underlineSweep = false,
  scramble,
  tabIndex,
}: {
  label: string;
  ariaLabel?: string;
  href: ContentLink;
  className?: string;
  showValue?: boolean;
  isEmail?: boolean;
  underlineSweep?: boolean;
  scramble?: "hover" | "enter";
  tabIndex?: number;
}) {
  if (href.isTodo) {
    if (process.env.NODE_ENV !== "development") {
      return null;
    }

    return (
      <span className={`${styles.unavailableLink} ${className ?? ""}`}>
        <span>{label}</span>
        <span
          className={styles.dashedMarker}
          aria-label={`${label} is not available yet`}
        />
      </span>
    );
  }

  const destination = isEmail ? `mailto:${href.value}` : href.value;
  const opensNewTab = destination.startsWith("https://");
  const linkLabel = showValue ? href.value : label;

  return (
    <a
      className={className}
      href={destination}
      tabIndex={tabIndex}
      data-underline-sweep={underlineSweep || undefined}
      data-scramble={scramble}
      aria-label={ariaLabel ?? (scramble ? label : undefined)}
      target={opensNewTab ? "_blank" : undefined}
      rel={opensNewTab ? "noreferrer" : undefined}
    >
      {scramble ? (
        <span data-scramble-text>{linkLabel}</span>
      ) : (
        linkLabel
      )}
      {opensNewTab && (
        <span aria-hidden="true" data-arrow-direction="diagonal">
          {" "}↗
        </span>
      )}
    </a>
  );
}
