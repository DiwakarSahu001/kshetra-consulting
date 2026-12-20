
import type { Metadata } from "next";
import MobileNavigation from "@/app/components/MobileNavigation";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Website Wireframes",
  description:
    "Explore five low-fidelity website template studies for institutional, knowledge, case study, fellowship and ecosystem content.",
  alternates: { canonical: "/wireframes" },
  openGraph: {
    type: "website",
    siteName: "Kshetra Consulting",
    title: "Website Wireframes | Kshetra Consulting",
    description:
      "Explore five low-fidelity website template studies for institutional, knowledge, case study, fellowship and ecosystem content.",
    url: "/wireframes",
  },
};

const templates = [
  {
    number: "01",
    name: "Institutional Flagship Homepage",
    purpose: "Establish the institutional value proposition and direct visitors to relevant services.",
    sections: [
      "Institutional header and primary navigation",
      "Hero: action-led headline + supporting statement + CTA",
      "Three practice pillars / interactive matrix",
      "Sector focus areas",
      "KPI strip with source annotations",
      "Featured engagements and insights",
      "Leadership / institutional note",
      "Inquiry CTA and footer",
    ],
  },
  {
    number: "02",
    name: "Knowledge & Data Repository",
    purpose: "Help visitors discover, filter and read research and policy publications.",
    sections: [
      "Repository title and introductory context",
      "Search bar and multi-facet filters",
      "Editorial list / data table toggle",
      "Publication cards with date, topic and type",
      "Reader layout with sticky table of contents",
      "Key takeaways, citations and downloads",
      "Related research and footer",
    ],
  },
  {
    number: "03",
    name: "Systems-Change Case Study",
    purpose: "Explain the institutional challenge, intervention architecture and measurable outcomes.",
    sections: [
      "Case title, sector, location and summary",
      "Context and institutional bottleneck",
      "Diagnostic framework",
      "Intervention architecture and process flow",
      "Institutional delivery and stakeholder map",
      "Before / after outcome matrix",
      "Methodology, evidence and limitations",
      "Related engagements and CTA",
    ],
  },
  {
    number: "04",
    name: "Fellowship/Cohort Portal",
    purpose: "Present the programme journey and guide applicants towards an expression of interest.",
    sections: [
      "Programme introduction and eligibility",
      "Cohort roadmap and timeline",
      "Curriculum explorer",
      "Faculty, mentor and fellow profiles",
      "Application steps and requirements",
      "Frequently asked questions",
      "Expression of interest CTA",
    ],
  },
  {
    number: "05",
    name: "Ecosystem & Partner Hub",
    purpose: "Provide distinct entry paths to the wider institutional ecosystem.",
    sections: [
      "Ecosystem introduction",
      "Segmented entry paths by audience",
      "Initiative and partner directory",
      "Filter by theme, geography and organisation type",
      "Research and programme updates",
      "Related resources and contact CTA",
    ],
  },
];

function WireframeBlock({
  label,
  height = "h-12",
  width = "w-full",
}: {
  label: string;
  height?: string;
  width?: string;
}) {
  return (
    <div className={`${height} ${width} flex items-center justify-center border border-dashed border-[#A8AAA0] bg-[#EAEAE4] px-2 text-center text-[10px] text-[#686D64]`}>
      {label}
    </div>
  );
}

function HomepageWireframe() {
  return (
    <div className="space-y-3 border border-[#DCDDD5] bg-white p-4">
      <WireframeBlock label="LOGO                         PRIMARY NAVIGATION                         CONTACT CTA" height="h-12" />
      <WireframeBlock label="HERO: ACTION TITLE + VALUE PROPOSITION + CTA" height="h-36" />
      <div className="grid grid-cols-3 gap-2">
        <WireframeBlock label="PILLAR 01" height="h-20" />
        <WireframeBlock label="PILLAR 02" height="h-20" />
        <WireframeBlock label="PILLAR 03" height="h-20" />
      </div>
      <WireframeBlock label="SECTOR MATRIX" height="h-24" />
      <WireframeBlock label="KPI STRIP + SOURCE NOTES" height="h-16" />
      <div className="grid grid-cols-2 gap-2">
        <WireframeBlock label="FEATURED ENGAGEMENT" height="h-24" />
        <WireframeBlock label="FEATURED INSIGHT" height="h-24" />
      </div>
      <WireframeBlock label="LEADERSHIP NOTE + INQUIRY CTA" height="h-20" />
      <WireframeBlock label="FOOTER / ECOSYSTEM LINKS" height="h-12" />
    </div>
  );
}

