
import type { Metadata } from "next";
import MobileNavigation from "@/app/components/MobileNavigation";
import Link from "next/link";
import {
  ArrowUpRight,
  Building2,
  ChartNoAxesCombined,
  Landmark,
  Network,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Selected Work and Case Studies",
  description:
    "Review illustrative case studies and engagement frameworks for district service delivery and MSME transformation.",
  alternates: { canonical: "/work" },
  openGraph: {
    type: "website",
    siteName: "Kshetra Consulting",
    title: "Selected Work and Case Studies | Kshetra Consulting",
    description:
      "Review illustrative case studies and engagement frameworks for district service delivery and MSME transformation.",
    url: "/work",
  },
};

const caseStudies = [
  {
    number: "01",
    category: "PUBLIC GOVERNANCE",
    title: "Strengthening district-level service delivery",
    context:
      "Public institutions often face coordination gaps, fragmented workflows and inconsistent service-delivery processes.",
    intervention:
      "A proposed approach combining institutional diagnostics, workflow mapping, stakeholder coordination and measurable delivery indicators.",
    outcomes: [
      "Clearer institutional responsibilities",
      "Structured service-delivery workflows",
      "Defined monitoring indicators",
    ],
    icon: Landmark,
  },
  {
    number: "02",
    category: "ENTERPRISE TRANSFORMATION",
    title: "Improving operational efficiency for MSMEs",
    context:
      "Growing enterprises may struggle with procurement inefficiencies, operational bottlenecks and limited process visibility.",
    intervention:
      "A proposed diagnostic framework covering cost-to-value analysis, process reviews and operational improvement priorities.",
    outcomes: [
      "Visibility into cost drivers",
      "Prioritised efficiency opportunities",
      "Actionable improvement roadmap",
    ],
    icon: Building2,
  },
  {
    number: "03",
    category: "SYSTEMS & INFRASTRUCTURE",
    title: "Designing integrated programme delivery",
    context:
      "Multi-stakeholder programmes require coordination across institutions, implementation teams and local communities.",
    intervention:
      "A proposed delivery architecture using stakeholder mapping, SOP design, programme milestones and monitoring frameworks.",
    outcomes: [
      "Defined stakeholder roles",
      "Consistent implementation processes",
      "Structured programme monitoring",
    ],
    icon: Network,
  },
];

