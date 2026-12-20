"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";

const links = [
  ["Home", "/"],
  ["Practices", "/practices"],
  ["Sectors", "/verticals"],
  ["Our Work", "/work"],
  ["About", "/about"],
  ["Insights", "/insights"],
  ["Fellowship", "/fellowship"],
  ["Ecosystem", "/ecosystem"],
  ["Contact", "/contact"],
] as const;

export default function MobileNavigation({
  breakpoint = "md",
}: {
  breakpoint?: "md" | "lg";
}) {
  const [isOpen, setIsOpen] = useState(false);
  const navigationId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const visibilityClass = breakpoint === "lg" ? "lg:hidden" : "md:hidden";

  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
        buttonRef.current?.focus();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  return (
    <div className={`relative shrink-0 ${visibilityClass}`}>
      <button
        ref={buttonRef}
        type="button"
        aria-label={isOpen ? "Close navigation" : "Open navigation"}
        aria-expanded={isOpen}
        aria-controls={navigationId}
        onClick={() => setIsOpen((open) => !open)}
        className="flex h-10 w-10 items-center justify-center text-[#263B32] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A66A43]"
      >
        {isOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
      </button>
      <nav
        id={navigationId}
        aria-label="Mobile navigation"
        hidden={!isOpen}
        className="absolute right-0 top-full z-50 mt-2 w-[min(22rem,calc(100vw-3rem))] border border-[#DCDDD5] bg-[#FBFBF8] p-2 shadow-lg"
      >
        {links.map(([label, href]) => (
          <Link
            key={href}
            href={href}
            onClick={() => setIsOpen(false)}
            className="block px-4 py-3 text-sm text-[#263B32] hover:bg-[#EEEFE9] focus-visible:bg-[#EEEFE9] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#A66A43]"
          >
            {label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
