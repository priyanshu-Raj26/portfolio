"use client";

export default function ProjectDetailsLink({
  detailsId,
  tabIndex,
}: {
  detailsId: string;
  tabIndex?: number;
}) {
  return (
    <a
      href={`#${detailsId}`}
      tabIndex={tabIndex}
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
