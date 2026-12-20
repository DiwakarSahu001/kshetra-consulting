
import type { Metadata } from "next";
import MobileNavigation from "@/app/components/MobileNavigation";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "District Service Delivery Case Study",
  description:
    "An illustrative district service-delivery case study covering context, diagnosis, proposed intervention, delivery approach and indicators.",
  alternates: { canonical: "/work/district-service-delivery" },
  openGraph: {
    type: "website",
    siteName: "Kshetra Consulting",
    title: "District Service Delivery Case Study | Kshetra Consulting",
    description:
      "An illustrative district service-delivery case study covering context, diagnosis, proposed intervention, delivery approach and indicators.",
    url: "/work/district-service-delivery",
  },
};

const stages = [
  ["01", "Institutional diagnosis", "Map departments, responsibilities, workflows and coordination dependencies."],
  ["02", "Bottleneck identification", "Identify service-delivery delays, information gaps and process duplication."],
  ["03", "Intervention design", "Develop SOPs, ownership matrices, escalation paths and monitoring indicators."],
  ["04", "Delivery monitoring", "Track implementation milestones and review performance through structured feedback."],
];
const diagnosticStages = stages.slice(0, 2);
const interventionStages = stages.slice(2, 3);
const deliveryStages = stages.slice(3);

export default function DistrictCaseStudy() {
  return (
    <main className="min-h-screen bg-[#F7F7F4] text-[#20251F]">
      <header className="border-b border-[#DCDDD5] px-6 py-5">
        <div className="mx-auto flex max-w-7xl justify-between">
          <Link href="/" className="text-xl font-bold">KSHETRA<span className="text-[#A66A43]">.</span> CONSULTING</Link>
          <MobileNavigation />
          <Link href="/work" className="text-sm text-[#A66A43]">← All Work</Link>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A66A43]">Illustrative Case Study · Public Governance</p>
        <h1 className="mt-7 max-w-4xl text-5xl font-semibold leading-tight md:text-7xl">
          Strengthening district-level
          <span className="text-[#A66A43]"> service delivery.</span>
        </h1>
        <p className="mt-8 max-w-3xl text-lg leading-8 text-[#646A61]">
          An illustrative systems-change framework for improving institutional
          coordination, process clarity and public service delivery.
        </p>
        <div className="mt-10 border-l-2 border-[#A66A43] bg-[#EEEFE9] p-5 text-sm leading-6 text-[#555B52]">
          This is a conceptual demonstration for the website prototype, not a
          claim of an actual Kshetra engagement or verified impact.
        </div>
      </section>

      <section className="border-y border-[#DCDDD5] bg-[#EEEFE9] px-6 py-12">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-3">
          <div><p className="text-xs text-[#85897F]">SYSTEM LEVEL</p><h2 className="mt-2 text-xl font-semibold">District administration</h2></div>
          <div><p className="text-xs text-[#85897F]">CORE CHALLENGE</p><h2 className="mt-2 text-xl font-semibold">Fragmented delivery</h2></div>
          <div><p className="text-xs text-[#85897F]">METHOD</p><h2 className="mt-2 text-xl font-semibold">Institutional redesign</h2></div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A66A43]">01 / Context</p>
            <h2 className="mt-4 text-3xl font-semibold">Understanding the delivery challenge.</h2>
          </div>
          <div className="space-y-5 leading-8 text-[#646A61]">
            <p>Public programmes often involve multiple departments, field-level institutions and community stakeholders.</p>
          </div>
        </div>

        <div className="my-16 border-t border-[#DCDDD5]" />

        <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A66A43]">02 / Problem</p>
            <h2 className="mt-4 text-3xl font-semibold">Fragmented delivery and unclear coordination.</h2>
          </div>
          <div className="space-y-5 leading-8 text-[#646A61]">
            <p>Without clearly defined roles and coordination processes, implementation can become fragmented.</p>
          </div>
        </div>

        <div className="my-16 border-t border-[#DCDDD5]" />

        <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A66A43]">03 / Diagnostic Framework</p>
            <h2 className="mt-4 text-3xl font-semibold">Map roles, handoffs and information needs.</h2>
          </div>
          <div className="space-y-6">
            <p className="leading-8 text-[#646A61]">Typical diagnostic questions include: Where do handoffs fail? Which processes lack ownership? How is service quality monitored? What information is needed for timely decisions?</p>
            {diagnosticStages.map(([number, title, description]) => (
              <div key={number} className="flex gap-5 border-b border-[#DCDDD5] pb-6">
                <span className="text-sm text-[#A66A43]">{number}</span>
                <div><h3 className="text-xl font-semibold">{title}</h3><p className="mt-2 leading-7 text-[#6B7067]">{description}</p></div>
              </div>
            ))}
          </div>
        </div>

        <div className="my-16 border-t border-[#DCDDD5]" />

        <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A66A43]">04 / Intervention</p>
            <h2 className="mt-4 text-3xl font-semibold">Define roles, processes and escalation paths.</h2>
          </div>
          <div className="space-y-6">
            {interventionStages.map(([number, title, description]) => (
              <div key={number} className="flex gap-5 border-b border-[#DCDDD5] pb-6">
                <span className="text-sm text-[#A66A43]">{number}</span>
                <div><h3 className="text-xl font-semibold">{title}</h3><p className="mt-2 leading-7 text-[#6B7067]">{description}</p></div>
              </div>
            ))}
          </div>
        </div>

        <div className="my-16 border-t border-[#DCDDD5]" />

        <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A66A43]">05 / Delivery Approach</p>
            <h2 className="mt-4 text-3xl font-semibold">Monitor implementation and review progress.</h2>
          </div>
          <div className="space-y-6">
            {deliveryStages.map(([number, title, description]) => (
              <div key={number} className="flex gap-5 border-b border-[#DCDDD5] pb-6">
                <span className="text-sm text-[#A66A43]">{number}</span>
                <div><h3 className="text-xl font-semibold">{title}</h3><p className="mt-2 leading-7 text-[#6B7067]">{description}</p></div>
              </div>
            ))}
          </div>
        </div>

        <div className="my-16 border-t border-[#DCDDD5]" />

        <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A66A43]">06 / Outcomes</p>
            <h2 className="mt-4 text-3xl font-semibold">How progress could be assessed.</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {["Service turnaround time", "Process compliance", "Issue resolution rate", "Beneficiary feedback"].map((metric) => (
              <div key={metric} className="flex gap-3 border border-[#DCDDD5] bg-[#FBFBF8] p-5">
                <CheckCircle2 className="shrink-0 text-[#A66A43]" size={19} />
                <span className="text-sm">{metric}</span>
              </div>
            ))}
          </div>
        </div>

        <p className="mt-10 text-xs leading-6 text-[#85897F]">
          Outcome indicators are proposed measurement dimensions. No numerical
          impact or achieved result is being represented.
        </p>
      </section>

      <section className="bg-[#293B32] px-6 py-16 text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6">
          <div><p className="text-xs uppercase tracking-widest text-[#D5A17B]">Explore more</p><h2 className="mt-3 text-3xl font-semibold">Explore our engagement frameworks.</h2></div>
          <Link href="/work" className="inline-flex items-center gap-2 border border-white/40 px-6 py-4 text-sm">All Case Studies <ArrowUpRight size={17} /></Link>
        </div>
      </section>
      <footer className="px-6 py-8 text-sm text-[#777B72]"><div className="mx-auto max-w-7xl"><Link href="/work"><ArrowLeft className="mr-2 inline" size={15}/> Back to Work</Link></div></footer>
    </main>
  );
}
