import sharingPhoto from "@/assets/immigration-consultation.jpg.asset.json";

export const SITE_ORIGIN = "https://www.7wingsimmigration.com";
export const LOGO_512_URL = `${SITE_ORIGIN}/__l5e/assets-v1/18f658ae-cbc6-4251-87ed-48ea0493af2f/7wings-favicon-512.png`;
export const DEFAULT_OG_IMAGE = `${SITE_ORIGIN}${sharingPhoto.url}`;

/** Convert a site-relative asset path or URL into an absolute canonical HTTPS URL. */
export function toAbsoluteUrl(pathOrUrl?: string): string {
  if (!pathOrUrl) return DEFAULT_OG_IMAGE;
  if (pathOrUrl.startsWith("https://") || pathOrUrl.startsWith("http://")) return pathOrUrl;
  return `${SITE_ORIGIN}${pathOrUrl.startsWith("/") ? "" : "/"}${pathOrUrl}`;
}

/** Format human-readable dates (e.g. "May 12, 2026") to ISO-8601 YYYY-MM-DD for JSON-LD. */
export function toIsoDate(dateStr?: string): string | undefined {
  if (!dateStr) return undefined;
  if (/^\d{4}-\d{2}-\d{2}/.test(dateStr)) return dateStr.slice(0, 10);
  const parsed = Date.parse(dateStr);
  if (Number.isNaN(parsed)) return undefined;
  return new Date(parsed).toISOString().slice(0, 10);
}

/** Build standard og:image and twitter:image meta tags using an absolute image URL. */
export function socialImageMeta(image?: string) {
  const abs = toAbsoluteUrl(image);
  return [
    { property: "og:image", content: abs },
    { name: "twitter:image", content: abs },
  ];
}

/** Build a Schema.org BreadcrumbList script entry for TanStack Router head(). */
export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    type: "application/ld+json",
    children: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: items.map((item, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: item.name,
        item: toAbsoluteUrl(item.path),
      })),
    }),
  };
}

/** Build a Schema.org FAQPage script entry for TanStack Router head(). */
export function faqJsonLd(faqs: readonly { q: string; a: string }[]) {
  return {
    type: "application/ld+json",
    children: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    }),
  };
}

export type CanonicalProgramTarget = {
  to: "/services/$slug" | "/programs/$slug";
  slug: string;
};

/** Overlapping or duplicate /programs/:slug routes permanently redirected to their canonical target. */
export const PROGRAM_REDIRECTS: Record<string, CanonicalProgramTarget> = {
  "germany-opportunity-card": { to: "/services/$slug", slug: "germany-opportunity-card" },
  "schengen-germany-opportunity-card": { to: "/services/$slug", slug: "germany-opportunity-card" },
  "canada-pr": { to: "/services/$slug", slug: "canada-pr" },
  "australia-skilled-independent": { to: "/programs/$slug", slug: "australia-pr-189" },
  "australia-skilled-nominated": { to: "/programs/$slug", slug: "australia-pr-190" },
  "australia-regional-skilled": { to: "/programs/$slug", slug: "australia-pr-491" },
  "schengen-germany-work-visa": { to: "/programs/$slug", slug: "germany-work-permit" },
  "schengen-germany-student-visa": { to: "/programs/$slug", slug: "germany-student-visa" },
  "schengen-family-reunion-visa": { to: "/programs/$slug", slug: "germany-family-reunion-visa" },
};

/** Resolve a program slug to its canonical internal route so links avoid 301 hops. */
export function resolveProgramLink(slug: string): CanonicalProgramTarget {
  return PROGRAM_REDIRECTS[slug] ?? { to: "/programs/$slug", slug };
}
