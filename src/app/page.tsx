import Portfolio from "../components/portfolio/Portfolio";
import styles from "../components/portfolio/portfolio.module.scss";
import { links, profile } from "../content";
import { siteUrl } from "../lib/site-url";

function isPublishable(value: string | null | undefined): value is string {
  return Boolean(value && !/TODO/i.test(value));
}

function socialProfile(label: string): string | undefined {
  const link = links.find((entry) => entry.label === label)?.href;
  return link && !link.isTodo && isPublishable(link.value)
    ? link.value
    : undefined;
}

const personId = new URL("#person", siteUrl).toString();
const pageUrl = new URL("/", siteUrl).toString();
const person = {
  "@type": "Person",
  "@id": personId,
  ...(isPublishable(profile.name) ? { name: profile.name } : {}),
  ...(isPublishable(profile.headline)
    ? { description: profile.headline }
    : {}),
  url: pageUrl,
  sameAs: ["GitHub", "LinkedIn", "LeetCode"]
    .map(socialProfile)
    .filter((value): value is string => Boolean(value)),
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    person,
    {
      "@type": "WebSite",
      "@id": new URL("#website", siteUrl).toString(),
      url: pageUrl,
      ...(isPublishable(profile.name) ? { name: profile.name } : {}),
      publisher: { "@id": personId },
    },
    {
      "@type": "ProfilePage",
      "@id": new URL("#profile", siteUrl).toString(),
      url: pageUrl,
      ...(isPublishable(profile.name) ? { name: profile.name } : {}),
      mainEntity: { "@id": personId },
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <div className={styles.site}>
        <Portfolio />
      </div>
    </>
  );
}
