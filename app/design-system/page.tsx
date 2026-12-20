
import type { Metadata } from "next";
import MobileNavigation from "@/app/components/MobileNavigation";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  FileText,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Design System",
  description:
    "Explore the Kshetra Consulting site's typography, color palette, spacing system and reusable interface components.",
  alternates: { canonical: "/design-system" },
  openGraph: {
    type: "website",
    siteName: "Kshetra Consulting",
    title: "Design System | Kshetra Consulting",
    description:
      "Explore the Kshetra Consulting site's typography, color palette, spacing system and reusable interface components.",
    url: "/design-system",
  },
};

const colors = [
  { name: "Primary Forest", hex: "#263B32", className: "bg-[#263B32]" },
  { name: "Accent Terracotta", hex: "#A66A43", className: "bg-[#A66A43]" },
  { name: "Canvas", hex: "#F7F7F4", className: "bg-[#F7F7F4] border" },
  { name: "Surface", hex: "#FBFBF8", className: "bg-[#FBFBF8] border" },
  { name: "Primary Text", hex: "#20251F", className: "bg-[#20251F]" },
  { name: "Muted Text", hex: "#777B72", className: "bg-[#777B72]" },
];

const spacing = [
  { name: "XS", value: "8px", width: "w-2" },
  { name: "SM", value: "16px", width: "w-4" },
  { name: "MD", value: "24px", width: "w-6" },
  { name: "LG", value: "32px", width: "w-8" },
  { name: "XL", value: "48px", width: "w-12" },
  { name: "2XL", value: "64px", width: "w-16" },
];

