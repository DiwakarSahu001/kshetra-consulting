
import type { Metadata } from "next";
import MobileNavigation from "@/app/components/MobileNavigation";
import Link from "next/link";
import {
  Home,
  BriefcaseBusiness,
  Building2,
  BookOpen,
  Users,
  Network,
  Mail,
  ArrowRight,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Project Documentation",
  description:
    "Review the Kshetra Consulting website's page hierarchy, audience journeys, content organisation and documentation.",
  alternates: { canonical: "/documentation" },
  openGraph: {
    type: "website",
    siteName: "Kshetra Consulting",
    title: "Project Documentation | Kshetra Consulting",
    description:
      "Review the Kshetra Consulting website's page hierarchy, audience journeys, content organisation and documentation.",
    url: "/documentation",
  },
};

const pages = [
  {
    group: "01 / Primary entry",
    items: [
      { name: "Home", path: "/", purpose: "Understand Kshetra's value proposition and navigate the website." },
    ],
  },
  {
    group: "02 / Advisory services",
    items: [
      { name: "Practices", path: "/practices", purpose: "Explore the three consulting practice pillars." },
      { name: "Sectors", path: "/verticals", purpose: "Identify relevant sector expertise and focus areas." },
      { name: "Our Work", path: "/work", purpose: "Understand engagement approaches and case-study structures." },
      { name: "Case Studies", path: "/work/district-service-delivery", purpose: "Explore the context, intervention and outcome methodology." },
    ],
  },
  {
    group: "03 / Knowledge & organisation",
    items: [
      { name: "About", path: "/about", purpose: "Understand the organisation, approach and principles." },
      { name: "Insights", path: "/insights", purpose: "Discover research notes, publications and knowledge resources." },
      { name: "Fellowship", path: "/fellowship", purpose: "Explore the proposed learning and leadership pathway." },
      { name: "Ecosystem", path: "/ecosystem", purpose: "Navigate the distinct initiatives and ecosystem pathways." },
    ],
  },
  {
    group: "04 / Conversion & system",
    items: [
      { name: "Contact", path: "/contact", purpose: "Submit an advisory or institutional inquiry." },
      { name: "Design System", path: "/design-system", purpose: "Review reusable visual and interaction components." },
      { name: "Documentation", path: "/documentation", purpose: "Understand the information architecture and user journeys." },
    ],
  },
];

const audiences = [
  {
    audience: "Policymakers & Government",
    need: "Institutional strategy, governance and service delivery.",
    journey: "Home → Practices → Sectors → Our Work → Contact",
  },
  {
    audience: "Institutional Donors",
    need: "Evidence, programme outcomes and implementation capability.",
    journey: "Home → Our Work → Insights → About → Contact",
  },
  {
    audience: "Enterprise Boards",
    need: "Business transformation, value creation and operational efficiency.",
    journey: "Home → Practices → Business Consulting → Our Work → Contact",
  },
  {
    audience: "Fellowship Applicants",
    need: "Learning pathways, programme structure and engagement information.",
    journey: "Home → About → Fellowship → Contact",
  },
  {
    audience: "Research & Knowledge Users",
    need: "Research, policy insights and institutional knowledge.",
    journey: "Home → Insights → Ecosystem → Contact",
  },
];

