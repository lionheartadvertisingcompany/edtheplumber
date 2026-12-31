"use client";

import { BUSINESS } from "@/config/business";
import { trackCouponClaim } from "@/lib/tracking";
import { TrackedPhone } from "@/components/TrackedPhone";

interface OfferCouponBannerProps {
  cityLabel?: string;
  ctaHref?: string;
}

export function OfferCouponBanner({
  cityLabel = "Monmouth County",
  ctaHref = "#quote-form",
}: OfferCouponBannerProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-brand-gold/40 bg-gradient-to-r from-brand-navy-deep via-brand-navy to-[#1b2d4e] p-6 text-white shadow-xl sm:p-8">
      <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-[auto_1fr_auto]">
        <img
          src={BUSINESS.brandAssets.specialOfferWebp}
          alt="15% OFF Special Offer for all new Ed The Plumber LLC customers"
          width={368}
          height={276}
          loading="lazy"
          decoding="async"
          className="mx-auto w-36 rounded-xl shadow-md md:mx-0 md:w-44"
        />
        <div className="text-center md:text-left">
          <span className="inline-block rounded-full bg-brand-gold/20 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-brand-gold">
            Verified New Customer Offer &bull; {cityLabel}
          </span>
          <h2 className="mt-2 text-2xl font-extrabold text-white sm:text-3xl">
            15% OFF + Free On-Site Problem Diagnosis
          </h2>
          <p className="mt-2 max-w-xl text-sm text-slate-200 sm:text-base">
            Stop paying upfront arrival fees just to find out what&apos;s wrong. We come out to diagnose your
            plumbing issue for free, give clear upfront pricing, and take 15% OFF for all new customers.
          </p>
        </div>
        <div className="flex flex-col items-stretch gap-2.5 sm:flex-row md:flex-col">
          <a
            href={ctaHref}
            onClick={() => {
              void trackCouponClaim(`15% OFF New Customers (${cityLabel})`);
            }}
            className="inline-flex min-h-[46px] items-center justify-center rounded-lg bg-brand-red px-5 py-3 text-center text-sm font-extrabold text-white shadow-md transition hover:bg-brand-red-dark"
          >
            Claim 15% OFF Offer
          </a>
          <TrackedPhone
            location={`coupon-banner-${cityLabel}`}
            showIcon
            label={`Call ${BUSINESS.phoneDisplay}`}
            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-white/30 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-white hover:text-brand-navy"
          />
        </div>
      </div>
    </div>
  );
}
