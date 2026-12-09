import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight, Check, List } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { RelatedLinks } from "@/components/RelatedLinks";
import { SERVICE_RELATED } from "@/lib/related-links";
import { Reveal } from "@/components/motion/Reveal";
import { BlogContactForm } from "@/components/forms/Forms";
import { GermanyOpportunityGuide, GermanyArticleLinks } from "@/components/GermanyOpportunityGuide";
import germanySharingPhoto from "@/assets/germany-opportunity-card.jpg.asset.json";
import { SERVICE_MAP, SERVICES, type Service, type ServiceSlug } from "@/lib/site";
import { breadcrumbJsonLd, faqJsonLd, toAbsoluteUrl } from "@/lib/seo";

const TOC = [
  { id: "whats-included", label: "What's included" },
  { id: "process", label: "Our process" },
  { id: "faqs", label: "FAQs" },
  { id: "get-started", label: "Get started" },
];

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const service = SERVICE_MAP[params.slug as ServiceSlug];
    if (!service) throw notFound();
    return { service };
  },
  head: ({ loaderData }) => {
    const s = loaderData?.service;
    if (!s) {
      return {
        meta: [
          { title: "Programme not found | 7 Wings Immigration" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const image = toAbsoluteUrl(
      s.slug === "germany-opportunity-card" ? germanySharingPhoto.url : s.image,
    );
    const url = `https://www.7wingsimmigration.com/services/${s.slug}`;
    return {
      meta: [
        { title: s.metaTitle },
        { name: "description", content: s.metaDescription },
        { property: "og:title", content: s.metaTitle },
        { property: "og:description", content: s.metaDescription },
        { property: "og:url", content: url },
        { property: "og:type", content: "article" },
        { property: "og:image", content: image },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: s.metaTitle },
        { name: "twitter:description", content: s.metaDescription },
        { name: "twitter:image", content: image },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: s.title, path: `/services/${s.slug}` },
        ]),
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: s.title,
            serviceType: s.title,
            provider: {
              "@type": "Organization",
              name: "7 Wings Immigration",
              url: "https://www.7wingsimmigration.com",
              address: { "@type": "PostalAddress", addressLocality: "Hyderabad", addressRegion: "Telangana", addressCountry: "IN" },
            },
            areaServed: ["Hyderabad", "Telangana", "India", s.country],
            description: s.metaDescription,
            url,
          }),
        },
        ...(s.faqs.length > 0 ? [faqJsonLd(s.faqs)] : []),
      ],
    };
  },
  component: ServiceDetail,
  notFoundComponent: () => (
    <PageShell><div className="grid min-h-[60vh] place-items-center"><p>Programme not found.</p></div></PageShell>
  ),
  errorComponent: () => (
    <PageShell><div className="grid min-h-[60vh] place-items-center"><p>Could not load this programme.</p></div></PageShell>
  ),
});

