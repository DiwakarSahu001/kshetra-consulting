
import type { Metadata } from "next";
import MobileNavigation from "@/app/components/MobileNavigation";
import Link from "next/link";
import InquiryForm from "./InquiryForm";
import { Mail, MapPin, MessageSquare } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Kshetra Consulting to discuss institutional strategy, service delivery, research and learning.",
  alternates: { canonical: "/contact" },
  openGraph: {
    type: "website",
    siteName: "Kshetra Consulting",
    title: "Contact | Kshetra Consulting",
    description:
      "Get in touch with Kshetra Consulting to discuss institutional strategy, service delivery, research and learning.",
    url: "/contact",
  },
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#F7F7F4] text-[#20251F]">
      <header className="border-b border-[#DCDDD5]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link href="/" className="text-xl font-bold">
            KSHETRA<span className="text-[#A66A43]">.</span>
            <span className="ml-1 text-sm font-medium text-[#777B72]">
              CONSULTING
            </span>
          </Link>

          <nav className="hidden gap-7 text-sm md:flex">
            <Link href="/practices">Practices</Link>
            <Link href="/verticals">Sectors</Link>
            <Link href="/work">Our Work</Link>
            <Link href="/about">About</Link>
          </nav>
          <MobileNavigation />

          <Link href="/contact" className="text-sm text-[#A66A43]">
            Contact
          </Link>
        </div>
      </header>

      <section className="mx-auto grid max-w-7xl gap-14 px-6 pb-24 pt-24 lg:grid-cols-[1fr_0.8fr]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#A66A43]">
            Start a Conversation
          </p>

          <h1 className="mt-7 text-5xl font-semibold leading-tight md:text-7xl">
            Let&apos;s work through
            <span className="text-[#A66A43]"> what matters.</span>
          </h1>

          <p className="mt-8 max-w-xl text-lg leading-8 text-[#646A61]">
            Share a little about your organisation, challenge or opportunity.
            This inquiry template is designed to structure an initial
            advisory conversation.
          </p>

          <div className="mt-12 space-y-6">
            <div className="flex items-start gap-4">
              <Mail className="mt-1 text-[#A66A43]" />
              <div>
                <p className="font-semibold">Email</p>
                <p className="mt-1 text-sm text-[#777B72]">
                  Use the organisation&apos;s verified contact email here.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <MapPin className="mt-1 text-[#A66A43]" />
              <div>
                <p className="font-semibold">Engagement context</p>
                <p className="mt-1 text-sm text-[#777B72]">
                  India · Institutional and enterprise advisory
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <MessageSquare className="mt-1 text-[#A66A43]" />
              <div>
                <p className="font-semibold">Initial discussion</p>
                <p className="mt-1 text-sm text-[#777B72]">
                  Share your challenge and preferred engagement timeline.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="border border-[#DCDDD5] bg-[#FBFBF8] p-7 md:p-9">
          <InquiryForm />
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
