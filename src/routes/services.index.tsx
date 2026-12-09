import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PageShell, PageHero } from "@/components/layout/PageShell";
import { Reveal } from "@/components/motion/Reveal";
import { SERVICES } from "@/lib/site";
import { breadcrumbJsonLd, socialImageMeta } from "@/lib/seo";

const MORE_PROGRAMS = [
  { title: "Australia", links: [
    { label: "Temporary Graduate Visa (485)", to: "/programs/australia-temporary-graduate-485" },
    { label: "Employer Sponsored Visa", to: "/programs/australia-employer-sponsored" },
    { label: "Partner Visa", to: "/programs/australia-partner-visa" },
  ]},
  { title: "Canada", links: [
    { label: "LMIA Work Permit", to: "/programs/canada-lmia-work-permit" },
    { label: "Family Sponsorship", to: "/programs/canada-family-sponsorship" },
    { label: "Visitor Visa", to: "/programs/canada-visitor-visa" },
  ]},
  { title: "UK & Europe", links: [
    { label: "UK Visitor Visa", to: "/programs/uk-visitor-visa" },
    { label: "Schengen Visitor Visa", to: "/programs/schengen-visitor-visa" },
  ]},
  { title: "USA", links: [
    { label: "USA Family Sponsorship", to: "/programs/usa-family-sponsorship" },
    { label: "USA Green Card Pathway", to: "/programs/usa-green-card-pathway" },
  ]},
];

export const Route = createFileRoute("/services/")({
  head: () => ({
    meta: [
      { title: "Immigration Services in Hyderabad | 7 Wings" },
      { name: "description", content: "Explore visa and PR services from Hyderabad for Germany, Australia, Canada, UK and JSS pathways with transparent fees and senior-led guidance." },
      { property: "og:title", content: "Immigration Services in Hyderabad | 7 Wings" },
      { property: "og:description", content: "Visa and PR services from Hyderabad for Germany, Australia, Canada, UK and JSS pathways." },
      { property: "og:url", content: "https://www.7wingsimmigration.com/services" },
      ...socialImageMeta(),
      { name: "twitter:title", content: "Immigration Services in Hyderabad | 7 Wings" },
      { name: "twitter:description", content: "Visa and PR services from Hyderabad for Germany, Australia, Canada, UK and JSS." },
    ],
    links: [{ rel: "canonical", href: "https://www.7wingsimmigration.com/services" }],
    scripts: [breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }])],
  }),
  component: Services,
});

function Services() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Our Programs"
        title="Immigration pathways, engineered around you."
        subtitle="Four flagship programmes covering the destinations our Hyderabad clients ask for most — each priced, planned and documented up front."
      />
      <section className="py-12 md:py-10">
        <div className="mx-auto grid max-w-[1200px] gap-8 px-6 md:grid-cols-2">
          {SERVICES.map((s, i) => (
            <Reveal key={s.slug} delay={i * 0.08}>
              <div className="group h-full overflow-hidden rounded-3xl border border-black/5 bg-white shadow-elegant">
                <div className="relative h-72 overflow-hidden">
                  <img src={s.image} alt={`${s.country} reference`} width={1024} height={768} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1.4s] group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/85 via-navy/20 to-transparent" />
                  <div className="absolute left-6 top-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
                    <span>{s.flag}</span> {s.country}
                  </div>
                  <h2 className="absolute bottom-6 left-6 right-6 font-display text-3xl font-bold text-white">{s.title}</h2>
                </div>
                <div className="p-8">
                  <p className="text-sm leading-relaxed text-muted-foreground">{s.intro}</p>
                  <Link to="/services/$slug" params={{ slug: s.slug }} className="mt-6 inline-flex items-center gap-2 font-semibold text-navy-deep transition-all hover:gap-3 hover:text-gold-deep">
                    Explore programme <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mx-auto mt-14 max-w-[1200px] px-6">
          <Reveal>
            <div className="rounded-3xl border border-black/5 bg-cream p-8 md:p-10">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-deep">More visa pathways</p>
              <h2 className="mt-2 font-display text-2xl font-bold text-navy-deep md:text-3xl">Explore additional programs</h2>
              <p className="mt-2 max-w-3xl text-sm text-muted-foreground">Looking for a specific visa route? Browse these program pages for visitor, family, graduate, employer-sponsored and green card pathways.</p>
              <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                {MORE_PROGRAMS.map((g) => (
                  <div key={g.title}>
                    <h3 className="font-display text-lg font-semibold text-navy-deep">{g.title}</h3>
                    <ul className="mt-3 space-y-2">
                      {g.links.map((l) => (
                        <li key={l.to}>
                          <Link to={l.to} className="text-sm text-muted-foreground transition-colors hover:text-gold-deep">{l.label}</Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </PageShell>
  );
}
