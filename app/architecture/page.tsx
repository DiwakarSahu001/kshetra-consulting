
import type { Metadata } from "next";
import MobileNavigation from "@/app/components/MobileNavigation";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Information Architecture and CMS Workflow",
  description:
    "Review the site's information architecture, structured content model, CMS workflow, SEO approach and implementation status.",
  alternates: { canonical: "/architecture" },
  openGraph: {
    type: "website",
    siteName: "Kshetra Consulting",
    title: "Information Architecture and CMS Workflow | Kshetra Consulting",
    description:
      "Review the site's information architecture, structured content model, CMS workflow, SEO approach and implementation status.",
    url: "/architecture",
  },
};

const architecture = [
  {
    number: "01",
    title: "Presentation layer",
    description:
      "Next.js App Router with React and TypeScript. Server Components are preferred for content-heavy pages, with Client Components reserved for interactive filters, menus and forms.",
    tags: ["Next.js", "React", "TypeScript"],
  },
  {
    number: "02",
    title: "Design system",
    description:
      "Reusable components, shared design tokens and responsive layouts. Tailwind CSS supports consistent spacing, typography, colour and component styling.",
    tags: ["Tailwind CSS", "Design tokens", "Reusable UI"],
  },
  {
    number: "03",
    title: "Content layer",
    description:
      "A structured content model for practices, sectors, case studies, insights, people and programme information. Markdown/MDX can support the initial content workflow, with a headless CMS as a future editorial option.",
    tags: ["MDX", "Structured content", "Headless CMS"],
  },
  {
    number: "04",
    title: "Integration layer",
    description:
      "Validated server-side form handling, secure file upload, email notifications and approved third-party integrations. External services should be isolated behind server-side APIs.",
    tags: ["Server APIs", "Validation", "Integrations"],
  },
];

const contentTypes = [
  ["Practice", "Title, overview, services, sectors, related work"],
  ["Sector", "Title, description, focus areas, related practices"],
  ["Case study", "Context, challenge, intervention, outcomes, evidence"],
  ["Insight", "Title, author, date, summary, tags, body, references"],
  ["Profile", "Name, role, biography, image, expertise"],
  ["Programme", "Overview, eligibility, stages, curriculum, application details"],
];

const performance = [
  ["Largest Contentful Paint", "Below 2.5 seconds"],
  ["Cumulative Layout Shift", "Below 0.1"],
  ["Interaction to Next Paint", "Below 200 milliseconds"],
];

