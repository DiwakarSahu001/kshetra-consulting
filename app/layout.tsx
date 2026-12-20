import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = process.env.SITE_URL?.replace(/\/+$/, "") || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Kshetra Consulting | Strategy, Systems and Delivery",
    template: "%s | Kshetra Consulting",
  },
  description:
    "Kshetra Consulting works across institutional strategy, consulting practices, systems delivery, research and learning.",
  openGraph: {
    type: "website",
    siteName: "Kshetra Consulting",
    title: "Kshetra Consulting | Strategy, Systems and Delivery",
    description:
      "Kshetra Consulting works across institutional strategy, consulting practices, systems delivery, research and learning.",
    url: siteUrl,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
