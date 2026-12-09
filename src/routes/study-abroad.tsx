import { createFileRoute } from "@tanstack/react-router";
import { BrandPillarPage, buildBrandPillarHead, type BrandPillarConfig } from "@/components/BrandPillarPage";

const CONFIG: BrandPillarConfig = {
  path: "/study-abroad",
  seoTitle: "Study Abroad & Student Visas | 7 Wings Immigration",
  metaDescription:
    "7 Wings Immigration student visa guidance in Hyderabad for Germany (APS & Blocked Account), Australia (Subclass 500), Canada (DLI) & UK universities.",
  eyebrow: "Overseas Education & Study-to-PR",
  h1: "Study Abroad & Student Visa Guidance — 7 Wings Immigration",
  subtitle:
    "Strategic university shortlisting, financial-proof preparation, and post-study work-to-PR planning for students in Hyderabad and Telangana.",
  breadcrumbLabel: "Study Abroad",
  introHeading: "Plan Education with Clear Post-Study Work & Settlement Outcomes",
  introParagraphs: [
    "Choosing an international degree is both an academic and an immigration decision. Post-study work rights, shortage-sector demand, and permanent residency transition rules vary widely across Germany, Australia, Canada, and the United Kingdom.",
    "7 Wings Immigration guides Indian students through university selection, admission documentation, APS / GTE / Statement of Purpose checks, blocked account or GIC setup, and clean student-visa filing—so your degree sets up a compliant post-study career.",
  ],
  sections: [
    {
      eyebrow: "Study Destinations",
      heading: "Student Visa & Post-Study Pathways We Support",
      cards: [
        {
          badge: "Germany",
          title: "Germany Student Visa & APS Guidance",
          description:
            "Public and private university pathways, APS certificate preparation, Sperrkonto (€1,091/mo in 2026), and 18-month post-study job-seeker permit.",
          to: "/programs/germany-student-visa",
          linkLabel: "Germany student guide",
        },
        {
          badge: "Australia",
          title: "Australia Subclass 500 & 485 Post-Study",
          description:
            "CoE, Genuine Student (GS) statement prep, OSHC, and Subclass 485 Temporary Graduate work planning.",
          to: "/programs/australia-student-visa",
          linkLabel: "Australia student visa",
        },
        {
          badge: "Canada",
          title: "Canada Study Permit (DLI & PGWP)",
          description:
            "Designated Learning Institution selection aligned with Post-Graduation Work Permit (PGWP) and Canadian Experience Class PR rules.",
          to: "/programs/canada-student-visa",
          linkLabel: "Canada student visa",
        },
        {
          badge: "United Kingdom",
          title: "UK Student Visa & Graduate Route",
          description:
            "CAS preparation, financial maintenance verification, and 2-year Graduate Route post-study work options.",
          to: "/programs/uk-student-visa",
          linkLabel: "UK student route",
        },
      ],
    },
    {
      eyebrow: "Student Visa Checklist",
      heading: "Core Documents Prepared Before Lodging",
      bullets: [
        "Confirmed university offer letter (Unconditional Offer / CoE / CAS / Zulassungsbescheid).",
        "Valid passport, academic transcripts, degree certificates, and APS certificate (for Germany).",
        "Approved English or German proficiency scores (IELTS, PTE, TOEFL, or TestDaF/Goethe).",
        "Compliant proof of tuition & living funds (Blocked Account / GIC / education loan sanction / bank statements).",
        "Country-specific health insurance and tailored Statement of Purpose / Motivation Letter.",
      ],
    },
  ],
  faqs: [
    {
      q: "Why choose Germany for higher studies from Hyderabad?",
      a: "Public universities in Germany typically charge minimal semester contributions rather than high international tuition, and graduates receive an 18-month job-seeker residence permit after finishing their degree.",
    },
    {
      q: "How does 7 Wings Immigration help after I graduate abroad?",
      a: "We map your degree to post-study work permits (Germany 18-month permit, Australia 485, Canada PGWP, UK Graduate Route) and long-term skilled migration or PR pathways.",
    },
    {
      q: "Do you help with APS and blocked accounts for Germany?",
      a: "Yes. Our Hyderabad Germany desk walks students through APS documentation order, blocked account funding, and German national D-visa appointment preparation.",
    },
  ],
  relatedTitle: "Continue Your Study & Post-Study Planning",
  relatedIntro: "Explore post-study work options and schedule a free profile evaluation.",
  relatedLinks: [
    { to: "/work-visas", label: "Post-Study Work Visa Pathways", description: "See how student visas transition to skilled work." },
    { to: "/permanent-residency", label: "Permanent Residency Routes", description: "Plan long-term settlement across Germany, Australia & Canada." },
    { to: "/hyderabad-office", label: "Visit Our HITEC City Office", description: "Bring your transcripts for an in-person review." },
    { to: "/book-consultation", label: "Book Free Student Consultation", description: "Talk with a senior counsellor in Hyderabad." },
  ],
};

export const Route = createFileRoute("/study-abroad")({
  head: () => buildBrandPillarHead(CONFIG),
  component: () => <BrandPillarPage config={CONFIG} />,
});
