import { Link } from "@tanstack/react-router";
import { ArrowRight, Check, Mail, MapPin, Navigation, Phone } from "lucide-react";
import { PageHero, PageShell } from "@/components/layout/PageShell";
import { Reveal } from "@/components/motion/Reveal";
import { BlogContactForm } from "@/components/forms/Forms";
import { RelatedLinks, type RelatedLink } from "@/components/RelatedLinks";
import { BRANCHES, SITE } from "@/lib/site";
import { SITE_ORIGIN, breadcrumbJsonLd, faqJsonLd, socialImageMeta } from "@/lib/seo";

export interface BrandPillarSection {
  id?: string;
  eyebrow?: string;
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  cards?: { badge?: string; title: string; description: string; to?: string; linkLabel?: string }[];
  table?: { headers: string[]; rows: string[][] };
}

export interface BrandPillarConfig {
  path: string;
  seoTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  subtitle: string;
  breadcrumbLabel: string;
  introHeading: string;
  introParagraphs: string[];
  sections: BrandPillarSection[];
  faqs: { q: string; a: string }[];
  relatedTitle: string;
  relatedIntro: string;
  relatedLinks: RelatedLink[];
  showHyderabadMap?: boolean;
  extraJsonLd?: Record<string, unknown>[];
}

/** Build canonical meta, Open Graph, Twitter, BreadcrumbList, and FAQPage head tags for a brand pillar route. */
export function buildBrandPillarHead(cfg: BrandPillarConfig) {
  const absUrl = `${SITE_ORIGIN}${cfg.path}`;
  const scripts = [
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: cfg.breadcrumbLabel, path: cfg.path },
    ]),
    ...(cfg.faqs.length > 0 ? [faqJsonLd(cfg.faqs)] : []),
    ...(cfg.extraJsonLd ?? []).map((obj) => ({
      type: "application/ld+json",
      children: JSON.stringify(obj),
    })),
  ];

  return {
    meta: [
      { title: cfg.seoTitle },
      { name: "description", content: cfg.metaDescription },
      { property: "og:title", content: cfg.seoTitle },
      { property: "og:description", content: cfg.metaDescription },
      { property: "og:url", content: absUrl },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: SITE.name },
      ...socialImageMeta(),
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: cfg.seoTitle },
      { name: "twitter:description", content: cfg.metaDescription },
    ],
    links: [{ rel: "canonical", href: absUrl }],
    scripts,
  };
}

