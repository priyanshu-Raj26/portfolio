"use client";

export default function ProjectDetailsLink({
  detailsId,
  ariaLabel,
  tabIndex,
}: {
  detailsId: string;
  ariaLabel: string;
  tabIndex?: number;
}) {
  return (
    <a
      href={`#${detailsId}`}
      tabIndex={tabIndex}
      aria-label={ariaLabel}
      onClick={() => {
        const details = document.getElementById(detailsId);
        if (details instanceof HTMLDetailsElement) {
          details.open = true;
        }
      }}
    >
      Details
    </a>
  );
}