function RepositoryWireframe() {
  return (
    <div className="space-y-3 border border-[#DCDDD5] bg-white p-4">
      <WireframeBlock label="HEADER + NAVIGATION" />
      <WireframeBlock label="REPOSITORY TITLE + INTRODUCTION" height="h-24" />
      <div className="grid grid-cols-3 gap-2">
        <div className="col-span-2">
          <WireframeBlock label="SEARCH PUBLICATIONS" />
        </div>
        <WireframeBlock label="SORT BY" />
      </div>
      <div className="grid grid-cols-3 gap-2">
        <WireframeBlock label="FILTERS" height="h-36" />
        <div className="col-span-2 space-y-2">
          <WireframeBlock label="PUBLICATION CARD 01" height="h-16" />
          <WireframeBlock label="PUBLICATION CARD 02" height="h-16" />
          <WireframeBlock label="PUBLICATION CARD 03" height="h-16" />
        </div>
      </div>
      <WireframeBlock label="PAGINATION + FOOTER" />
    </div>
  );
}

function CaseStudyWireframe() {
  return (
    <div className="space-y-3 border border-[#DCDDD5] bg-white p-4">
      <WireframeBlock label="HEADER + BREADCRUMB" />
      <WireframeBlock label="CASE TITLE + EXECUTIVE SUMMARY" height="h-28" />
      <WireframeBlock label="CONTEXT / BOTTLENECK" height="h-20" />
      <WireframeBlock label="DIAGNOSTIC FRAMEWORK" height="h-24" />
      <WireframeBlock label="INTERVENTION FLOW: STEP 01 → 02 → 03" height="h-24" />
      <WireframeBlock label="STAKEHOLDER MAP / DELIVERY MODEL" height="h-28" />
      <div className="grid grid-cols-2 gap-2">
        <WireframeBlock label="BASELINE" height="h-20" />
        <WireframeBlock label="OUTCOME" height="h-20" />
      </div>
      <WireframeBlock label="METHODOLOGY + EVIDENCE + LIMITATIONS" height="h-20" />
    </div>
  );
}

function FellowshipWireframe() {
  return (
    <div className="space-y-3 border border-[#DCDDD5] bg-white p-4">
      <WireframeBlock label="HEADER + NAVIGATION" />
      <WireframeBlock label="PROGRAMME INTRODUCTION + APPLY CTA" height="h-28" />
      <WireframeBlock label="ELIGIBILITY + PROGRAMME OVERVIEW" height="h-20" />
      <WireframeBlock label="COHORT ROADMAP / TIMELINE" height="h-24" />
      <WireframeBlock label="CURRICULUM EXPLORER" height="h-28" />
      <div className="grid grid-cols-3 gap-2">
        <WireframeBlock label="MENTOR 01" height="h-20" />
        <WireframeBlock label="MENTOR 02" height="h-20" />
        <WireframeBlock label="MENTOR 03" height="h-20" />
      </div>
      <WireframeBlock label="APPLICATION STEPS + FAQ + EOI" height="h-24" />
    </div>
  );
}

function EcosystemWireframe() {
  return (
    <div className="space-y-3 border border-[#DCDDD5] bg-white p-4">
      <WireframeBlock label="HEADER + NAVIGATION" />
      <WireframeBlock label="ECOSYSTEM INTRODUCTION" height="h-24" />
      <div className="grid grid-cols-3 gap-2">
        <WireframeBlock label="ADVISORY" height="h-20" />
        <WireframeBlock label="RESEARCH" height="h-20" />
        <WireframeBlock label="LEARNING" height="h-20" />
      </div>
      <WireframeBlock label="SEARCH + FILTER DIRECTORY" />
      <div className="grid grid-cols-2 gap-2">
        <WireframeBlock label="PARTNER / INITIATIVE CARD" height="h-24" />
        <WireframeBlock label="PARTNER / INITIATIVE CARD" height="h-24" />
      </div>
      <WireframeBlock label="UPDATES + RELATED RESOURCES" height="h-20" />
      <WireframeBlock label="CONTACT CTA + FOOTER" />
    </div>
  );
}

const previews = [
  { name: "Flagship Homepage", component: <HomepageWireframe /> },
  { name: "Knowledge Repository", component: <RepositoryWireframe /> },
  { name: "Case Study Engine", component: <CaseStudyWireframe /> },
  { name: "Fellowship/Cohort Portal", component: <FellowshipWireframe /> },
  { name: "Ecosystem Hub", component: <EcosystemWireframe /> },
];

