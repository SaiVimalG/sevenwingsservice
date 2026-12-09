import { createFileRoute } from "@tanstack/react-router";
import { BrandPillarPage, buildBrandPillarHead, type BrandPillarConfig } from "@/components/BrandPillarPage";

const CONFIG: BrandPillarConfig = {
  path: "/fees-and-process",
  seoTitle: "7 Wings Immigration Fees, Process & Refund Transparency",
  metaDescription:
    "Understand how 7 Wings Immigration structures fixed consultancy fees, 4-stage milestone workflow, official government charges, and written refund protection.",
  eyebrow: "Transparent Process · Pricing",
  h1: "7 Wings Immigration Fees, Process & Refund Standards",
  subtitle:
    "Fixed-fee engagements shared in writing before you sign—no surprise mark-ups on government fees, clear milestone ownership, and documented refund terms.",
  breadcrumbLabel: "Fees & Process",
  introHeading: "How an Engagement with 7 Wings Immigration Works",
  introParagraphs: [
    "Every client starts with a free, zero-obligation 30-minute consultation—in person at our HITEC City, Hyderabad office or via video call. Before you commit to any service, we assess your eligibility against official country rules and present a written scope covering exact consultancy fees, expected milestones, and third-party government/assessment costs.",
    "Professional consultancy fees cover case strategy, qualification checks, document preparation, translations/attestation coordination, form filing, and interview readiness. Official embassy, VFS, ZAB, WES, skills-assessment, and blocked-account charges are always kept separate and paid directly to the respective bodies.",
  ],
  sections: [
    {
      eyebrow: "4-Stage Workflow",
      heading: "Step-by-Step Case Delivery",
      table: {
        headers: ["Stage", "What Happens", "Deliverables & Outcome"],
        rows: [
          ["01 · Free Profile Audit", "30-min senior counsellor review of age, education, experience & language", "Honest eligibility verdict + recommended country/visa pathway"],
          ["02 · Engagement & Checklist", "Written fixed-fee agreement + personalised document checklist", "Clear scope, milestone schedule, and refund terms in writing"],
          ["03 · Recognition & Prep", "ANABIN/ZAB, WES/IQAS, ACS/EA, translations, blocked account / financial proof", "Verified, embassy-ready application dossier"],
          ["04 · Filing & Arrival Support", "Portal submission, VFS/biometrics prep, mock interview & Essen/post-landing guidance", "Complete tracking through decision and settlement steps"],
        ],
      },
    },
    {
      eyebrow: "Fee Clarity",
      heading: "What Is Included vs. Official Third-Party Charges",
      cards: [
        {
          badge: "Included in Consultancy Fee",
          title: "7 Wings Professional Services",
          description:
            "Eligibility scoring, occupation code alignment (NOC/ISCO), document auditing, cover letters/SOPs, portal filing, and interview coaching.",
        },
        {
          badge: "Paid Directly by Applicant",
          title: "Official Government & Testing Fees",
          description:
            "Embassy/VFS visa fees (e.g., €75 Chancenkarte fee), ZAB/WES/ACS assessments, IELTS/PTE/Goethe exams, police clearance, medicals, and blocked accounts.",
        },
      ],
    },
  ],
  faqs: [
    {
      q: "Why don't you list a single flat price across all visas online?",
      a: "Work, PR, student, and visitor files vary substantially in scope—for example, a Germany Opportunity Card requiring ZAB assessment differs from an Australia 189 skills assessment or a Schengen tourist file. We confirm your exact fixed fee in writing during your free initial consultation.",
    },
    {
      q: "Are there any hidden mark-ups on embassy or VFS fees?",
      a: "No. Official visa, assessment, and exam fees are paid directly to the government authority, VFS, or examining body at published official rates.",
    },
    {
      q: "What happens if an assessment finds I am ineligible before processing begins?",
      a: "Our written Cancellation & Refund Policy covers duplicate payments, uninitiated services, and pre-processing eligibility findings. Read the full policy on /refund.",
    },
  ],
  relatedTitle: "Verify Eligibility & Policies",
  relatedIntro: "Run a free points calculation or review our written legal terms before booking.",
  relatedLinks: [
    { to: "/refund", label: "Cancellation & Refund Policy", description: "Full eligibility conditions for refunds." },
    { to: "/compliance", label: "Company Compliance & Official Channels", description: "Verify 7 Wings Immigration's offices and ethics." },
    { to: "/eligibility", label: "Free Eligibility Calculators", description: "Check your points across 9 visa programs." },
    { to: "/book-consultation", label: "Book Free 30-Min Consultation", description: "Get your written pathway and fee quote." },
  ],
};

export const Route = createFileRoute("/fees-and-process")({
  head: () => buildBrandPillarHead(CONFIG),
  component: () => <BrandPillarPage config={CONFIG} />,
});
