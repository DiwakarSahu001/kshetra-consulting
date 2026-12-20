import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Structural Audit Benchmark",
  description:
    "Review a 24-institution structural audit of website patterns, inspected evidence, limitations and design adaptations.",
  alternates: { canonical: "/structural-audit" },
  openGraph: {
    type: "website",
    siteName: "Kshetra Consulting",
    title: "Structural Audit Benchmark | Kshetra Consulting",
    description:
      "Review a 24-institution structural audit of website patterns, inspected evidence, limitations and design adaptations.",
    url: "/structural-audit",
  },
};

export default function StructuralAuditLayout({ children }: { children: ReactNode }) {
  return children;
}