export default function WireframesPage() {
  return (
    <main className="min-h-screen bg-[#F7F7F4] text-[#20251F]">
      <header className="border-b border-[#DCDDD5]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link href="/" className="text-xl font-bold">
            KSHETRA<span className="text-[#A66A43]">.</span>CONSULTING
          </Link>
          <nav className="hidden gap-6 text-sm md:flex">
            <Link href="/practices">Practices</Link>
            <Link href="/work">Our Work</Link>
            <Link href="/insights">Insights</Link>
            <Link href="/contact">Contact</Link>
          </nav>
          <MobileNavigation />
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#A66A43]">
          UX Documentation / Low-Fidelity
        </p>
        <h1 className="mt-6 max-w-4xl text-5xl font-semibold leading-tight md:text-6xl">
          Structure before visual expression.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-[#777B72]">
          Five reusable page-template wireframes showing content hierarchy,
          layout regions and information placement before high-fidelity styling.
        </p>
      </section>

      <section className="border-y border-[#DCDDD5] bg-white">
        <div className="mx-auto max-w-7xl px-6 py-12">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#A66A43]">
            Reference viewports
          </p>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {[
              ["Desktop", "1440px", "Multi-column editorial layouts"],
              ["Tablet", "768px", "Flexible grids and compact navigation"],
              ["Mobile", "390px", "Single-column, prioritised content"],
            ].map(([name, size, description]) => (
              <div key={name} className="border border-[#DCDDD5] p-5">
                <p className="text-sm text-[#A66A43]">{name}</p>
                <p className="mt-2 text-3xl font-semibold">{size}</p>
                <p className="mt-2 text-sm text-[#777B72]">{description}</p>
              </div>
            ))}
          </div>
          <p className="mt-5 text-xs leading-6 text-[#777B72]">
            The wireframe structures below are responsive previews. Validate
            each template at all three reference viewport widths during
            implementation and final QA.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#A66A43]">
          Five required templates
        </p>
        <h2 className="mt-3 text-3xl font-semibold">Low-fidelity layout studies.</h2>

        <div className="mt-10 space-y-12">
          {templates.map((template, index) => (
            <article key={template.number} className="border border-[#DCDDD5] bg-white p-5 md:p-8">
              <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
                <div>
                  <p className="text-xs font-semibold text-[#A66A43]">
                    TEMPLATE {template.number}
                  </p>
                  <h3 className="mt-3 text-2xl font-semibold">{template.name}</h3>
                  <p className="mt-4 text-sm leading-7 text-[#777B72]">
                    {template.purpose}
                  </p>
                  <h4 className="mt-7 text-xs font-semibold uppercase tracking-widest">
                    Content sequence
                  </h4>
                  <ol className="mt-4 space-y-3">
                    {template.sections.map((section, i) => (
                      <li key={section} className="flex gap-3 text-sm leading-6">
                        <span className="text-[#A66A43]">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span>{section}</span>
                      </li>
                    ))}
                  </ol>
                </div>
                <div>
                  <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#777B72]">
                    Structural wireframe preview
                  </p>
                  {previews[index].component}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-[#DCDDD5] bg-white">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#A66A43]">
            UX rationale
          </p>
          <h2 className="mt-3 text-3xl font-semibold">Why these structures work.</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            <div className="border-t-2 border-[#A66A43] pt-5">
              <h3 className="font-semibold">Progressive disclosure</h3>
              <p className="mt-2 text-sm leading-7 text-[#777B72]">
                Start with a concise summary and reveal deeper evidence and detail as users need it.
              </p>
            </div>
            <div className="border-t-2 border-[#A66A43] pt-5">
              <h3 className="font-semibold">Scannable information</h3>
              <p className="mt-2 text-sm leading-7 text-[#777B72]">
                Use clear section labels, short content blocks and consistent card structures.
              </p>
            </div>
            <div className="border-t-2 border-[#A66A43] pt-5">
              <h3 className="font-semibold">Evidence-led communication</h3>
              <p className="mt-2 text-sm leading-7 text-[#777B72]">
                Keep sources, methodologies and outcome limitations close to the claims they support.
              </p>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#DCDDD5] px-6 py-8 text-sm text-[#777B72]">
        <div className="mx-auto flex max-w-7xl justify-between">
          <p>© 2026 Kshetra Consulting. Wireframe documentation.</p>
          <Link href="/">Back to Home ↑</Link>
        </div>
      </footer>
    </main>
  );
}
