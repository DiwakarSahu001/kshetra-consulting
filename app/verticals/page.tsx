
import type { Metadata } from "next";
import MobileNavigation from "@/app/components/MobileNavigation";
import Link from "next/link";
import {
  ArrowUpRight,
  Building2,
  HeartPulse,
  Landmark,
  Zap,
  Droplets,
  Truck,
  GraduationCap,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Sectors and Service Architecture",
  description:
    "Explore the sectors and service areas used to organise Kshetra Consulting's institutional work.",
  alternates: { canonical: "/verticals" },
  openGraph: {
    type: "website",
    siteName: "Kshetra Consulting",
    title: "Sectors and Service Architecture | Kshetra Consulting",
    description:
      "Explore the sectors and service areas used to organise Kshetra Consulting's institutional work.",
    url: "/verticals",
  },
};

const verticals = [
  {
    number: "01",
    title: "Public Policy & Governance",
    description:
      "Supporting public institutions in strengthening governance systems, improving policy execution and delivering measurable public outcomes.",
    areas: ["Policy design", "Institutional reform", "Public service delivery"],
    icon: Landmark,
  },
  {
    number: "02",
    title: "MSMEs & Enterprise",
    description:
      "Helping enterprises improve operational efficiency, strengthen business models and build sustainable growth strategies.",
    areas: ["Business transformation", "Market entry", "Enterprise strategy"],
    icon: Building2,
  },
  {
    number: "03",
    title: "Energy & Sustainability",
    description:
      "Supporting strategic planning and institutional coordination for a more efficient and sustainable energy ecosystem.",
    areas: ["Energy transition", "ESG frameworks", "Resource efficiency"],
    icon: Zap,
  },
  {
    number: "04",
    title: "Healthcare",
    description:
      "Strengthening healthcare delivery systems through operational diagnostics, institutional readiness and service redesign.",
    areas: ["PHC readiness", "Healthcare operations", "Service delivery"],
    icon: HeartPulse,
  },
  {
    number: "05",
    title: "Infrastructure & Connectivity",
    description:
      "Improving infrastructure planning, coordination and execution through structured institutional approaches.",
    areas: ["Infrastructure planning", "Rural connectivity", "Project execution"],
    icon: Truck,
  },
  {
    number: "06",
    title: "Water & Natural Resources",
    description:
      "Developing practical approaches to water governance, resource management and community-level institutional coordination.",
    areas: ["Water governance", "Resource management", "Community systems"],
    icon: Droplets,
  },
  {
    number: "07",
    title: "Education & Skills",
    description:
      "Enabling stronger education and skill-development ecosystems through programme design and delivery improvement.",
    areas: ["Skill development", "Programme design", "Institutional capacity"],
    icon: GraduationCap,
  },
];

export default function VerticalsPage() {
  return (
    <main className="min-h-screen bg-[#F7F7F4] text-[#20251F]">
      <header className="border-b border-[#DCDDD5] bg-[#F7F7F4]">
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
            <Link href="/verticals" className="text-[#A66A43]">
              Sectors
            </Link>
            <Link href="/#about" className="hover:text-[#A66A43]">
              About
            </Link>
            <Link href="/#contact" className="hover:text-[#A66A43]">
              Contact
            </Link>
          </nav>
          <MobileNavigation />

          <Link
            href="/#contact"
            className="hidden border border-[#293B32] px-5 py-3 text-sm font-medium text-[#293B32] transition hover:bg-[#293B32] hover:text-white sm:block"
          >
            Start a Conversation ↗
          </Link>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-6 pb-20 pt-24">
        <p className="mb-6 text-xs font-semibold uppercase tracking-[0.25em] text-[#A66A43]">
          Where We Work
        </p>

        <div className="grid gap-12 lg:grid-cols-[1.4fr_0.6fr]">
          <div>
            <h1 className="max-w-4xl text-5xl font-semibold leading-[1.12] tracking-tight md:text-7xl">
              Sector knowledge.
              <br />
              <span className="text-[#A66A43]">Institutional impact.</span>
            </h1>

            <p className="mt-8 max-w-2xl text-lg leading-8 text-[#646A61]">
              We work across interconnected sectors where institutional
              capability, operational effectiveness and public value
              determine long-term outcomes.
            </p>
          </div>

          <div className="flex flex-col justify-end border-l border-[#D5D7CE] pl-7">
            <span className="text-sm text-[#85897F]">Our perspective</span>
            <p className="mt-3 text-xl leading-8 text-[#39463B]">
              Sector-specific understanding, supported by cross-sector
              thinking and practical execution frameworks.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-[#DCDDD5] bg-[#EEEFE9]">
        <div className="mx-auto max-w-7xl px-6 py-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm font-medium text-[#555B52]">
              SECTOR FOCUS AREAS
            </p>
            <p className="text-sm text-[#85897F]">
              Seven interconnected areas of engagement
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="mb-12 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A66A43]">
            Our Sector Landscape
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-4xl">
            Understanding the systems behind the sectors.
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {verticals.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.number}
                className="group border border-[#DCDDD5] bg-[#FBFBF8] p-7 transition duration-300 hover:-translate-y-1 hover:border-[#A66A43] md:p-9"
              >
                <div className="flex items-start justify-between">
                  <span className="text-sm text-[#A66A43]">
                    {item.number}
                  </span>
                  <Icon
                    size={25}
                    strokeWidth={1.5}
                    className="text-[#687467]"
                  />
                </div>

                <h3 className="mt-9 text-2xl font-semibold tracking-tight">
                  {item.title}
                </h3>

                <p className="mt-4 leading-7 text-[#6B7067]">
                  {item.description}
                </p>

                <div className="mt-7 border-t border-[#E1E2DB] pt-5">
                  <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#85897F]">
                    Focus Areas
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {item.areas.map((area) => (
                      <span
                        key={area}
                        className="border border-[#DCDDD5] px-3 py-2 text-xs text-[#555B52]"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-7 flex items-center gap-2 text-sm font-medium text-[#A66A43]">
                  Explore our approach
                  <ArrowUpRight
                    size={16}
                    className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="bg-[#293B32] px-6 py-20 text-white">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D5A17B]">
              Cross-sector collaboration
            </p>
            <h2 className="mt-4 max-w-2xl text-3xl font-semibold leading-tight md:text-4xl">
              Complex challenges rarely exist within one sector.
            </h2>
            <p className="mt-4 max-w-xl leading-7 text-[#D2D8D0]">
              Explore how our integrated practices connect institutional
              strategy with practical execution.
            </p>
          </div>

          <Link
            href="/practices"
            className="inline-flex w-fit items-center gap-3 border border-white/40 px-6 py-4 text-sm transition hover:bg-white hover:text-[#293B32]"
          >
            Explore Practices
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
