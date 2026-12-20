
import type { Metadata } from "next";
import MobileNavigation from "@/app/components/MobileNavigation";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Building2,
  Database,
  Globe2,
  Landmark,
  Network,
  ShieldCheck,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Strategy, Systems and Delivery | Kshetra Consulting",
  description:
    "Explore Kshetra Consulting's approach to institutional strategy, consulting practices, systems delivery, research and learning.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Kshetra Consulting",
    title: "Strategy, Systems and Delivery | Kshetra Consulting",
    description:
      "Explore Kshetra Consulting's approach to institutional strategy, consulting practices, systems delivery, research and learning.",
    url: `${process.env.SITE_URL?.replace(/\/+$/, "") || "http://localhost:3000"}/`,
  },
};

const practices = [
  {
    number: "01",
    title: "Business Consulting",
    description:
      "Market entry, institutional restructuring, corporate governance and investment promotion.",
    icon: Building2,
  },
  {
    number: "02",
    title: "Value Services",
    description:
      "Cost-to-value diagnostics, procurement efficiency, ESG and stakeholder value mapping.",
    icon: BarChart3,
  },
  {
    number: "03",
    title: "Operational Strategy",
    description:
      "Service delivery redesign, workflow architecture and programme monitoring.",
    icon: Network,
  },
];

const sectors = [
  "Public Policy",
  "MSMEs",
  "Energy",
  "Healthcare",
  "Infrastructure",
];

