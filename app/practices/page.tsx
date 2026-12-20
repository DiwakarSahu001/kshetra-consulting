
import type { Metadata } from "next";
import MobileNavigation from "@/app/components/MobileNavigation";
import Link from "next/link";
import {
  ArrowUpRight,
  Building2,
  ChartNoAxesCombined,
  Network,
  CheckCircle2,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Consulting Practices",
  description:
    "Explore three connected consulting practices spanning institutional strategy, systems and delivery, and research and learning.",
  alternates: { canonical: "/practices" },
  openGraph: {
    type: "website",
    siteName: "Kshetra Consulting",
    title: "Consulting Practices | Kshetra Consulting",
    description:
      "Explore three connected consulting practices spanning institutional strategy, systems and delivery, and research and learning.",
    url: "/practices",
  },
};

const practices = [
  {
    number: "01",
    title: "Business Consulting",
    subtitle: "Strategy. Growth. Institutional Readiness.",
    description:
      "We help organisations navigate complex business environments through structured strategy, institutional restructuring and investment-focused advisory.",
    services: [
      "Market Entry Strategy",
      "Institutional Restructuring",
      "M&A and Corporate Governance Readiness",
      "Investment Promotion",
    ],
    icon: Building2,
  },
  {
    number: "02",
    title: "Value Services",
    subtitle: "Efficiency. Value Creation. Accountability.",
    description:
      "We identify opportunities to improve organisational efficiency, optimise resources and create measurable value across operations and stakeholder ecosystems.",
    services: [
      "Cost-to-Value Diagnostics",
      "Procurement and Supply Chain Efficiency",
      "ESG and Impact Measurement",
      "Stakeholder Value Mapping",
    ],
    icon: ChartNoAxesCombined,
  },
  {
    number: "03",
    title: "Operational Strategy",
    subtitle: "Systems. Delivery. Transformation.",
    description:
      "We translate strategic priorities into practical delivery systems through workflow redesign, governance frameworks and programme monitoring.",
    services: [
      "Service Delivery Redesign",
      "SOP and Workflow Architecture",
      "Digital and Civic-Tech Solutions",
      "Monitoring and Evaluation",
    ],
    icon: Network,
  },
];

export default function PracticesPage() {
  return (
    <main className="min-h-screen bg-[#f8f8f5] text-[#17251f]">
      <header className="border-b border-[#deded6]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-7">
          <Link href="/" className="text-2xl font-bold tracking-tight">
            KSHETRA<span className="text-[#a47b43]">.</span>
            <span className="block text-[9px] font-normal tracking-[4px]">
              CONSULTING
            </span>
          </Link>

          <nav className="hidden items-center gap-9 text-sm md:flex">
            <Link href="/#practices">Practices</Link>
            <Link href="/#sectors">Sectors</Link>
            <Link href="/#about">About</Link>
            <Link href="/#contact">Contact</Link>
          </nav>
          <MobileNavigation />

          <Link
            href="/#contact"
            className="bg-[#203b30] px-5 py-3 text-sm font-semibold text-white"
          >
            Start a Conversation ↗
          </Link>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-6 pb-20 pt-24">
        <p className="mb-6 text-xs font-bold uppercase tracking-[4px] text-[#a47b43]">
          Our Advisory Practices
        </p>

        <h1 className="max-w-4xl text-5xl font-semibold leading-tight tracking-tight md:text-7xl">
          Three pillars.
          <br />
          <span className="font-serif italic text-[#a47b43]">
            One integrated vision.
          </span>
        </h1>

        <div className="mt-10 flex flex-col justify-between gap-8 border-b border-[#d9d9d0] pb-12 md:flex-row">
          <p className="max-w-2xl text-lg leading-8 text-[#657069]">
            We combine strategic thinking, value creation and operational
            execution to address complex institutional and business challenges.
          </p>
          <p className="text-xs font-semibold uppercase tracking-[2px] text-[#657069]">
            Strategy · Governance · Transformation
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-24">
        <div className="grid gap-6 md:grid-cols-3">
          {practices.map((practice) => {
            const Icon = practice.icon;

            return (
              <article
                key={practice.number}
                className="flex flex-col border border-[#deded6] bg-white p-8 transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-[#a47b43]">
                    {practice.number}
                  </span>
                  <Icon size={30} strokeWidth={1.3} />
                </div>

                <h2 className="mt-12 text-2xl font-semibold">
                  {practice.title}
                </h2>

                <p className="mt-3 text-xs font-bold uppercase tracking-wider text-[#a47b43]">
                  {practice.subtitle}
                </p>

                <p className="mt-6 min-h-32 leading-7 text-[#657069]">
                  {practice.description}
                </p>

                <div className="my-7 border-t border-[#deded6]" />

                <h3 className="mb-5 text-xs font-bold uppercase tracking-widest">
                  Key Services
                </h3>

                <ul className="space-y-4">
                  {practice.services.map((service) => (
                    <li
                      key={service}
                      className="flex items-start gap-3 text-sm text-[#4e5c54]"
                    >
                      <CheckCircle2
                        size={16}
                        className="mt-0.5 shrink-0 text-[#a47b43]"
                      />
                      {service}
                    </li>
                  ))}
                </ul>

                <Link
                  href="/#contact"
                  className="mt-10 flex items-center justify-between border-t border-[#deded6] pt-5 text-sm font-semibold"
                >
                  Discuss an engagement
                  <ArrowUpRight size={18} />
                </Link>
              </article>
            );
          })}
        </div>
      </section>

      <section className="bg-[#203b30] px-6 py-20 text-white">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[3px] text-[#c9a875]">
              Work With Us
            </p>
            <h2 className="mt-5 max-w-2xl font-serif text-4xl leading-tight md:text-5xl">
              Turning institutional challenges into meaningful progress.
            </h2>
          </div>

          <Link
            href="/#contact"
            className="flex w-fit items-center gap-4 border border-white/40 px-7 py-4 text-sm font-semibold transition hover:bg-white hover:text-[#203b30]"
          >
            Start a Conversation
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>

      <footer className="bg-[#17251f] px-6 py-8 text-center text-xs text-white/60">
        © 2026 Kshetra Consulting. Strategy · Governance · Transformation.
      </footer>
    </main>
  );
}
