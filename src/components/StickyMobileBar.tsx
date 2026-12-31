"use client";

import { CalendarCheck } from "lucide-react";
import { TrackedPhone } from "@/components/TrackedPhone";

interface StickyMobileBarProps {
  quoteHref?: string;
}

/**
 * Persistent thumb-zone mobile CTA bar (>= 56px height, >= 44x44px tap targets).
 */
export function StickyMobileBar({ quoteHref = "#quote-form" }: StickyMobileBarProps) {
  function handleQuoteClick(e: React.MouseEvent<HTMLAnchorElement>) {
    if (quoteHref === "#quote-form" && typeof document !== "undefined" && !document.getElementById("quote-form")) {
      e.preventDefault();
      window.location.href = "/contact/#quote-form";
    }
  }

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-200 bg-white/95 p-2 shadow-[0_-4px_20px_rgba(16,35,64,0.12)] backdrop-blur-sm md:hidden"
      role="region"
      aria-label="Quick contact actions"
    >
      <div className="mx-auto grid max-w-md grid-cols-2 gap-2">
        <TrackedPhone
          location="sticky-mobile-bar"
          showIcon
          label="Call Now — 24/7"
          className="flex min-h-[48px] items-center justify-center gap-1.5 rounded-lg bg-brand-red px-3 py-2.5 text-sm font-extrabold text-white shadow-sm active:bg-brand-red-dark"
        />
        <a
          href={quoteHref}
          onClick={handleQuoteClick}
          className="flex min-h-[48px] items-center justify-center gap-1.5 rounded-lg bg-brand-navy px-3 py-2.5 text-sm font-extrabold text-white shadow-sm active:bg-brand-navy-deep"
        >
          <CalendarCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Get Free Quote</span>
        </a>
      </div>
    </div>
  );
}
