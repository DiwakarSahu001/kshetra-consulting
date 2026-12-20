import type { Metadata } from "next";
import MobileNavigation from "@/app/components/MobileNavigation";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Fellowship Concept",
  description:
    "Explore the illustrative Kshetra Fellowship concept, including its development stages and focus areas.",
  alternates: { canonical: "/fellowship" },
  openGraph: {
    type: "website",
    siteName: "Kshetra Consulting",
    title: "Fellowship Concept | Kshetra Consulting",
    description:
      "Explore the illustrative Kshetra Fellowship concept, including its development stages and focus areas.",
    url: "/fellowship",
  },
};

const stages = [
  { number: "01", title: "Explore", description: "Understand the programme, its focus areas and expected commitment." },
  { number: "02", title: "Apply", description: "Share your background, interests and motivation through an expression of interest." },
  { number: "03", title: "Review", description: "Applications are reviewed against programme requirements and cohort objectives." },
  { number: "04", title: "Engage", description: "Selected participants take part in structured learning and applied projects." },
];

const learningAreas = [
  ["01", "Public systems & governance", "Understand how institutions, policies and public programmes operate."],
  ["02", "Research & evidence", "Build skills in problem framing, field research and evidence-led analysis."],
  ["03", "Strategy & execution", "Translate complex challenges into practical plans and delivery frameworks."],
  ["04", "Leadership & collaboration", "Work across disciplines and engage with diverse stakeholders."],
];

export default function FellowshipPage() {
  return (
    <main className="min-h-screen bg-[#F7F7F4] text-[#20251F]">
      <section className="border-b border-[#DCDDD5]">
        <div className="mx-auto max-w-7xl px-6 py-5 flex items-center justify-between">
          <Link href="/" className="text-lg font-semibold tracking-tight">KSHETRA<span className="text-[#A66A43]">.</span></Link>
          <nav className="hidden md:flex gap-7 text-sm text-[#62675F]">
            <Link href="/practices">Practices</Link>
            <Link href="/verticals">Sectors</Link>
            <Link href="/work">Our Work</Link>
            <Link href="/about">About</Link>
          </nav>
          <MobileNavigation />
          <Link href="/contact" className="text-sm font-medium border border-[#263B32] px-4 py-2 rounded-full">Get in touch ↗</Link>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pt-20 pb-24">
        <p className="text-xs uppercase tracking-[0.22em] text-[#A66A43] font-semibold">Fellowship & Leadership</p>
        <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-12 mt-7 items-end">
          <div>
            <h1 className="text-5xl md:text-7xl leading-[1.04] tracking-tight font-semibold max-w-4xl">
              Develop the ability to shape <span className="text-[#A66A43]">systems.</span>
            </h1>
            <p className="mt-8 text-lg text-[#62675F] leading-8 max-w-2xl">
              A programme portal concept for people interested in public systems,
              institutional change, evidence-led strategy and practical execution.
            </p>
            <div className="flex flex-wrap gap-3 mt-9">
              <Link href="/contact" className="bg-[#263B32] text-white px-6 py-3 rounded-full text-sm">Express interest ↗</Link>
              <a href="#programme" className="border border-[#C9CBC2] px-6 py-3 rounded-full text-sm">Explore the programme ↓</a>
            </div>
          </div>
          <div className="bg-[#E9EAE3] p-8 md:p-10 rounded-sm">
            <p className="text-xs uppercase tracking-widest text-[#777B72]">Programme principle</p>
            <p className="text-2xl leading-9 mt-5 font-medium">
              Learn from evidence. Understand institutions. Build for implementation.
            </p>
            <div className="border-t border-[#C9CBC2] mt-8 pt-5 text-sm text-[#62675F]">
              Programme details, cohort dates and eligibility should be published here once officially confirmed.
            </div>
          </div>
        </div>
      </section>

      <section id="programme" className="bg-[#263B32] text-[#F7F7F4] py-20">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-xs uppercase tracking-[0.2em] text-[#D5A27E]">Programme journey</p>
          <h2 className="text-3xl md:text-5xl mt-4 tracking-tight">From curiosity to contribution.</h2>
          <div className="grid md:grid-cols-4 gap-8 mt-14">
            {stages.map((stage) => (
              <div key={stage.number} className="border-t border-white/25 pt-5">
                <span className="text-sm text-[#D5A27E]">{stage.number}</span>
                <h3 className="text-xl mt-5 font-medium">{stage.title}</h3>
                <p className="text-sm text-white/65 leading-7 mt-3">{stage.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.2em] text-[#A66A43]">Learning architecture</p>
          <h2 className="text-3xl md:text-5xl mt-4 tracking-tight">Four connected areas of development.</h2>
        </div>
        <div className="grid md:grid-cols-2 gap-5 mt-12">
          {learningAreas.map(([number, title, description]) => (
            <article key={number} className="bg-white border border-[#E2E3DC] p-7 md:p-9">
              <span className="text-sm text-[#A66A43]">{number}</span>
              <h3 className="text-2xl mt-6 font-medium">{title}</h3>
              <p className="text-[#62675F] leading-7 mt-3">{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-[#DCDDD5] bg-[#EEEFE9]">
        <div className="mx-auto max-w-7xl px-6 py-16 grid md:grid-cols-[1fr_auto] gap-8 items-center">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#A66A43]">Expression of interest</p>
            <h2 className="text-3xl md:text-4xl mt-3">Interested in contributing to institutional change?</h2>
            <p className="text-[#62675F] mt-4 max-w-2xl leading-7">
              Use the enquiry page to share your background and area of interest.
              This is a concept application pathway; no live cohort or selection
              process is being represented here.
            </p>
          </div>
          <Link href="/contact" className="bg-[#263B32] text-white px-6 py-3 rounded-full text-sm whitespace-nowrap">Contact the team ↗</Link>
        </div>
      </section>

      <footer className="mx-auto max-w-7xl px-6 py-8 flex flex-col md:flex-row justify-between gap-4 text-sm text-[#777B72]">
        <span>© 2026 Kshetra Consulting — Design assignment concept</span>
        <div className="flex gap-5"><Link href="/ecosystem">Ecosystem</Link><Link href="/insights">Insights</Link><Link href="/contact">Contact</Link></div>
      </footer>
    </main>
  );
}
