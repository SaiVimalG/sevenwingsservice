import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHero } from "@/components/layout/PageShell";
import { Reveal } from "@/components/motion/Reveal";
import sharingPhoto from "@/assets/immigration-consultation.jpg.asset.json";
import { FAQS } from "@/lib/site";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "Immigration FAQs: Visa Fees, Timelines & Eligibility | 7 Wings" },
      { name: "description", content: "Answers to top Hyderabad visa questions: Germany Opportunity Card 2026 funds, Australia & Canada PR timelines, transparent fees & refund policy." },
      { property: "og:title", content: "Immigration FAQs: Fees, Timelines & Eligibility | 7 Wings" },
      { property: "og:description", content: "Answers to top visa questions on Germany Opportunity Card, Australia PR, Canada PR, fees and timelines from Hyderabad's senior consultants." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: `https://www.7wingsimmigration.com${sharingPhoto.url}` },
      { name: "twitter:image", content: `https://www.7wingsimmigration.com${sharingPhoto.url}` },
      { property: "og:url", content: "https://www.7wingsimmigration.com/faq" },
      { name: "twitter:title", content: "Immigration FAQs | 7 Wings Hyderabad" },
      { name: "twitter:description", content: "Germany, Australia, Canada PR and JSS questions answered by Hyderabad's senior consultants." },
    ],
    links: [{ rel: "canonical", href: "https://www.7wingsimmigration.com/faq" }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://www.7wingsimmigration.com/" }, { "@type": "ListItem", position: 2, name: "FAQs", item: "https://www.7wingsimmigration.com/faq" }] }) }, {
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: FAQS.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      }),
    }],
  }),
  component: FAQ,
});

function FAQ() {
  return (
    <PageShell>
      <PageHero image={sharingPhoto.url} eyebrow="FAQ" title="Everything you wanted to ask, in one place." subtitle="Don't see your question here? Reach out — we'll reply within 4 working hours." />
      <section className="py-12 md:py-10">
        <div className="mx-auto max-w-3xl space-y-3 px-6">
          {FAQS.map((f, i) => (
            <Reveal key={f.q} delay={i * 0.04}>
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
    </PageShell>
  );
}
