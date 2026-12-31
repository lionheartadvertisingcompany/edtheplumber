import type { Metadata } from "next";
import { BUSINESS } from "@/config/business";
import { TrackedPhone } from "@/components/TrackedPhone";
import { StickyMobileBar } from "@/components/StickyMobileBar";

/**
 * Isolated Paid-Traffic Landing Page Layout (/lp/*):
 * - Strictly noindex, nofollow (keeps paid traffic isolated from organic SEO)
 * - Strict 1:1 Attention Ratio (ZERO top nav links, ZERO footer escape hatches)
 */
export const metadata: Metadata = {
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

export default function PaidLandingLayout({ children }: { children: React.ReactNode }) {
  const year = new Date().getFullYear();

  return (
    <div className="flex min-h-screen flex-col bg-white">
      {/* Minimal Distraction-Free Trust Header (No Navigation Links) */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white shadow-sm">
        <div className="mx-auto flex min-h-[72px] max-w-6xl items-center justify-between gap-3 px-4 py-2">
          <div className="flex items-center gap-2.5">
            <picture>
              <source srcSet={BUSINESS.brandAssets.logoHeaderWebp} type="image/webp" />
              <img
                src={BUSINESS.brandAssets.logoPng}
                alt="Ed The Plumber LLC official shield emblem"
                width={220}
                height={241}
                fetchPriority="high"
                className="h-12 w-auto shrink-0 sm:h-14"
              />
            </picture>
            <div className="leading-tight">
              <p className="text-sm font-extrabold text-brand-navy sm:text-base">{BUSINESS.name}</p>
              <p className="text-[11px] font-semibold text-slate-600 sm:text-xs">
                {BUSINESS.licenseFull} &bull; {BUSINESS.insuredText}
              </p>
            </div>
          </div>

          <TrackedPhone
            location="lp-header-cta"
            showIcon
            label={`Call ${BUSINESS.phoneDisplay}`}
            className="inline-flex min-h-[44px] shrink-0 whitespace-nowrap items-center gap-1.5 rounded-lg bg-brand-red px-3 py-2 text-xs font-extrabold text-white shadow-sm hover:bg-brand-red-dark sm:px-5 sm:text-sm"
          />
        </div>
      </header>

      <main className="flex-1">{children}</main>

      {/* Minimal Legal-Only Footer (Zero Outbound Escape Hatches) */}
      <footer className="border-t border-slate-200 bg-brand-navy-deep pb-24 pt-6 text-center text-xs text-slate-400 md:pb-8">
        <div className="mx-auto max-w-6xl px-4">
          <p className="font-semibold text-slate-200">
            {BUSINESS.name} &bull; Monmouth County, New Jersey &bull; {BUSINESS.licenseFull} &bull;{" "}
            {BUSINESS.phoneDisplay}
          </p>
          <p className="mt-1">&copy; {year} {BUSINESS.name}. Licensed &amp; Insured. All rights reserved.</p>
        </div>
      </footer>

      <StickyMobileBar />
    </div>
  );
}