/** Reusable layout for branded service, location, trust, and policy pillar pages. */
export function BrandPillarPage({ config }: { config: BrandPillarConfig }) {
  const hyd = BRANCHES.find((b) => b.id === "hyderabad") ?? BRANCHES[0];
  const germanyBranch = BRANCHES.find((b) => b.id === "germany");

  return (
    <PageShell>
      <PageHero eyebrow={config.eyebrow} title={config.h1} subtitle={config.subtitle} />

      <section className="py-12 md:py-16">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 lg:grid-cols-[1.45fr_1fr]">
          <div className="min-w-0 space-y-10">
            <Reveal>
              <div>
                <h2 className="font-display text-2xl font-bold text-navy-deep md:text-3xl">
                  {config.introHeading}
                </h2>
                <div className="mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground md:text-base">
                  {config.introParagraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </div>
            </Reveal>

            {config.showHyderabadMap && (
              <Reveal>
                <div className="overflow-hidden rounded-3xl border border-black/5 bg-white shadow-sm">
                  <iframe
                    title="7 Wings Immigration Hyderabad Office Map"
                    width="100%"
                    height="300"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    src={hyd.embed}
                  />
                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-black/5 bg-cream/40 px-5 py-3.5 text-sm">
                    <span className="font-medium text-navy-deep">{hyd.address}</span>
                    <a
                      href={hyd.directions}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-semibold text-gold-deep hover:underline"
                    >
                      <Navigation className="h-4 w-4" /> Get Directions
                    </a>
                  </div>
                </div>
              </Reveal>
            )}

            {config.sections.map((sec) => (
              <Reveal key={sec.heading}>
                <section id={sec.id} className="scroll-mt-28 border-t border-black/5 pt-8">
                  {sec.eyebrow && (
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-deep">
                      {sec.eyebrow}
                    </p>
                  )}
                  <h2 className="mt-1 font-display text-xl font-bold text-navy-deep md:text-2xl">
                    {sec.heading}
                  </h2>

                  {sec.paragraphs && (
                    <div className="mt-3 space-y-3 text-sm leading-relaxed text-muted-foreground md:text-base">
                      {sec.paragraphs.map((p) => (
                        <p key={p}>{p}</p>
                      ))}
                    </div>
                  )}

                  {sec.bullets && (
                    <ul className="mt-4 space-y-2.5">
                      {sec.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2.5 text-sm text-muted-foreground md:text-base">
                          <Check className="mt-1 h-4 w-4 shrink-0 text-gold-deep" aria-hidden />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {sec.cards && (
                    <div className="mt-5 grid gap-4 sm:grid-cols-2">
                      {sec.cards.map((c) => (
                        <div
                          key={c.title}
                          className="flex flex-col justify-between rounded-2xl border border-black/5 bg-white p-5 shadow-sm"
                        >
                          <div>
                            {c.badge && (
                              <span className="inline-block rounded-full bg-gold/15 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-gold-deep">
                                {c.badge}
                              </span>
                            )}
                            <h3 className="mt-2 font-display text-lg font-bold text-navy-deep">{c.title}</h3>
                            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{c.description}</p>
                          </div>
                          {c.to && (
                            <Link
                              to={c.to}
                              className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-deep hover:text-gold-deep"
                            >
                              {c.linkLabel ?? "Explore pathway"} <ArrowRight className="h-3.5 w-3.5" />
                            </Link>
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                  {sec.table && (
                    <div className="mt-5 overflow-x-auto rounded-2xl border border-black/5 bg-white">
                      <table className="w-full min-w-[520px] text-left text-sm">
                        <thead className="border-b border-black/5 bg-navy-deep/5 text-xs uppercase tracking-wider text-navy-deep">
                          <tr>
                            {sec.table.headers.map((h) => (
                              <th key={h} className="px-4 py-3 font-semibold">{h}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-black/5 text-muted-foreground">
                          {sec.table.rows.map((row, idx) => (
                            <tr key={idx}>
                              {row.map((cell, j) => (
                                <td key={j} className={`px-4 py-3 ${j === 0 ? "font-medium text-navy-deep" : ""}`}>
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </section>
              </Reveal>
            ))}

            {config.faqs.length > 0 && (
              <Reveal>
                <section className="border-t border-black/5 pt-8">
                  <h2 className="font-display text-xl font-bold text-navy-deep md:text-2xl">
                    Frequently Asked Questions
                  </h2>
                  <div className="mt-4 divide-y divide-black/5 rounded-2xl border border-black/5 bg-white">
                    {config.faqs.map((f) => (
                      <details key={f.q} className="group p-4">
                        <summary className="cursor-pointer list-none font-semibold text-navy-deep">
                          {f.q}
                        </summary>
                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
                      </details>
                    ))}
                  </div>
                </section>
              </Reveal>
            )}

            <Reveal>
              <RelatedLinks
                title={config.relatedTitle}
                intro={config.relatedIntro}
                links={config.relatedLinks}
              />
            </Reveal>
          </div>

          <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
            <Reveal>
              <div className="rounded-3xl border border-black/5 bg-white p-6 shadow-elegant">
                <h2 className="font-display text-lg font-bold text-navy-deep">Speak with {SITE.name}</h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Get a senior counsellor's honest eligibility assessment within 4 working hours.
                </p>
                <div className="mt-4">
                  <BlogContactForm />
                </div>
              </div>
            </Reveal>

            <Reveal>
              <div className="rounded-3xl border border-black/5 bg-cream/40 p-6">
                <h2 className="font-display text-lg font-bold text-navy-deep">Official Offices</h2>
                <p className="mt-3 flex gap-2 text-sm text-muted-foreground">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" aria-hidden />
                  <span>
                    <strong className="block text-navy-deep">{hyd.name}</strong>
                    {hyd.address}
                  </span>
                </p>
                {germanyBranch && (
                  <p className="mt-3 flex gap-2 text-sm text-muted-foreground">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" aria-hidden />
                    <span>
                      <strong className="block text-navy-deep">{germanyBranch.name}</strong>
                      {germanyBranch.address}
                    </span>
                  </p>
                )}
                <p className="mt-3 flex gap-2 text-sm text-muted-foreground">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" aria-hidden />
                  <a className="hover:text-navy-deep" href={`tel:${SITE.phone.replace(/\s/g, "")}`}>{SITE.phone}</a>
                </p>
                <p className="mt-2 flex gap-2 text-sm text-muted-foreground">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" aria-hidden />
                  <a className="hover:text-navy-deep" href={`mailto:${SITE.email}`}>{SITE.email}</a>
                </p>
              </div>
            </Reveal>

            <Reveal>
              <Link
                to="/eligibility"
                className="flex items-center justify-between rounded-3xl bg-navy-deep p-6 text-white shadow-elegant transition hover:bg-navy"
              >
                <span className="font-display text-base font-bold">Run free eligibility check</span>
                <ArrowRight className="h-5 w-5" aria-hidden />
              </Link>
            </Reveal>
          </aside>
        </div>
      </section>
    </PageShell>
  );
}
