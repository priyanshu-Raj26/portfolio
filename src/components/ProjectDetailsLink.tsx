"use client";

export default function ProjectDetailsLink({
  detailsId,
}: {
  detailsId: string;
}) {
  return (
    <a
      href={`#${detailsId}`}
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
