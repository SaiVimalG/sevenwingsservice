import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHero } from "@/components/layout/PageShell";
import { Reveal } from "@/components/motion/Reveal";
import { ConsultationForm } from "@/components/forms/Forms";
import { breadcrumbJsonLd, socialImageMeta } from "@/lib/seo";

export const Route = createFileRoute("/book-consultation")({
  head: () => ({
    meta: [
      { title: "Free Immigration Consultation in Hyderabad | 7 Wings" },
      { name: "description", content: "Book a free 30-minute consultation in Hyderabad. Get profile scoring for Germany, Australia, Canada, UK and JSS pathways from senior consultants." },
      { property: "og:title", content: "Free Immigration Consultation | 7 Wings Hyderabad" },
      { property: "og:description", content: "Book a free 30-minute consultation for Germany, Australia, Canada, UK and JSS pathways." },
      { property: "og:url", content: "https://www.7wingsimmigration.com/book-consultation" },
      ...socialImageMeta(),
      { name: "twitter:title", content: "Free Immigration Consultation | 7 Wings" },
      { name: "twitter:description", content: "Book a free 30-minute immigration consultation with senior counsellors in Hyderabad." },
    ],
    links: [{ rel: "canonical", href: "https://www.7wingsimmigration.com/book-consultation" }],
    scripts: [breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Book Consultation", path: "/book-consultation" }])],
  }),
  component: Book,
});

function Book() {
  return (
    <PageShell>
      <PageHero eyebrow="Book a Consultation" title="Free. 30 minutes. Senior counsellor." subtitle="We'll score your profile against every available pathway in one sitting — no obligation." />
      <section className="py-12 md:py-10">
        <div className="mx-auto max-w-3xl px-6">
          <Reveal>
            <div className="rounded-3xl border border-black/5 bg-white p-8 shadow-elegant">
              <ConsultationForm />
            </div>
          </Reveal>
        </div>
      </section>
    </PageShell>
  );
}