const approach = [
  {
    icon: Database,
    title: "Evidence & Diagnostics",
    description: "Understand the problem through structured evidence.",
  },
  {
    icon: Globe2,
    title: "Strategy & Architecture",
    description: "Design solutions around institutional realities.",
  },
  {
    icon: ShieldCheck,
    title: "Execution & Governance",
    description: "Translate recommendations into accountable action.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f8f8f5] text-[#17251f]">
      {/* HEADER */}
      <header className="border-b border-[#dedfd8] bg-[#f8f8f5]">
        <div className="mx-auto flex max-w-[1240px] items-center justify-between px-6 py-5">
          <Link href="/" className="text-2xl font-bold tracking-tight">
            KSHETRA<span className="text-[#a47b43]">.</span>
            <span className="ml-2 block text-[9px] font-medium tracking-[0.3em] text-[#777d74]">
              CONSULTING
            </span>
          </Link>

          <nav className="hidden items-center gap-8 text-sm font-medium lg:flex">
            <a href="/practices" className="hover:text-[#a47b43]">
              Practices
            </a>
            <a href="#sectors" className="hover:text-[#a47b43]">
              Sectors
            </a>
            <a href="#approach" className="hover:text-[#a47b43]">
              Our Approach
            </a>
            <a href="#insights" className="hover:text-[#a47b43]">
              Insights
            </a>
            <a href="#about" className="hover:text-[#a47b43]">
              About
            </a>
          </nav>

          <a
            href="#contact"
            className="hidden bg-[#203b30] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#a47b43] sm:block"
          >
            Start a Conversation{" "}
            <ArrowUpRight className="ml-2 inline" size={15} />
          </a>

          <MobileNavigation breakpoint="lg" />
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="mx-auto grid max-w-[1240px] gap-12 px-6 py-20 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:py-28">
        <div>
          <div className="mb-7 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#a47b43]">
            <span className="h-px w-9 bg-[#a47b43]" />
            Strategy · Governance · Transformation
          </div>

          <h1 className="max-w-3xl text-5xl font-semibold leading-[1.12] tracking-[-0.045em] md:text-7xl">
            Turning complex challenges into{" "}
            <span className="font-serif italic text-[#a47b43]">
              institutional impact.
            </span>
          </h1>

          <p className="mt-8 max-w-xl text-base leading-8 text-[#626b64]">
            Evidence-backed consulting that connects business strategy,
            institutional governance and ground-level execution to create
            measurable value.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="/practices"
              className="bg-[#203b30] px-7 py-4 text-sm font-semibold text-white hover:bg-[#a47b43]"
            >
              Explore Our Practices{" "}
              <ArrowRight className="ml-2 inline" size={16} />
            </a>

            <a
              href="#about"
              className="border border-[#c9cec5] px-7 py-4 text-sm font-semibold hover:border-[#203b30]"
            >
              Discover Kshetra
            </a>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -right-3 -top-3 h-full w-full border border-[#c4aa80]" />

          <div className="relative flex min-h-[390px] flex-col justify-between bg-[#203b30] p-9 text-white md:p-12">
            <div className="flex items-center justify-between">
              <Landmark size={35} strokeWidth={1.2} />
              <span className="text-xs tracking-[0.2em] text-[#c4aa80]">
                OUR MANDATE
              </span>
            </div>

            <div>
              <p className="font-serif text-3xl leading-snug md:text-4xl">
                Strategy must translate into systems that work on the ground.
              </p>

              <div className="mt-8 h-px bg-white/20" />

              <div className="mt-5 flex items-center justify-between text-xs tracking-wider text-[#d0d7d0]">
                <span>POLICY</span>
                <span>INSTITUTIONS</span>
                <span>EXECUTION</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* KPI STRIP */}
      <section className="border-y border-[#dedfd8] bg-white">
        <div className="mx-auto grid max-w-[1240px] grid-cols-2 gap-8 px-6 py-9 md:grid-cols-4">
          {[
            ["03", "Core practice pillars"],
            ["05", "Sector focus areas"],
            ["01", "Integrated approach"],
            ["360°", "Institutional perspective"],
          ].map(([number, label]) => (
            <div key={label}>
              <p className="font-serif text-4xl text-[#a47b43]">{number}</p>
              <p className="mt-2 text-xs font-medium uppercase tracking-wider text-[#69736b]">
                {label}
              </p>
            </div>
          ))}
        </div>

        <p className="mx-auto max-w-[1240px] px-6 pb-4 text-[10px] text-[#858b84]">
          Website architecture indicators, not verified organisational
          performance metrics.
        </p>
      </section>

      {/* PRACTICES */}
      <section
        id="practices"
        className="mx-auto max-w-[1240px] px-6 py-24"
      >
        <div className="mb-14 grid gap-6 md:grid-cols-2 md:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#a47b43]">
              What we do
            </p>

            <h2 className="mt-4 font-serif text-4xl leading-tight md:text-5xl">
              Three pillars. <br />
              One integrated vision.
            </h2>
          </div>

          <p className="max-w-lg text-sm leading-7 text-[#68716a]">
            Our advisory practices combine strategic thinking, value creation
            and operational execution to address institutional challenges.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {practices.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.number}
                className="group border border-[#dedfd8] bg-white p-8 transition hover:-translate-y-1 hover:border-[#a47b43]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-serif text-3xl text-[#b8a17d]">
                    {item.number}
                  </span>

                  <Icon
                    size={27}
                    strokeWidth={1.4}
                    className="text-[#a47b43]"
                  />
                </div>

                <h3 className="mt-12 text-xl font-semibold">{item.title}</h3>

                <p className="mt-4 min-h-20 text-sm leading-7 text-[#68716a]">
                  {item.description}
                </p>

                <a
                  href="/practices"
                  className="mt-8 inline-flex items-center gap-2 text-sm font-semibold"
                >
                  Explore practice <ArrowUpRight size={16} />
                </a>
              </article>
            );
          })}
        </div>
      </section>

      {/* SECTORS */}
      <section id="sectors" className="bg-[#203b30] py-20 text-white">
        <div className="mx-auto max-w-[1240px] px-6">
          <div className="grid gap-10 md:grid-cols-2">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#c4aa80]">
                Where we work
              </p>

              <h2 className="mt-5 font-serif text-4xl leading-tight md:text-5xl">
                Connecting policy with practical progress.
              </h2>
            </div>

            <div className="flex flex-wrap content-center gap-3">
              {sectors.map((sector) => (
                <span
                  key={sector}
                  className="border border-white/25 px-5 py-4 text-sm hover:border-[#c4aa80]"
                >
                  {sector}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* APPROACH */}
      <section
        id="approach"
        className="mx-auto max-w-[1240px] px-6 py-24"
      >
        <div className="grid gap-12 md:grid-cols-2 md:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#a47b43]">
              How we think
            </p>

            <h2 className="mt-5 font-serif text-4xl leading-tight md:text-5xl">
              From evidence to execution.
            </h2>

            <p className="mt-6 text-sm leading-8 text-[#68716a]">
              We approach complex institutional problems through structured
              diagnostics, actionable strategy and delivery-oriented systems.
            </p>
          </div>

          <div className="space-y-5">
            {approach.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="flex gap-5 border-b border-[#dedfd8] pb-5"
                >
                  <Icon
                    className="shrink-0 text-[#a47b43]"
                    size={26}
                  />

                  <div>
                    <h3 className="font-semibold">{item.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-[#68716a]">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* INSIGHTS */}
      <section
        id="insights"
        className="border-y border-[#dedfd8] bg-white py-16"
      >
        <div className="mx-auto flex max-w-[1240px] flex-col justify-between gap-6 px-6 md:flex-row md:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#a47b43]">
              Knowledge & Insights
            </p>

            <h2 className="mt-3 font-serif text-3xl">
              Research that informs decisions.
            </h2>
          </div>

          <a href="#contact" className="text-sm font-semibold">
            Explore our thinking{" "}
            <ArrowUpRight className="ml-1 inline" size={17} />
          </a>
        </div>
      </section>

      {/* ABOUT */}
      <section
        id="about"
        className="mx-auto max-w-[1240px] px-6 py-20"
      >
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#a47b43]">
          About Kshetra
        </p>

        <h2 className="mt-5 max-w-3xl font-serif text-4xl leading-tight">
          Building stronger institutions through strategy, governance and
          execution.
        </h2>
      </section>

      {/* CONTACT FOOTER */}
      <footer id="contact" className="bg-[#172a22] py-16 text-white">
        <div className="mx-auto max-w-[1240px] px-6">
          <div className="grid gap-10 md:grid-cols-2">
            <div>
              <h2 className="text-3xl font-bold">KSHETRA.</h2>

              <p className="mt-4 max-w-md text-sm leading-7 text-white/60">
                Institutional thinking. Evidence-backed strategy. Ground-level
                execution.
              </p>
            </div>

            <div className="md:text-right">
              <p className="font-serif text-3xl">
                Let&apos;s build meaningful impact.
              </p>

              <p className="mt-4 text-sm text-white/60">
                For institutional and advisory enquiries.
              </p>

              <a
                href="mailto:hr@kshetra.org"
                className="mt-5 inline-block text-[#c4aa80]"
              >
                Contact Kshetra{" "}
                <ArrowUpRight className="ml-1 inline" size={16} />
              </a>
            </div>
          </div>

          <div className="mt-14 border-t border-white/15 pt-6 text-xs text-white/50">
            © 2026 Kshetra Consulting. Website prototype.
          </div>
        </div>
      </footer>
    </main>
  );
}