export default function DocumentationPage() {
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
          Information Architecture / Documentation
        </p>
        <h1 className="mt-6 max-w-4xl text-5xl font-semibold leading-tight md:text-6xl">
          A clear structure for complex institutional needs.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-[#777B72]">
          The sitemap and cognitive hierarchy organise content around
          audience intent, information needs and clear pathways to engagement.
        </p>
      </section>

      <section className="border-y border-[#DCDDD5] bg-white">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#A66A43]">
            01 / Sitemap
          </p>
          <h2 className="mt-3 text-3xl font-semibold">Website page hierarchy.</h2>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {pages.map((group) => (
              <article key={group.group} className="border border-[#DCDDD5] p-6">
                <h3 className="mb-5 text-sm font-semibold text-[#A66A43]">
                  {group.group}
                </h3>
                <div className="space-y-5">
                  {group.items.map((item) => (
                    <div key={item.path} className="border-t border-[#E5E5DE] pt-4">
                      <div className="flex items-center justify-between gap-3">
                        <Link href={item.path} className="font-semibold hover:text-[#A66A43]">
                          {item.name}
                        </Link>
                        <ArrowRight size={16} className="text-[#A66A43]" />
                      </div>
                      <p className="mt-1 text-xs text-[#777B72]">{item.path}</p>
                      <p className="mt-2 text-sm leading-6 text-[#646A61]">
                        {item.purpose}
                      </p>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#A66A43]">
          02 / Cognitive hierarchy
        </p>
        <h2 className="mt-3 text-3xl font-semibold">Content organised by user intent.</h2>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-[#777B72]">
          Each audience enters through a relevant information pathway.
          Navigation progressively moves from understanding to evaluation
          and finally to engagement.
        </p>

        <div className="mt-10 overflow-x-auto border border-[#DCDDD5] bg-white">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="bg-[#263B32] text-white">
              <tr>
                <th className="p-4">Audience</th>
                <th className="p-4">Primary information need</th>
                <th className="p-4">Suggested journey</th>
              </tr>
            </thead>
            <tbody>
              {audiences.map((item) => (
                <tr key={item.audience} className="border-t border-[#DCDDD5]">
                  <td className="p-4 font-semibold">{item.audience}</td>
                  <td className="p-4 leading-6 text-[#646A61]">{item.need}</td>
                  <td className="p-4 leading-6 text-[#646A61]">{item.journey}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="border-y border-[#DCDDD5] bg-white">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#A66A43]">
            03 / Navigation logic
          </p>
          <h2 className="mt-3 text-3xl font-semibold">From discovery to engagement.</h2>

          <div className="mt-10 grid gap-4 md:grid-cols-4">
            {[
              ["01", "Discover", "Understand the organisation and its value proposition."],
              ["02", "Explore", "Review practices, sectors and knowledge resources."],
              ["03", "Evaluate", "Assess engagement models, methodology and evidence."],
              ["04", "Engage", "Submit an inquiry or expression of interest."],
            ].map(([number, title, description]) => (
              <article key={number} className="border-t-2 border-[#A66A43] pt-5">
                <p className="text-sm text-[#A66A43]">{number}</p>
                <h3 className="mt-3 text-xl font-semibold">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-[#777B72]">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#A66A43]">
          04 / Design rationale
        </p>
        <h2 className="mt-3 text-3xl font-semibold">Principles behind the structure.</h2>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          <article className="border border-[#DCDDD5] p-6">
            <Home className="text-[#A66A43]" />
            <h3 className="mt-5 font-semibold">Clear entry points</h3>
            <p className="mt-2 text-sm leading-7 text-[#777B72]">
              Users can identify relevant sections without navigating unrelated content.
            </p>
          </article>
          <article className="border border-[#DCDDD5] p-6">
            <BriefcaseBusiness className="text-[#A66A43]" />
            <h3 className="mt-5 font-semibold">Audience-led pathways</h3>
            <p className="mt-2 text-sm leading-7 text-[#777B72]">
              Page journeys reflect distinct institutional, enterprise and applicant needs.
            </p>
          </article>
          <article className="border border-[#DCDDD5] p-6">
            <Network className="text-[#A66A43]" />
            <h3 className="mt-5 font-semibold">Scalable architecture</h3>
            <p className="mt-2 text-sm leading-7 text-[#777B72]">
              New sectors, publications and case studies can be added without restructuring the main navigation.
            </p>
          </article>
        </div>
      </section>

      <footer className="border-t border-[#DCDDD5] px-6 py-8 text-sm text-[#777B72]">
        <div className="mx-auto flex max-w-7xl justify-between">
          <p>© 2026 Kshetra Consulting. Information architecture draft.</p>
          <Link href="/">Back to Home ↑</Link>
        </div>
      </footer>
    </main>
  );
}
