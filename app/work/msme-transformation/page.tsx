
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";

const workstreams = [
  ["01", "Cost-to-value diagnostic", "Review cost structures, operating activities and value drivers."],
  ["02", "Procurement assessment", "Examine supplier processes, purchasing patterns and procurement controls."],
  ["03", "Workflow improvement", "Identify process duplication, delays and opportunities for standardisation."],
  ["04", "Performance measurement", "Define operational indicators and a prioritised improvement roadmap."],
];

export default function MSMECaseStudy() {
  return (
    <main className="min-h-screen bg-[#F7F7F4] text-[#20251F]">
      <header className="border-b border-[#DCDDD5] px-6 py-5">
        <div className="mx-auto flex max-w-7xl justify-between">
          <Link href="/" className="text-xl font-bold">KSHETRA<span className="text-[#A66A43]">.</span> CONSULTING</Link>
          <Link href="/work" className="text-sm text-[#A66A43]">← All Work</Link>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A66A43]">Illustrative Case Study · Enterprise Transformation</p>
        <h1 className="mt-7 max-w-4xl text-5xl font-semibold leading-tight md:text-7xl">
          Improving operational
          <span className="text-[#A66A43]"> efficiency for MSMEs.</span>
        </h1>
        <p className="mt-8 max-w-3xl text-lg leading-8 text-[#646A61]">
          An illustrative diagnostic and transformation framework for
          strengthening cost visibility, procurement processes and
          enterprise operations.
        </p>
        <div className="mt-10 border-l-2 border-[#A66A43] bg-[#EEEFE9] p-5 text-sm leading-6 text-[#555B52]">
          Conceptual example for design demonstration only. It does not
          represent a verified Kshetra client engagement or achieved result.
        </div>
      </section>

      <section className="border-y border-[#DCDDD5] bg-[#EEEFE9] px-6 py-12">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-3">
          <div><p className="text-xs text-[#85897F]">TARGET CONTEXT</p><h2 className="mt-2 text-xl font-semibold">Growing MSMEs</h2></div>
          <div><p className="text-xs text-[#85897F]">CORE CHALLENGE</p><h2 className="mt-2 text-xl font-semibold">Operational complexity</h2></div>
          <div><p className="text-xs text-[#85897F]">METHOD</p><h2 className="mt-2 text-xl font-semibold">Cost and process diagnostics</h2></div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A66A43]">01 / Context & Bottleneck</p>
            <h2 className="mt-4 text-3xl font-semibold">Making operational complexity visible.</h2>
          </div>
          <div className="space-y-5 leading-8 text-[#646A61]">
            <p>As enterprises grow, procurement, inventory, workforce and finance processes can become difficult to coordinate. Limited visibility across functions can make it harder to identify inefficiencies and prioritise improvements.</p>
            <p>A structured diagnostic begins by understanding the operating model, reviewing available information and mapping how work moves across the organisation.</p>
          </div>
        </div>

        <div className="my-16 border-t border-[#DCDDD5]" />

        <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A66A43]">02 / Intervention Architecture</p>
            <h2 className="mt-4 text-3xl font-semibold">Four connected workstreams.</h2>
          </div>
          <div className="space-y-6">
            {workstreams.map(([number, title, description]) => (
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
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A66A43]">03 / Outcome Measurement</p>
            <h2 className="mt-4 text-3xl font-semibold">Indicators to monitor improvement.</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {["Procurement cycle time", "Operating cost visibility", "Inventory process accuracy", "Workflow turnaround time"].map((item) => (
              <div key={item} className="flex gap-3 border border-[#DCDDD5] bg-[#FBFBF8] p-5">
                <CheckCircle2 size={19} className="shrink-0 text-[#A66A43]" />
                <span className="text-sm">{item}</span>
              </div>
            ))}
          </div>
        </div>

        <p className="mt-10 text-xs leading-6 text-[#85897F]">
          These are proposed performance indicators, not measured outcomes.
          Baselines and targets would need to be established using actual
          enterprise data.
        </p>
      </section>

      <section className="bg-[#293B32] px-6 py-16 text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6">
          <div><p className="text-xs uppercase tracking-widest text-[#D5A17B]">Continue exploring</p><h2 className="mt-3 text-3xl font-semibold">Discover our consulting practices.</h2></div>
          <Link href="/practices" className="inline-flex items-center gap-2 border border-white/40 px-6 py-4 text-sm">Explore Practices <ArrowUpRight size={17}/></Link>
        </div>
      </section>
      <footer className="px-6 py-8 text-sm text-[#777B72]"><div className="mx-auto max-w-7xl"><Link href="/work"><ArrowLeft className="mr-2 inline" size={15}/> Back to Work</Link></div></footer>
    </main>
  );
}