export default function DesignSystemPage() {
  return (
    <main className="min-h-screen bg-[#F7F7F4] text-[#20251F]">
      <header className="border-b border-[#DCDDD5]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link href="/" className="text-xl font-bold">
            KSHETRA<span className="text-[#A66A43]">.</span>CONSULTING
          </Link>
          <nav className="hidden gap-6 text-sm md:flex">
            <Link href="/practices">Practices</Link>
            <Link href="/verticals">Sectors</Link>
            <Link href="/work">Our Work</Link>
            <Link href="/about">About</Link>
            <Link href="/contact">Contact</Link>
          </nav>
          <MobileNavigation />
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#A66A43]">
          Documentation / Visual Language
        </p>
        <h1 className="mt-6 max-w-4xl text-5xl font-semibold leading-tight md:text-6xl">
          Design system & component library.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-[#777B72]">
          A reusable visual and interaction framework for consistent,
          accessible and scalable digital experiences across Kshetra Consulting.
        </p>
      </section>

      <section className="border-y border-[#DCDDD5] bg-white">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#A66A43]">
            01 / Color tokens
          </p>
          <h2 className="mt-3 text-3xl font-semibold">A restrained institutional palette.</h2>

          <div className="mt-10 grid grid-cols-2 gap-5 md:grid-cols-3">
            {colors.map((color) => (
              <div key={color.name}>
                <div className={`h-24 ${color.className}`} />
                <p className="mt-3 text-sm font-semibold">{color.name}</p>
                <p className="mt-1 text-xs text-[#777B72]">{color.hex}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-sm leading-7 text-[#777B72]">
            Usage: forest green for primary actions and key structural elements;
            terracotta for restrained emphasis; neutral surfaces for long-form
            reading and data-heavy content.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#A66A43]">
          02 / Typography
        </p>
        <h2 className="mt-3 text-3xl font-semibold">Editorial hierarchy.</h2>

        <div className="mt-10 space-y-8 border border-[#DCDDD5] bg-white p-8 md:p-12">
          <div>
            <p className="mb-3 text-xs text-[#A66A43]">Display / 56–72px</p>
            <h3 className="text-5xl font-semibold leading-tight md:text-6xl">
              Institutional impact.
            </h3>
          </div>
          <div>
            <p className="mb-3 text-xs text-[#A66A43]">Heading / 32–40px</p>
            <h3 className="text-3xl font-semibold">Strategy that translates into action.</h3>
          </div>
          <div>
            <p className="mb-3 text-xs text-[#A66A43]">Subheading / 20–24px</p>
            <h3 className="text-xl font-medium">Evidence, systems and execution.</h3>
          </div>
          <div>
            <p className="mb-3 text-xs text-[#A66A43]">Body / 16–18px</p>
            <p className="max-w-2xl text-base leading-8 text-[#646A61]">
              Complex institutional challenges require structured thinking,
              credible evidence and practical implementation pathways.
            </p>
          </div>
          <div>
            <p className="mb-3 text-xs text-[#A66A43]">Label / 12px</p>
            <p className="text-xs font-semibold uppercase tracking-[0.2em]">
              Research · Governance · Transformation
            </p>
          </div>
          <p className="text-xs leading-6 text-[#777B72]">
            Recommended pairing: an editorial serif for long-form publications
            and a geometric or grotesque sans-serif for navigation, tables,
            controls and dashboards. The current prototype uses system sans-serif
            styling until final font assets are selected.
          </p>
        </div>
      </section>

      <section className="border-y border-[#DCDDD5] bg-white">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#A66A43]">
            03 / Spacing system
          </p>
          <h2 className="mt-3 text-3xl font-semibold">An 8-point spacing grid.</h2>

          <div className="mt-10 space-y-5">
            {spacing.map((item) => (
              <div key={item.name} className="flex items-center gap-5">
                <div className="w-16 text-sm font-semibold">{item.name}</div>
                <div className={`h-5 ${item.width} bg-[#A66A43]`} />
                <p className="text-sm text-[#777B72]">{item.value}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-sm text-[#777B72]">
            Base spacing unit: 8px. Use consistent spacing for page sections,
            card padding, form controls and navigation.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#A66A43]">
          04 / Buttons & actions
        </p>
        <h2 className="mt-3 text-3xl font-semibold">Action hierarchy.</h2>

        <div className="mt-10 flex flex-wrap gap-4 border border-[#DCDDD5] bg-white p-8">
          <button className="flex items-center gap-3 bg-[#263B32] px-6 py-4 text-sm text-white">
            Primary Action <ArrowRight size={17} />
          </button>
          <button className="border border-[#263B32] px-6 py-4 text-sm">
            Secondary Action
          </button>
          <button className="flex items-center gap-2 px-5 py-4 text-sm text-[#A66A43]">
            Text Link <ArrowUpRight size={17} />
          </button>
        </div>
      </section>

      <section className="border-y border-[#DCDDD5] bg-white">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#A66A43]">
            05 / Reusable components
          </p>
          <h2 className="mt-3 text-3xl font-semibold">Component patterns.</h2>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <article className="border border-[#DCDDD5] p-7">
              <Building2 className="text-[#A66A43]" size={28} />
              <p className="mt-6 text-xs font-semibold uppercase tracking-widest text-[#A66A43]">
                Practice Card
              </p>
              <h3 className="mt-3 text-2xl font-semibold">Business Consulting</h3>
              <p className="mt-3 text-sm leading-7 text-[#777B72]">
                Structured advisory for market entry, institutional
                restructuring and investment readiness.
              </p>
              <Link href="/practices" className="mt-6 inline-flex items-center gap-2 text-sm">
                Explore practice <ArrowRight size={16} />
              </Link>
            </article>

            <article className="border border-[#DCDDD5] bg-[#263B32] p-7 text-white">
              <p className="text-xs uppercase tracking-widest text-white/60">
                KPI Metric Card
              </p>
              <p className="mt-5 text-5xl font-semibold">03</p>
              <h3 className="mt-2 text-lg font-medium">Practice Pillars</h3>
              <p className="mt-3 text-sm leading-6 text-white/70">
                Illustrative website architecture indicator, not an
                organisational performance metric.
              </p>
            </article>

            <article className="border border-[#DCDDD5] p-7">
              <FileText className="text-[#A66A43]" size={27} />
              <p className="mt-6 text-xs uppercase tracking-widest text-[#A66A43]">
                Publication Card
              </p>
              <h3 className="mt-3 text-xl font-semibold">
                Institutional Delivery & Governance
              </h3>
              <p className="mt-3 text-sm text-[#777B72]">
                Research note · Illustrative content structure
              </p>
            </article>

            <article className="border border-[#DCDDD5] p-7">
              <CheckCircle2 className="text-[#A66A43]" size={27} />
              <p className="mt-6 text-xs uppercase tracking-widest text-[#A66A43]">
                Outcome Indicator
              </p>
              <h3 className="mt-3 text-xl font-semibold">Measured outcomes</h3>
              <p className="mt-3 text-sm leading-7 text-[#777B72]">
                Display an outcome only when its baseline, measurement period,
                methodology and source are documented.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#A66A43]">
          06 / Responsive rules & accessibility
        </p>
        <h2 className="mt-3 text-3xl font-semibold">Designed across screen sizes.</h2>

        <div className="mt-10 overflow-x-auto">
          <table className="w-full min-w-[600px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#DCDDD5]">
                <th className="p-4">Breakpoint</th>
                <th className="p-4">Reference viewport</th>
                <th className="p-4">Layout behaviour</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-[#DCDDD5]">
                <td className="p-4 font-semibold">Mobile</td>
                <td className="p-4">390px</td>
                <td className="p-4">Single column, compact navigation</td>
              </tr>
              <tr className="border-b border-[#DCDDD5]">
                <td className="p-4 font-semibold">Tablet</td>
                <td className="p-4">768px</td>
                <td className="p-4">Flexible two-column layouts</td>
              </tr>
              <tr className="border-b border-[#DCDDD5]">
                <td className="p-4 font-semibold">Desktop</td>
                <td className="p-4">1440px</td>
                <td className="p-4">Full editorial and data layouts</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="mt-8 border border-[#DCDDD5] bg-white p-7">
          <h3 className="text-xl font-semibold">Accessibility checklist</h3>
          <ul className="mt-5 space-y-3 text-sm leading-6 text-[#646A61]">
            <li>✓ WCAG 2.1 AA contrast targets</li>
            <li>✓ Semantic HTML landmarks and heading hierarchy</li>
            <li>✓ Keyboard-accessible navigation and form controls</li>
            <li>✓ Visible focus indicators</li>
            <li>✓ Descriptive alternative text for meaningful images</li>
            <li>✓ Responsive layouts without horizontal page overflow</li>
          </ul>
          <p className="mt-5 text-xs text-[#85897F]">
            These are implementation requirements; final accessibility
            conformance must be verified through testing.
          </p>
        </div>
      </section>

      <footer className="border-t border-[#DCDDD5] px-6 py-8 text-sm text-[#777B72]">
        <div className="mx-auto flex max-w-7xl justify-between">
          <p>© 2026 Kshetra Consulting. Design documentation.</p>
          <Link href="/">Back to Home ↑</Link>
        </div>
      </footer>
    </main>
  );
}
