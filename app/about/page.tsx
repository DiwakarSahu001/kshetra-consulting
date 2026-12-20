
import type { Metadata } from "next";
import MobileNavigation from "@/app/components/MobileNavigation";
import Link from "next/link";
import { ArrowUpRight, Compass, Target, Users, Network } from "lucide-react";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Kshetra Consulting's purpose, principles and approach to connecting strategic thinking with institutional action.",
  alternates: { canonical: "/about" },
  openGraph: {
    type: "website",
    siteName: "Kshetra Consulting",
    title: "About | Kshetra Consulting",
    description:
      "Learn about Kshetra Consulting's purpose, principles and approach to connecting strategic thinking with institutional action.",
    url: "/about",
  },
};

const principles = [
  {
    icon: Target,
    title: "Evidence before assumptions",
    description:
      "We believe sound decisions begin with understanding the context, examining available evidence and identifying the real institutional challenge.",
  },
  {
    icon: Network,
    title: "Systems over silos",
    description:
      "Complex challenges require coordination across institutions, sectors, stakeholders and implementation systems.",
  },
  {
    icon: Users,
    title: "People-centred execution",
    description:
      "Institutional transformation must account for the people, processes and communities that shape real-world outcomes.",
  },
  {
    icon: Compass,
    title: "Strategy with direction",
    description:
      "We connect strategic thinking with practical roadmaps, clear responsibilities and measurable progress indicators.",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#F7F7F4] text-[#20251F]">
      <header className="border-b border-[#DCDDD5]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link href="/" className="text-xl font-bold tracking-tight">
            KSHETRA<span className="text-[#A66A43]">.</span>
            <span className="ml-1 text-sm font-medium text-[#777B72]">CONSULTING</span>
          </Link>
          <nav className="hidden gap-7 text-sm text-[#555B52] md:flex">
            <Link href="/practices">Practices</Link>
            <Link href="/verticals">Sectors</Link>
            <Link href="/work">Our Work</Link>
            <Link href="/about" className="text-[#A66A43]">About</Link>
            <Link href="/contact">Contact</Link>
          </nav>
          <MobileNavigation />
          <Link href="/contact" className="hidden border border-[#293B32] px-5 py-3 text-sm sm:block">
            Start a Conversation ↗
          </Link>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-6 pb-24 pt-24">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#A66A43]">
          About Kshetra
        </p>
        <h1 className="mt-7 max-w-5xl text-5xl font-semibold leading-[1.12] tracking-tight md:text-7xl">
          Connecting strategic thinking with
          <span className="text-[#A66A43]"> institutional action.</span>
        </h1>
        <p className="mt-9 max-w-3xl text-lg leading-8 text-[#646A61]">
          Kshetra Consulting is positioned as an advisory platform focused on
          business consulting, value services and operational strategy.
          Its approach centres on institutional understanding, structured
          problem-solving and practical execution.
        </p>
      </section>

      <section className="bg-[#293B32] px-6 py-20 text-white">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D5A17B]">
              Our Perspective
            </p>
            <h2 className="mt-5 text-3xl font-semibold leading-tight md:text-5xl">
              Better systems create better outcomes.
            </h2>
          </div>
          <div className="space-y-5 leading-8 text-[#D2D8D0]">
            <p>
              Institutional challenges are rarely isolated. They emerge from
              the interaction of policy, organisational capabilities,
              operational processes and stakeholder relationships.
            </p>
            <p>
              Our conceptual approach brings these dimensions together to
              develop coherent strategies and actionable implementation
              pathways.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A66A43]">
          How We Think
        </p>
        <h2 className="mt-4 text-3xl font-semibold md:text-4xl">
          Principles that shape our approach.
        </h2>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {principles.map((item, index) => {
            const Icon = item.icon;
            return (
              <article key={item.title} className="border border-[#DCDDD5] bg-[#FBFBF8] p-8">
                <div className="flex justify-between">
                  <span className="text-sm text-[#A66A43]">0{index + 1}</span>
                  <Icon size={25} className="text-[#687467]" />
                </div>
                <h3 className="mt-8 text-2xl font-semibold">{item.title}</h3>
                <p className="mt-4 leading-7 text-[#6B7067]">{item.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="border-y border-[#DCDDD5] bg-[#EEEFE9] px-6 py-20">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A66A43]">
              Our Ecosystem
            </p>
            <h2 className="mt-4 text-3xl font-semibold md:text-4xl">
              Distinct capabilities. Connected perspectives.
            </h2>
          </div>
          <div className="space-y-5">
            <div className="border-b border-[#D0D2C9] pb-5">
              <h3 className="font-semibold">Kshetra Consulting</h3>
              <p className="mt-2 text-sm leading-6 text-[#646A61]">
                Primary advisory and consulting engagement platform.
              </p>
            </div>
            <div className="border-b border-[#D0D2C9] pb-5">
              <h3 className="font-semibold">Kshetra Research Initiative</h3>
              <p className="mt-2 text-sm leading-6 text-[#646A61]">
                Research-oriented knowledge and evidence ecosystem.
              </p>
            </div>
            <div>
              <h3 className="font-semibold">Kshetra Gurukul</h3>
              <p className="mt-2 text-sm leading-6 text-[#646A61]">
                A distinct learning and capability-development initiative.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="bg-[#293B32] p-9 text-white md:p-14">
          <p className="text-xs uppercase tracking-[0.2em] text-[#D5A17B]">Let&apos;s Connect</p>
          <h2 className="mt-5 max-w-2xl text-3xl font-semibold md:text-5xl">
            Have a complex challenge to work through?
          </h2>
          <Link href="/contact" className="mt-8 inline-flex items-center gap-3 border border-white/40 px-6 py-4 text-sm hover:bg-white hover:text-[#293B32]">
            Start a Conversation <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>

      <footer className="border-t border-[#DCDDD5] px-6 py-8 text-sm text-[#777B72]">
        <div className="mx-auto flex max-w-7xl justify-between">
          <p>© 2026 Kshetra Consulting. Concept website prototype.</p>
          <Link href="/">Back to Home ↑</Link>
        </div>
      </footer>
    </main>
  );
}
