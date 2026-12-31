import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { PhoneCall, ClipboardCheck, Wrench } from "lucide-react";
import { BUSINESS } from "@/config/business";
import { PAID_LANDING_PAGES, getPaidLandingBySlug } from "@/data/lp-configs";
import { VERIFIED_REVIEWS } from "@/data/reviews";
import { DynamicLpHero } from "@/components/DynamicLpHero";
import { TrustStrip } from "@/components/TrustStrip";
import { OptimizedPhoto } from "@/components/OptimizedPhoto";
import { OfferCouponBanner } from "@/components/OfferCouponBanner";
import { TrackedPhone } from "@/components/TrackedPhone";

export function generateStaticParams() {
  return PAID_LANDING_PAGES.map((lp) => ({ slug: lp.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cfg = getPaidLandingBySlug(slug);
  if (!cfg) return {};

  return {
    title: `${cfg.defaultServiceLabel} in Monmouth County, NJ | ${BUSINESS.name}`,
    description: cfg.subhead,
    robots: { index: false, follow: false },
  };
}

export default async function PaidLandingPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const config = getPaidLandingBySlug(slug);
  if (!config) notFound();

  const reviews = config.reviewIds
    .map((id) => VERIFIED_REVIEWS.find((r) => r.id === id))
    .filter((r): r is NonNullable<typeof r> => Boolean(r));

  return (
    <>
      <Suspense fallback={<div className="min-h-[520px] bg-brand-navy" />}>
        <DynamicLpHero config={config} />
      </Suspense>

      <TrustStrip />

      {/* Simple 3-Step Plan */}
      <section className="py-12">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-center text-2xl font-extrabold text-brand-navy sm:text-3xl">
            How We Solve Your Plumbing Problem Fast
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <PhoneCall className="h-6 w-6 text-brand-red" aria-hidden="true" />
              <h3 className="mt-3 text-base font-extrabold text-brand-navy">1. Call or Request Dispatch</h3>
              <p className="mt-1.5 text-sm text-slate-600">
                Call <strong>{BUSINESS.phoneDisplay}</strong> directly for 24-hour emergencies or finish the 2-step
                estimate form above.
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <ClipboardCheck className="h-6 w-6 text-brand-red" aria-hidden="true" />
              <h3 className="mt-3 text-base font-extrabold text-brand-navy">2. Free On-Site Diagnosis &amp; Quote</h3>
              <p className="mt-1.5 text-sm text-slate-600">
                Ed inspects the issue for free and gives you clear, fair pricing—with <strong>15% OFF</strong> for new
                customers.
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <Wrench className="h-6 w-6 text-brand-red" aria-hidden="true" />
              <h3 className="mt-3 text-base font-extrabold text-brand-navy">3. Fixed Right &amp; Tested</h3>
              <p className="mt-1.5 text-sm text-slate-600">
                Licensed NJ Master Plumber workmanship (#1364700), clean jobsite, and a full explanation before leaving.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Proof & Craftsmanship */}
      <section className="bg-slate-50 py-12">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 px-4 lg:grid-cols-2">
          <div className="space-y-5">
            <h2 className="text-2xl font-extrabold text-brand-navy">Verified Local Customer Reviews</h2>
            {reviews.map((rev) => (
              <article key={rev.id} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="text-sm tracking-widest text-brand-gold" aria-hidden="true">
                  &#9733;&#9733;&#9733;&#9733;&#9733;
                </div>
                <p className="mt-2 text-xs font-bold uppercase text-brand-red">{rev.highlight}</p>
                <p className="mt-2 text-sm leading-relaxed text-slate-700">&ldquo;{rev.quote}&rdquo;</p>
                <p className="mt-3 text-sm font-extrabold text-brand-navy">&mdash; {rev.author}</p>
              </article>
            ))}
          </div>

          <OptimizedPhoto
            imageKey={config.imageKey}
            showCaption
            imgClassName="max-h-[420px] w-full object-cover"
          />
        </div>
      </section>

      {/* Final Isolated Conversion Strip */}
      <section className="py-12">
        <div className="mx-auto max-w-6xl px-4">
          <OfferCouponBanner />
          <div className="mt-6 text-center">
            <TrackedPhone
              location={`lp-bottom-${config.slug}`}
              showIcon
              label={`Speak With Ed Now — ${BUSINESS.phoneDisplay}`}
              className="inline-flex min-h-[50px] items-center gap-2 rounded-lg bg-brand-red px-6 py-3 text-base font-extrabold text-white shadow-md hover:bg-brand-red-dark"
            />
          </div>
        </div>
      </section>
    </>
  );
}