function ServiceDetail() {
  const { service: s } = Route.useLoaderData() as { service: Service };
  const isGermany = s.slug === "germany-opportunity-card";
  const toc = isGermany ? [
    { id: "eligibility", label: "Eligibility & requirements" },
    { id: "documents", label: "Documents to prepare" },
    ...TOC.slice(0, 3),
    { id: "germany-articles", label: "Germany articles" },
    TOC[3],
  ] : TOC;
  return (
    <PageShell>
      <section className="relative overflow-hidden bg-hero pb-10 pt-28 text-white md:pb-12 md:pt-32 lg:pt-36">
        <div className="mx-auto grid max-w-[1200px] gap-12 px-6 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <div>
            <Reveal>
              <Link to="/services" className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-soft">← All programmes</Link>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-gold-soft">
                <span>{s.flag}</span> {s.country}
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <h1 className="mt-5 font-display text-5xl font-bold leading-tight md:text-6xl">{s.title}</h1>
            </Reveal>
            <Reveal delay={0.3}>
              <p className="mt-5 max-w-xl text-white/90">{s.intro}</p>
            </Reveal>
            <Reveal delay={0.4}>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to={isGermany ? "/eligibility/germany/opportunity-card-calculator" : "/book-consultation"} className="btn-gold btn-gold-hover">{isGermany ? "Check my eligibility" : "Apply Now"} <ArrowRight className="h-4 w-4" /></Link>
                <Link to="/contact" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-medium hover:border-gold hover:text-gold">Ask a question</Link>
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.2}>
            <img src={s.image} alt={`${s.country} reference`} width={1024} height={768} className="rounded-[2rem] border border-white/10 shadow-elegant" />
          </Reveal>
        </div>
      </section>

      <article className="py-12 md:py-10">
        <div className="mx-auto grid max-w-[1200px] gap-10 px-6 lg:grid-cols-[minmax(0,1fr)_320px]">
          {/* Left: content */}
          <div className="min-w-0">
            {/* Mobile TOC */}
            <details className="mb-8 rounded-2xl border border-black/10 bg-cream p-4 lg:hidden">
              <summary className="flex cursor-pointer items-center gap-2 text-sm font-semibold text-navy-deep">
                <List className="h-4 w-4 text-gold-deep" /> Table of contents
              </summary>
              <ul className="mt-3 space-y-1.5 pl-1">
                {toc.map((t) => (
                  <li key={t.id}>
                    <a href={`#${t.id}`} className="block text-sm text-muted-foreground hover:text-navy-deep">
                      · {t.label}
                    </a>
                  </li>
                ))}
              </ul>
            </details>

            {isGermany && (
              <div className="mb-12 space-y-10">
                <GermanyOpportunityGuide />
                <section aria-labelledby="chancenkarte-points-table" className="rounded-3xl border border-black/5 bg-cream/60 p-6 md:p-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-deep">2026 Chancenkarte Matrix</p>
                  <h2 id="chancenkarte-points-table" className="mt-2 font-display text-2xl font-bold text-navy-deep md:text-3xl">
                    Germany Opportunity Card Points System (Minimum 6 Points)
                  </h2>
                  <p className="mt-2 text-sm text-muted-foreground">
                    If your degree is not fully recognised in Germany (Option 1), you qualify under Option 2 by meeting basic requirements (recognised qualification + A1 German or B2 English + €1,091/month funds) and scoring at least 6 points:
                  </p>
                  <div className="mt-5 overflow-x-auto rounded-2xl border border-black/5 bg-white">
                    <table className="w-full text-left text-sm">
                      <thead className="border-b border-black/5 bg-navy-deep/5 text-xs uppercase tracking-wider text-navy-deep">
                        <tr>
                          <th className="px-4 py-3 font-semibold">Criteria</th>
                          <th className="px-4 py-3 font-semibold">Requirement</th>
                          <th className="px-4 py-3 font-semibold">Points</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-black/5 text-muted-foreground">
                        <tr><td className="px-4 py-3 font-medium text-navy-deep">Partial Qualification Recognition</td><td className="px-4 py-3">Foreign qualification partially recognised by ZAB/authority</td><td className="px-4 py-3 font-semibold text-navy-deep">4 pts</td></tr>
                        <tr><td className="px-4 py-3 font-medium text-navy-deep">Work Experience</td><td className="px-4 py-3">5+ yrs in last 7 yrs / 2+ yrs in last 5 yrs</td><td className="px-4 py-3 font-semibold text-navy-deep">3 / 2 pts</td></tr>
                        <tr><td className="px-4 py-3 font-medium text-navy-deep">German Language</td><td className="px-4 py-3">B2+ / B1 / A2 level certificate</td><td className="px-4 py-3 font-semibold text-navy-deep">3 / 2 / 1 pt</td></tr>
                        <tr><td className="px-4 py-3 font-medium text-navy-deep">Age</td><td className="px-4 py-3">Under 35 / 35–40 years</td><td className="px-4 py-3 font-semibold text-navy-deep">2 / 1 pt</td></tr>
                        <tr><td className="px-4 py-3 font-medium text-navy-deep">English Language</td><td className="px-4 py-3">C1 level or native proficiency</td><td className="px-4 py-3 font-semibold text-navy-deep">1 pt</td></tr>
                        <tr><td className="px-4 py-3 font-medium text-navy-deep">Shortage Occupation</td><td className="px-4 py-3">Listed Mangelberuf (IT, engineering, healthcare, trades)</td><td className="px-4 py-3 font-semibold text-navy-deep">1 pt</td></tr>
                        <tr><td className="px-4 py-3 font-medium text-navy-deep">Previous Stay / Partner</td><td className="px-4 py-3">6+ months legal stay in Germany OR eligible applying spouse</td><td className="px-4 py-3 font-semibold text-navy-deep">1 pt each</td></tr>
                      </tbody>
                    </table>
                  </div>
                </section>
              </div>
            )}

            <section id="whats-included" className="scroll-mt-28">
              <Reveal><h2 className="font-display text-3xl font-bold text-navy-deep md:text-4xl">What's included.</h2></Reveal>
              <div className="mt-8 grid gap-5 md:grid-cols-2">
                {s.features.map((f, i) => (
                  <Reveal key={f.title} delay={i * 0.05}>
                    <div className="h-full rounded-2xl border border-black/5 bg-white p-7 shadow-[0_15px_40px_-25px_rgba(13,46,125,0.15)] transition-all hover:-translate-y-1 hover:shadow-gold">
                      <div className="grid h-10 w-10 place-items-center rounded-xl bg-gold/15 text-gold-deep"><Check className="h-5 w-5" /></div>
                      <h3 className="mt-4 font-display text-xl font-semibold text-navy-deep">{f.title}</h3>
                      <p className="mt-2 text-sm text-muted-foreground">{f.description}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </section>

            <section id="process" className="scroll-mt-28 mt-14 rounded-3xl bg-cream p-6 md:p-10">
              <Reveal><h2 className="font-display text-3xl font-bold text-navy-deep md:text-4xl">Our process for {s.title}.</h2></Reveal>
              <ol className="mt-8 space-y-4">
                {s.process.map((p, i) => (
                  <Reveal key={p} delay={i * 0.05}>
                    <li className="flex gap-5 rounded-2xl border border-black/5 bg-white p-6">
                      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-gradient-to-br from-gold-soft via-gold to-gold-deep font-display font-bold text-navy-deep">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <p className="self-center text-base text-navy-deep">{p}</p>
                    </li>
                  </Reveal>
                ))}
              </ol>
            </section>

            <section id="faqs" className="scroll-mt-28 mt-14">
              <Reveal><h2 className="font-display text-3xl font-bold text-navy-deep md:text-4xl">FAQs for {s.title}.</h2></Reveal>
              <div className="mt-8 space-y-3">
                {s.faqs.map((f, i) => (
                  <Reveal key={f.q} delay={i * 0.05}>
                    <details className="group rounded-2xl border border-black/5 bg-white p-6 shadow-[0_10px_30px_-20px_rgba(13,46,125,0.15)] open:shadow-gold">
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-semibold text-navy-deep">
                        {f.q}
                        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gold/15 text-gold-deep transition-transform group-open:rotate-45">+</span>
                      </summary>
                      <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
                    </details>
                  </Reveal>
                ))}
              </div>
            </section>

            {isGermany && <GermanyArticleLinks />}

            <Reveal>
              <RelatedLinks
                className="mt-14"
                title={`Related to ${s.title}`}
                intro="Hand-picked calculators, services and resources for this pathway."
                links={SERVICE_RELATED[s.slug] ?? []}
              />
            </Reveal>

            <section id="get-started" className="scroll-mt-28 mt-14 rounded-3xl bg-hero p-8 text-white md:p-12">

              <Reveal>
                <h2 className="font-display text-3xl font-bold md:text-4xl">Ready to start your <span className="text-gradient-gold">{s.country}</span> journey?</h2>
              </Reveal>
              <Reveal delay={0.1}>
                <Link to="/book-consultation" className="mt-6 inline-flex btn-gold btn-gold-hover">Book a free consultation <ArrowRight className="h-4 w-4" /></Link>
              </Reveal>
              <div className="mt-8 flex flex-wrap items-center gap-3 text-sm text-white/95">
                <span>Other programmes:</span>
                {SERVICES.filter((x) => x.slug !== s.slug).map((x) => (
                  <Link key={x.slug} to="/services/$slug" params={{ slug: x.slug }} className="rounded-full border border-white/15 px-3 py-1 transition-colors hover:border-gold hover:text-gold">{x.flag} {x.title}</Link>
                ))}
              </div>
            </section>
          </div>

          {/* Right: sticky TOC + form */}
          <aside className="hidden lg:block">
            <div className="sticky top-28 space-y-6">
              <div className="rounded-2xl border border-black/10 bg-white p-5">
                <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.25em] text-gold-deep">
                  <List className="h-3.5 w-3.5" /> On this page
                </p>
                <ul className="mt-4 space-y-1 border-l border-black/10">
                  {toc.map((t) => (
                    <li key={t.id}>
                      <a
                        href={`#${t.id}`}
                        className="block border-l-2 -ml-px border-transparent py-1.5 pl-4 text-sm leading-snug text-muted-foreground transition-colors hover:border-gold hover:text-navy-deep"
                      >
                        {t.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-gold/30 bg-white p-5 shadow-[0_15px_40px_-25px_rgba(13,46,125,0.18)]">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-deep">Talk to a consultant</p>
                <p className="mt-1 font-display text-lg font-bold leading-tight text-navy-deep">
                  Free 15-min eligibility call
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                  Share your details — a senior counsellor will call you back.
                </p>
                <div className="mt-4">
                  <BlogContactForm />
                </div>
              </div>
            </div>
          </aside>
        </div>
      </article>
    </PageShell>
  );
}