export default function ArchitecturePage() {
  return (
    <main className="min-h-screen bg-[#F7F7F4] text-[#20251F]">
      <header className="border-b border-[#DCDDD5]">
        <div className="mx-auto max-w-7xl px-6 py-5 flex items-center justify-between">
          <Link href="/" className="text-lg font-semibold tracking-tight">
            KSHETRA<span className="text-[#A66A43]">.</span>
          </Link>
          <nav className="hidden md:flex gap-7 text-sm text-[#62675F]">
            <Link href="/practices">Practices</Link>
            <Link href="/verticals">Sectors</Link>
            <Link href="/work">Our Work</Link>
            <Link href="/about">About</Link>
          </nav>
          <MobileNavigation />
          <Link href="/contact" className="text-sm border border-[#263B32] px-4 py-2 rounded-full">
            Get in touch ↗
          </Link>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-6 pt-20 pb-20">
        <p className="text-xs uppercase tracking-[0.22em] text-[#A66A43] font-semibold">
          Technical documentation
        </p>
        <h1 className="text-5xl md:text-7xl tracking-tight leading-[1.05] mt-7 max-w-5xl font-semibold">
          Architecture designed for <span className="text-[#A66A43]">clarity and scale.</span>
        </h1>
        <p className="text-lg text-[#62675F] leading-8 mt-8 max-w-3xl">
          A proposed technical architecture for a content-rich consulting
          platform. The approach prioritises maintainability, discoverability,
          accessibility and a structured editorial workflow.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <span className="border border-[#D5D7CE] rounded-full px-4 py-2 text-sm">Next.js App Router</span>
          <span className="border border-[#D5D7CE] rounded-full px-4 py-2 text-sm">TypeScript</span>
          <span className="border border-[#D5D7CE] rounded-full px-4 py-2 text-sm">Tailwind CSS</span>
          <span className="border border-[#D5D7CE] rounded-full px-4 py-2 text-sm">MDX / CMS-ready</span>
        </div>
      </section>

      <section className="bg-[#263B32] text-[#F7F7F4] py-20">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-xs uppercase tracking-[0.2em] text-[#D5A27E]">
            System architecture
          </p>
          <h2 className="text-3xl md:text-5xl mt-4">Four layers. One connected platform.</h2>

          <div className="grid md:grid-cols-2 gap-5 mt-12">
            {architecture.map((item) => (
              <article key={item.number} className="border border-white/20 p-7 md:p-8">
                <span className="text-sm text-[#D5A27E]">{item.number}</span>
                <h3 className="text-2xl mt-5 font-medium">{item.title}</h3>
                <p className="text-sm text-white/65 leading-7 mt-4">{item.description}</p>
                <div className="flex flex-wrap gap-2 mt-6">
                  {item.tags.map((tag) => (
                    <span key={tag} className="text-xs border border-white/20 rounded-full px-3 py-1.5">
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.2em] text-[#A66A43]">Content architecture</p>
          <h2 className="text-3xl md:text-5xl mt-4">Structured content, reusable everywhere.</h2>
          <p className="text-[#62675F] leading-7 mt-5">
            Content types separate editorial information from page presentation.
            This makes future updates easier and supports consistent content
            across listings, detail pages and related-content sections.
          </p>
        </div>

        <div className="mt-10 overflow-x-auto">
          <table className="w-full min-w-[650px] text-left border-collapse">
            <thead>
              <tr className="border-b border-[#C9CBC2] text-xs uppercase tracking-wider text-[#777B72]">
                <th className="py-4 pr-5">Content type</th>
                <th className="py-4">Suggested fields</th>
              </tr>
            </thead>
            <tbody>
              {contentTypes.map(([type, fields]) => (
                <tr key={type} className="border-b border-[#E0E1D9]">
                  <td className="py-5 pr-5 font-medium">{type}</td>
                  <td className="py-5 text-sm text-[#62675F]">{fields}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="bg-[#EEEFE9] border-y border-[#DCDDD5] py-20">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-xs uppercase tracking-[0.2em] text-[#A66A43]">Publishing workflow</p>
          <h2 className="text-3xl md:text-5xl mt-4">From draft to published insight.</h2>
          <div className="grid md:grid-cols-4 gap-4 mt-12">
            {[
              ["01", "Create", "Author prepares structured content and supporting evidence."],
              ["02", "Review", "Editorial review checks accuracy, sources, accessibility and approvals."],
              ["03", "Publish", "Approved content is published with metadata and a stable URL."],
              ["04", "Maintain", "Content is reviewed, updated, archived or redirected when necessary."],
            ].map(([number, title, description]) => (
              <article key={number} className="bg-white p-6 border border-[#E0E1D9]">
                <span className="text-sm text-[#A66A43]">{number}</span>
                <h3 className="text-xl mt-5 font-medium">{title}</h3>
                <p className="text-sm text-[#62675F] leading-7 mt-3">{description}</p>
              </article>
            ))}
          </div>
          <p className="text-xs text-[#777B72] mt-6">
            Proposed workflow. A headless CMS and editorial approval roles can be introduced as publishing needs grow.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 grid lg:grid-cols-2 gap-14">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-[#A66A43]">Performance & discoverability</p>
          <h2 className="text-3xl md:text-4xl mt-4">Fast pages. Search-ready content.</h2>
          <ul className="mt-8 space-y-5 text-sm text-[#62675F] leading-7">
            <li><strong className="text-[#20251F]">Rendering:</strong> Use static generation for stable editorial content and incremental revalidation when content changes.</li>
            <li><strong className="text-[#20251F]">Caching:</strong> Cache public content and assets with suitable revalidation rules. Avoid caching private enquiry data.</li>
            <li><strong className="text-[#20251F]">SEO:</strong> Add page titles, descriptions, canonical URLs, Open Graph metadata, sitemap.xml and robots.txt.</li>
            <li><strong className="text-[#20251F]">Media:</strong> Use responsive image optimisation, appropriate formats, dimensions and lazy loading below the fold.</li>
            <li><strong className="text-[#20251F]">Monitoring:</strong> Measure real-user performance and review errors, accessibility and broken links.</li>
          </ul>
        </div>

        <div className="bg-white border border-[#E0E1D9] p-7 md:p-9">
          <p className="text-xs uppercase tracking-widest text-[#A66A43]">Assignment performance targets</p>
          <div className="mt-7 space-y-7">
            {performance.map(([name, target]) => (
              <div key={name} className="border-b border-[#E6E7E0] pb-5">
                <p className="text-sm text-[#777B72]">{name}</p>
                <p className="text-2xl font-semibold mt-2">{target}</p>
              </div>
            ))}
          </div>
          <p className="text-xs text-[#777B72] mt-6">
            These are target thresholds, not measured results. Validate using Lighthouse and field performance data.
          </p>
        </div>
      </section>

      <section className="bg-[#263B32] text-[#F7F7F4] py-20">
        <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-12">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#D5A27E]">Trust, privacy & accessibility</p>
            <h2 className="text-3xl md:text-5xl mt-4">Responsible by design.</h2>
          </div>
          <div className="space-y-6 text-sm text-white/70 leading-7">
            <p><strong className="text-white">Accessibility:</strong> Follow WCAG 2.1 AA principles, semantic HTML, keyboard navigation, visible focus states, sufficient contrast and descriptive image alternatives.</p>
            <p><strong className="text-white">Privacy:</strong> Collect only necessary enquiry information, explain its purpose, define retention practices and provide a clear privacy notice aligned with applicable Indian data protection requirements.</p>
            <p><strong className="text-white">Security:</strong> Validate and sanitise input on the server, protect endpoints against spam and abuse, restrict file types and sizes, store secrets in environment variables and enforce access controls.</p>
            <p><strong className="text-white">Consent:</strong> Use clear consent language where required. Non-essential cookies and tracking should not run before the relevant consent is obtained.</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="bg-[#EEEFE9] p-8 md:p-12">
          <p className="text-xs uppercase tracking-[0.2em] text-[#A66A43]">Implementation status</p>
          <h2 className="text-3xl mt-4">Current prototype and future implementation.</h2>
          <p className="text-sm text-[#62675F] leading-7 mt-5 max-w-3xl">
            The current assignment prototype uses Next.js, React, TypeScript
            and Tailwind CSS. The CMS, production form processing, secure file
            uploads, analytics and deployment infrastructure are proposed
            extensions and should not be treated as already implemented.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/design-system" className="bg-[#263B32] text-white rounded-full px-5 py-3 text-sm">View design system ↗</Link>
            <Link href="/documentation" className="border border-[#263B32] rounded-full px-5 py-3 text-sm">View information architecture ↗</Link>
          </div>
        </div>
      </section>

      <footer className="mx-auto max-w-7xl px-6 py-8 flex flex-col md:flex-row justify-between gap-4 text-sm text-[#777B72]">
        <span>© 2026 Kshetra Consulting — Design assignment concept</span>
        <div className="flex gap-5">
          <Link href="/about">About</Link>
          <Link href="/work">Our Work</Link>
          <Link href="/contact">Contact</Link>
        </div>
      </footer>
    </main>
  );
}