export default function WorkPage() {
  return (
    <main className="min-h-screen bg-[#F7F7F4] text-[#20251F]">
      <header className="border-b border-[#DCDDD5]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link href="/" className="text-xl font-bold tracking-tight">
            KSHETRA<span className="text-[#A66A43]">.</span>
            <span className="ml-1 text-sm font-medium text-[#777B72]">
              CONSULTING
            </span>
          </Link>

          <nav className="hidden items-center gap-8 text-sm text-[#555B52] md:flex">
            <Link href="/practices" className="hover:text-[#A66A43]">
              Practices
            </Link>
            <Link href="/verticals" className="hover:text-[#A66A43]">
              Sectors
            </Link>
            <Link href="/work" className="text-[#A66A43]">
              Our Work
            </Link>
            <Link href="/#about" className="hover:text-[#A66A43]">
              About
            </Link>
          </nav>
          <MobileNavigation />

          <Link
            href="/#contact"
            className="hidden border border-[#293B32] px-5 py-3 text-sm font-medium transition hover:bg-[#293B32] hover:text-white sm:block"
          >
            Start a Conversation ↗
          </Link>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-6 pb-20 pt-24">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#A66A43]">
          Selected Work & Methodologies
        </p>

        <div className="mt-7 grid gap-10 lg:grid-cols-[1.4fr_0.6fr]">
          <div>
            <h1 className="max-w-4xl text-5xl font-semibold leading-[1.12] tracking-tight md:text-7xl">
              From complex challenges
              <br />
              <span className="text-[#A66A43]">to practical outcomes.</span>
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-8 text-[#646A61]">
              Explore illustrative engagement frameworks that demonstrate
              how structured diagnostics, institutional thinking and
              execution architecture can address complex challenges.
            </p>
          </div>

          <div className="flex flex-col justify-end border-l border-[#D5D7CE] pl-7">
            <ChartNoAxesCombined size={30} className="text-[#A66A43]" />
            <p className="mt-5 text-xl leading-8 text-[#39463B]">
              Every engagement begins with understanding the context,
              identifying the bottleneck and defining a measurable path
              forward.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-[#DCDDD5] bg-[#EEEFE9]">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-9 md:grid-cols-3">
          {[
            ["01", "Context", "Understand the institutional challenge."],
            ["02", "Intervention", "Design a practical delivery response."],
            ["03", "Outcomes", "Define measurable indicators of progress."],
          ].map(([number, title, description]) => (
            <div key={number}>
              <span className="text-sm text-[#A66A43]">{number}</span>
              <h2 className="mt-2 text-xl font-semibold">{title}</h2>
              <p className="mt-2 text-sm leading-6 text-[#6B7067]">
                {description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A66A43]">
            Engagement Frameworks
          </p>
          <h2 className="mt-4 text-3xl font-semibold md:text-4xl">
            How we approach complex systems.
          </h2>
        </div>

        <div className="space-y-7">
          {caseStudies.map((study) => {
            const Icon = study.icon;

            return (
              <article
                key={study.number}
                className="border border-[#DCDDD5] bg-[#FBFBF8] p-7 md:p-10"
              >
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <span className="text-xs font-semibold tracking-[0.15em] text-[#A66A43]">
                    {study.category}
                  </span>
                  <span className="text-sm text-[#85897F]">
                    FRAMEWORK {study.number}
                  </span>
                </div>

                <div className="mt-7 grid gap-10 lg:grid-cols-[1fr_1fr]">
                  <div>
                    <div className="flex items-center gap-3">
                      <Icon size={23} className="text-[#687467]" />
                      <h3 className="text-2xl font-semibold leading-tight">
                        {study.title}
                      </h3>
                    </div>

                    <div className="mt-8">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#A66A43]">
                        01 / Context & Bottleneck
                      </p>
                      <p className="mt-3 leading-7 text-[#646A61]">
                        {study.context}
                      </p>
                    </div>

                    <div className="mt-7">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#A66A43]">
                        02 / Intervention Architecture
                      </p>
                      <p className="mt-3 leading-7 text-[#646A61]">
                        {study.intervention}
                      </p>
                    </div>
                  </div>

                  <div className="bg-[#F0F1EB] p-7">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#A66A43]">
                      03 / Intended Outcomes
                    </p>
                    <p className="mt-2 text-sm text-[#777B72]">
                      Illustrative outcome indicators — not verified project
                      results.
                    </p>

                    <ul className="mt-6 space-y-5">
                      {study.outcomes.map((outcome) => (
                        <li
                          key={outcome}
                          className="flex items-start gap-3 text-sm leading-6 text-[#39463B]"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A66A43]" />
                          {outcome}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="bg-[#293B32] px-6 py-20 text-white">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D5A17B]">
            Our Methodology
          </p>
          <h2 className="mt-5 max-w-3xl text-3xl font-semibold leading-tight md:text-5xl">
            Diagnose the system. Design the response. Strengthen delivery.
          </h2>
          <p className="mt-6 max-w-2xl leading-7 text-[#D2D8D0]">
            Our approach connects evidence, institutional capability and
            implementation thinking to create practical pathways for change.
          </p>

          <Link
            href="/practices"
            className="mt-9 inline-flex items-center gap-3 border border-white/40 px-6 py-4 text-sm transition hover:bg-white hover:text-[#293B32]"
          >
            Explore our practices
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>

      <footer className="border-t border-[#DCDDD5] px-6 py-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 text-sm text-[#777B72] sm:flex-row">
          <p>© 2026 Kshetra Consulting. Concept website prototype.</p>
          <Link href="/" className="hover:text-[#A66A43]">
            Back to Home ↑
          </Link>
        </div>
      </footer>
    </main>
  );
}
