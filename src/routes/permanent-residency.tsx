import { createFileRoute } from "@tanstack/react-router";
import { BrandPillarPage, buildBrandPillarHead, type BrandPillarConfig } from "@/components/BrandPillarPage";

const CONFIG: BrandPillarConfig = {
  path: "/permanent-residency",
  seoTitle: "Permanent Residency (PR) Visas | 7 Wings Immigration",
  metaDescription:
    "Compare Australia PR (189/190/491), Canada PR (Express Entry & PNP), Germany settlement & UK/NZ residence pathways with 7 Wings Immigration Hyderabad.",
  eyebrow: "Permanent Residency Pathways",
  h1: "Permanent Residency (PR) Services — 7 Wings Immigration",
  subtitle:
    "Evidence-based PR planning for skilled professionals and families in Hyderabad—covering points optimisation, skills assessments, ECA, state/provincial nominations, and lodgement.",
  breadcrumbLabel: "Permanent Residency",
  introHeading: "Direct & Step-Wise PR Pathways from India",
  introParagraphs: [
    "Securing Permanent Residency abroad depends on matching your age, education, skilled work experience, and English or German proficiency to the right country matrix. Canada and Australia offer direct points-tested PR from India, while Germany and the UK provide accelerated permanent settlement after working locally on skilled permits.",
    "At 7 Wings Immigration, every PR engagement begins with a full points audit and occupation check so you pursue realistic pathways rather than wasting months in low-probability pools.",
  ],
  sections: [
    {
      eyebrow: "Primary PR Destinations",
      heading: "PR Pathways Guided by 7 Wings Immigration",
      cards: [
        {
          badge: "Points-Tested Direct PR",
          title: "Australia PR (Subclass 189, 190 & 491)",
          description:
            "Skills assessment preparation (ACS, Engineers Australia, VETASSESS), PTE/IELTS uplift, and NSW/VIC/WA/SA/QLD state nomination strategy.",
          to: "/services/australia-pr",
          linkLabel: "Explore Australia PR",
        },
        {
          badge: "Express Entry & PNP",
          title: "Canada PR (FSWP, CEC & Category Draws)",
          description:
            "WES/IQAS credential assessments, NOC 2021 TEER alignment, CRS optimisation, and parallel Provincial Nominee Program monitoring.",
          to: "/services/canada-pr",
          linkLabel: "Explore Canada PR",
        },
        {
          badge: "European Settlement",
          title: "Germany PR (Niederlassungserlaubnis)",
          description:
            "Enter via Opportunity Card or Skilled Worker / EU Blue Card and transition to permanent settlement in 21–33 months under German rules.",
          to: "/programs/germany-permanent-residency",
          linkLabel: "Germany PR pathway",
        },
        {
          badge: "Fast-Track UK ILR",
          title: "UK Global Talent & Skilled Settlement",
          description:
            "3-year ILR pathway for endorsed Exceptional Talent leaders or 5-year settlement on sponsored Skilled Worker routes.",
          to: "/programs/uk-global-talent-visa",
          linkLabel: "UK Global Talent",
        },
      ],
    },
    {
      eyebrow: "Side-by-Side Comparison",
      heading: "Comparing Major PR Systems for Indian Applicants",
      table: {
        headers: ["Destination", "Selection System", "Key Threshold / Requirement", "Family Included?"],
        rows: [
          ["Australia (189 / 190 / 491)", "SkillSelect Points Grid", "65+ statutory points; under age 45 at invitation", "Yes (spouse & dependents)"],
          ["Canada (Express Entry)", "CRS Ranking + Category Draws", "67/100 FSWP eligibility + competitive CRS / PNP (+600)", "Yes (spouse & dependents)"],
          ["Germany (via Blue Card)", "Residence Duration + Language", "21 months with B1 German or 27 months with A1 German", "Once work permit held"],
        ],
      },
    },
  ],
  faqs: [
    {
      q: "Which country is fastest for Indian professionals seeking PR right now?",
      a: "It depends on your occupation, age, and language test score. Healthcare, STEM, and trades applicants with strong IELTS/CELPIP or French often convert Canada category-based Express Entry or Australian state-nominated 190/491 rounds fastest, while Germany Blue Card holders qualify for settlement in 21–27 months.",
    },
    {
      q: "Can I check my Australia and Canada PR points before paying any fee?",
      a: "Yes. All of our Australia 189/190/491, Canada CRS/FSWP/SINP/QSWP, and Germany Opportunity Card calculators are completely free to use online.",
    },
    {
      q: "Do you handle WES, ACS, and Engineers Australia assessments?",
      a: "Yes. Document verification, CDR/RPL/experience-letter formatting, and credential assessment filing are included in our PR service scope.",
    },
  ],
  relatedTitle: "Free PR Points Calculators & Occupation Tools",
  relatedIntro: "Benchmark your current score across Australia and Canada before booking your strategy call.",
  relatedLinks: [
    { to: "/eligibility/australia/189-points-calculator", label: "Australia 189 Points Calculator", description: "Check SkillSelect Independent PR points." },
    { to: "/eligibility/australia/190-points-calculator", label: "Australia 190 Points Calculator", description: "Include +5 state nomination points." },
    { to: "/eligibility/canada/crs-calculator", label: "Canada Express Entry CRS Calculator", description: "Estimate your 1,200-point CRS score." },
    { to: "/canada/noc-finder", label: "Canada NOC 2021 Finder", description: "Verify your 5-digit NOC & TEER category." },
  ],
};

export const Route = createFileRoute("/permanent-residency")({
  head: () => buildBrandPillarHead(CONFIG),
  component: () => <BrandPillarPage config={CONFIG} />,
});
