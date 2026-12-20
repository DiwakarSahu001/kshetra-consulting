
import type { Metadata } from "next";
import MobileNavigation from "@/app/components/MobileNavigation";
import Link from "next/link";
import { ArrowUpRight, BookOpen, FileText } from "lucide-react";

export const metadata: Metadata = {
  title: "Insights and Sample Publications",
  description:
    "Explore sample publications and perspectives on public policy, governance, delivery systems, research and learning.",
  alternates: { canonical: "/insights" },
  openGraph: {
    type: "website",
    siteName: "Kshetra Consulting",
    title: "Insights and Sample Publications | Kshetra Consulting",
    description:
      "Explore sample publications and perspectives on public policy, governance, delivery systems, research and learning.",
    url: "/insights",
  },
};

const insights = [
  {
    category: "PUBLIC POLICY",
    type: "POLICY NOTE",
    title: "Rethinking district-level governance through delivery systems",
    description:
      "A conceptual framework for understanding coordination, institutional capacity and public service delivery.",
    date: "Knowledge Series · 01",
  },
  {
    category: "ENTERPRISE",
    type: "STRATEGY BRIEF",
    title: "Moving MSMEs from operational complexity to value creation",
    description:
      "Exploring cost visibility, procurement efficiency and structured enterprise improvement.",
    date: "Knowledge Series · 02",
  },
  {
    category: "SYSTEMS CHANGE",
    type: "RESEARCH NOTE",
    title: "Designing stronger implementation and monitoring frameworks",
    description:
      "How institutional roles, programme milestones and outcome indicators can support execution.",
    date: "Knowledge Series · 03",
  },
  {
    category: "SUSTAINABILITY",
    type: "DISCUSSION PAPER",
    title: "Connecting ESG priorities with institutional decision-making",
    description:
      "A perspective on integrating sustainability considerations into organisational processes.",
    date: "Knowledge Series · 04",
  },
];

export default function InsightsPage() {
  return (
    <main className="min-h-screen bg-[#F7F7F4] text-[#20251F]">
      <header className="border-b border-[#DCDDD5]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link href="/" className="text-xl font-bold">KSHETRA<span className="text-[#A66A43]">.</span><span className="ml-1 text-sm font-medium text-[#777B72]">CONSULTING</span></Link>
          <nav className="hidden gap-7 text-sm md:flex">
            <Link href="/practices">Practices</Link>
            <Link href="/verticals">Sectors</Link>
            <Link href="/work">Our Work</Link>
            <Link href="/about">About</Link>
            <Link href="/insights" className="text-[#A66A43]">Insights</Link>
          </nav>
          <MobileNavigation />
          <Link href="/contact" className="hidden border border-[#293B32] px-5 py-3 text-sm sm:block">Start a Conversation ↗</Link>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-6 pb-20 pt-24">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#A66A43]">Knowledge & Perspectives</p>
        <h1 className="mt-7 max-w-4xl text-5xl font-semibold leading-tight md:text-7xl">
          Ideas that inform.
          <span className="text-[#A66A43]"> Evidence that guides.</span>
        </h1>
        <p className="mt-8 max-w-2xl text-lg leading-8 text-[#646A61]">
          A structured knowledge space for policy perspectives, institutional
          frameworks, research notes and practical insights.
        </p>
      </section>

      <section className="border-y border-[#DCDDD5] bg-[#EEEFE9] px-6 py-7">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-sm text-[#555B52]">
            Themes represented in these sample publications
          </div>
          <div className="flex flex-wrap gap-2 text-xs">
            {["Public policy", "Enterprise", "Systems change", "Sustainability"].map((tag) => (
              <span key={tag} className="border border-[#D0D2C9] px-4 py-2">{tag}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A66A43]">The Knowledge Repository</p>
            <h2 className="mt-4 text-3xl font-semibold md:text-4xl">Explore our perspectives.</h2>
          </div>
          <BookOpen size={30} className="hidden text-[#687467] md:block" />
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {insights.map((item, index) => (
            <article key={item.title} className="flex flex-col border border-[#DCDDD5] bg-[#FBFBF8] p-8">
              <div className="flex justify-between gap-3">
                <span className="text-xs font-semibold tracking-wider text-[#A66A43]">{item.category}</span>
                <FileText size={20} className="text-[#687467]" />
              </div>
              <p className="mt-8 text-xs text-[#85897F]">{item.type} · {item.date}</p>
              <h3 className="mt-4 text-2xl font-semibold leading-snug">{item.title}</h3>
              <p className="mt-4 flex-1 leading-7 text-[#6B7067]">{item.description}</p>
              <div className="mt-8 border-t border-[#E1E2DB] pt-5">
                <span className="text-sm text-[#85897F]">
                  {`Knowledge brief 0${index + 1}`}
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[#293B32] px-6 py-20 text-white">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs uppercase tracking-[0.2em] text-[#D5A17B]">Knowledge with purpose</p>
          <h2 className="mt-5 max-w-3xl text-3xl font-semibold md:text-5xl">Turning research and evidence into practical institutional insight.</h2>
          <Link href="/contact" className="mt-8 inline-flex items-center gap-3 border border-white/40 px-6 py-4 text-sm hover:bg-white hover:text-[#293B32]">
            Discuss a research collaboration <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>

      <footer className="border-t border-[#DCDDD5] px-6 py-8 text-sm text-[#777B72]">
        <div className="mx-auto flex max-w-7xl max-w-7xl justify-between">
          <p>© 2026 Kshetra Consulting. Concept website prototype.</p>
          <Link href="/">Back to Home ↑</Link>
        </div>
      </footer>
    </main>
  );
}
