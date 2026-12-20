import type { Metadata } from "next";
import MobileNavigation from "@/app/components/MobileNavigation";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Ecosystem and Partner Hub",
  description:
    "Explore an ecosystem model with distinct partner entry points and pathways for advisory and implementation work.",
  alternates: { canonical: "/ecosystem" },
  openGraph: {
    type: "website",
    siteName: "Kshetra Consulting",
    title: "Ecosystem and Partner Hub | Kshetra Consulting",
    description:
      "Explore an ecosystem model with distinct partner entry points and pathways for advisory and implementation work.",
    url: "/ecosystem",
  },
};

const initiatives = [
  {
    label: "ADVISORY & IMPLEMENTATION",
    title: "Kshetra Consulting",
    description: "A consulting interface focused on strategy, institutional capability and execution-oriented advisory.",
    href: "/practices",
    link: "Explore practices",
  },
  {
    label: "RESEARCH & KNOWLEDGE",
    title: "Kshetra Research Initiative",
    description: "A distinct knowledge-oriented space for research, evidence, publications and policy perspectives.",
    href: "/insights",
    link: "Explore insights",
  },
  {
    label: "LEARNING & DEVELOPMENT",
    title: "Kshetra Gurukul",
    description: "A separate learning and development identity for educational initiatives and capability building.",
    href: "/fellowship",
    link: "Explore learning",
  },
];

const engagementPaths = [
  ["01", "Government & public institutions", "Explore advisory and implementation support for public systems."],
  ["02", "Businesses & enterprises", "Explore strategy, operational improvement and institutional readiness."],
  ["03", "Research & knowledge partners", "Explore evidence, research and knowledge collaboration."],
  ["04", "Individuals & applicants", "Explore learning, fellowship and leadership pathways."],
];

export default function EcosystemPage() {
  return (
    <main className="min-h-screen bg-[#F7F7F4] text-[#20251F]">
      <header className="border-b border-[#DCDDD5]">
        <div className="mx-auto max-w-7xl px-6 py-5 flex items-center justify-between">
          <Link href="/" className="text-lg font-semibold tracking-tight">KSHETRA<span className="text-[#A66A43]">.</span></Link>
          <nav className="hidden md:flex gap-7 text-sm text-[#62675F]">
            <Link href="/practices">Practices</Link>
            <Link href="/verticals">Sectors</Link>
            <Link href="/work">Our Work</Link>
            <Link href="/about">About</Link>
          </nav>
          <MobileNavigation />
          <Link href="/contact" className="text-sm border border-[#263B32] px-4 py-2 rounded-full">Start a conversation ↗</Link>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-6 pt-20 pb-24">
        <p className="text-xs uppercase tracking-[0.22em] text-[#A66A43] font-semibold">Ecosystem & partnerships</p>
        <h1 className="text-5xl md:text-7xl tracking-tight leading-[1.05] mt-7 max-w-5xl font-semibold">
          Different capabilities. <span className="text-[#A66A43]">A connected purpose.</span>
        </h1>
        <p className="text-lg text-[#62675F] leading-8 mt-8 max-w-3xl">
          A clear ecosystem architecture that helps visitors understand the
          relationship between advisory, research and learning — while keeping
          each initiative&apos;s identity and role distinct.
        </p>
      </section>

      <section className="bg-[#263B32] text-[#F7F7F4] py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#D5A27E]">The ecosystem</p>
              <h2 className="text-3xl md:text-5xl mt-4">Three distinct entry points.</h2>
            </div>
            <p className="text-sm text-white/60 max-w-md leading-6">
              The following is an information architecture concept. It does not
              imply legal ownership, operational control or formal affiliation
              beyond the assignment brief.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-5 mt-12">
            {initiatives.map((item, index) => (
              <article key={item.title} className="border border-white/20 p-7 md:p-8 flex flex-col min-h-[310px]">
                <span className="text-xs tracking-widest text-[#D5A27E]">{item.label}</span>
                <h3 className="text-2xl mt-8 font-medium">{item.title}</h3>
                <p className="text-sm leading-7 text-white/65 mt-4">{item.description}</p>
                <div className="mt-auto pt-8">
                  <Link href={item.href} className="text-sm border-b border-[#D5A27E] pb-1">{item.link} ↗</Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.2em] text-[#A66A43]">Find your pathway</p>
          <h2 className="text-3xl md:text-5xl mt-4 tracking-tight">Start with what you need to achieve.</h2>
          <p className="text-[#62675F] leading-7 mt-5">
            Audience-based navigation reduces ambiguity and directs visitors
            toward the most relevant information.
          </p>
        </div>

        <div className="mt-12 border-t border-[#DCDDD5]">
          {engagementPaths.map(([number, title, description]) => (
            <div key={number} className="grid md:grid-cols-[90px_1fr_1fr] gap-4 md:gap-8 py-7 border-b border-[#DCDDD5]">
              <span className="text-sm text-[#A66A43]">{number}</span>
              <h3 className="text-xl font-medium">{title}</h3>
              <p className="text-sm text-[#62675F] leading-7">{description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#EEEFE9] border-y border-[#DCDDD5]">
        <div className="mx-auto max-w-7xl px-6 py-16 grid md:grid-cols-[1fr_auto] gap-8 items-center">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#A66A43]">Partnership enquiries</p>
            <h2 className="text-3xl md:text-4xl mt-3">Have a challenge worth solving together?</h2>
            <p className="text-[#62675F] mt-4 max-w-2xl leading-7">
              Share the nature of your organisation, the challenge and the kind
              of collaboration you are exploring.
            </p>
          </div>
          <Link href="/contact" className="bg-[#263B32] text-white px-6 py-3 rounded-full text-sm whitespace-nowrap">Start a conversation ↗</Link>
        </div>
      </section>

      <footer className="mx-auto max-w-7xl px-6 py-8 flex flex-col md:flex-row justify-between gap-4 text-sm text-[#777B72]">
        <span>© 2026 Kshetra Consulting — Design assignment concept</span>
        <div className="flex gap-5"><Link href="/about">About</Link><Link href="/insights">Insights</Link><Link href="/contact">Contact</Link></div>
      </footer>
    </main>
  );
}
