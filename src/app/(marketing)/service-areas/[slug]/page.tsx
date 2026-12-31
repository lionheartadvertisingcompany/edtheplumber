import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin, Route, FileCheck2, CheckCircle2, ArrowRight } from "lucide-react";
import { BUSINESS, absoluteUrl } from "@/config/business";
import { ALL_LOCATIONS, getLocationBySlug } from "@/data/locations";
import { PLUMBING_SERVICES, getServiceBySlug } from "@/data/services";
import { getImageMeta } from "@/data/images";
import { VERIFIED_REVIEWS } from "@/data/reviews";
import { buildLocationGraph } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { TrustStrip } from "@/components/TrustStrip";
import { TwoStepLeadForm } from "@/components/TwoStepLeadForm";
import { TrackedPhone } from "@/components/TrackedPhone";
import { OptimizedPhoto } from "@/components/OptimizedPhoto";
import { OfferCouponBanner } from "@/components/OfferCouponBanner";

export function generateStaticParams() {
  return ALL_LOCATIONS.map((loc) => ({ slug: loc.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const loc = getLocationBySlug(slug);
  if (!loc) return {};

  const canonical = absoluteUrl(`/service-areas/${loc.slug}/`);
  return {
    title: loc.metaTitle,
    description: loc.metaDescription,
    alternates: { canonical },
    openGraph: {
      title: loc.metaTitle,
      description: loc.metaDescription,
      url: canonical,
      images: [
        {
          url: absoluteUrl(BUSINESS.brandAssets.ogImageJpg),
          width: 1200,
          height: 630,
          alt: `Licensed Master Plumber serving ${loc.displayLabel} — ${BUSINESS.name}`,
        },
      ],
    },
  };
}

export default async function MonmouthLocationSpokePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const loc = getLocationBySlug(slug);
  if (!loc) notFound();

  const imgMeta = getImageMeta(loc.imageKey);
  const nearbyLocations = loc.nearbySlugs
    .map((s) => getLocationBySlug(s))
    .filter((l): l is NonNullable<typeof l> => Boolean(l));

  const schema = buildLocationGraph({
    slug: loc.slug,
    name: loc.name,
    pageTitle: loc.metaTitle,
    description: loc.answerFirst,
    postalCodes: loc.postalCodes,
    geo: loc.geo,
    sameAs: loc.sameAs,
    coveredCities: loc.coveredCities,
    imagePath: imgMeta.exifOriginal,
    imageCaption: loc.imageCaption,
    imageWidth: imgMeta.width,
    imageHeight: imgMeta.height,
    faqs: loc.faqs,
    serviceNames: PLUMBING_SERVICES.map((s) => s.name),
  });

  return (
    <>
      <JsonLd data={schema} />

      {/* Hyper-Local Town Hero + 2-Step Quote Form */}
      <section className="bg-gradient-to-br from-[#0c1b33] via-brand-navy to-[#4a0e14] py-10 text-white sm:py-14">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 px-4 lg:grid-cols-[1.15fr_0.95fr]">
          <div>
            <nav aria-label="Breadcrumb" className="mb-4 text-xs font-semibold text-slate-300">
              <Link href="/" className="hover:text-brand-gold">Home</Link>
              <span className="mx-2">/</span>
              <Link href="/service-areas/monmouth-county-nj/" className="hover:text-brand-gold">
                Monmouth County, NJ
              </Link>
              <span className="mx-2">/</span>
              <span className="text-brand-gold">{loc.displayLabel}</span>
            </nav>

            <span className="inline-block rounded-full border border-brand-gold/50 bg-brand-gold/15 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-brand-gold-light">
              ZIPs {loc.postalCodes.join(", ")} &bull; {BUSINESS.licenseShort}
            </span>
            <h1 className="mt-3 text-3xl font-extrabold leading-tight sm:text-4xl">{loc.heroHeadline}</h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-200">{loc.heroSubhead}</p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <TrackedPhone
                location={`town-hero-${loc.slug}`}
                showIcon
                label={`Call ${BUSINESS.phoneDisplay} (24/7)`}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-brand-red px-6 py-3 text-base font-extrabold text-white shadow-lg hover:bg-brand-red-dark"
              />
              <Link
                href="/services/"
                className="inline-flex min-h-[48px] items-center justify-center rounded-lg border border-white/40 px-5 py-3 text-sm font-bold text-white hover:bg-white hover:text-brand-navy"
              >
                View All 13 Services
              </Link>
            </div>
          </div>

          <TwoStepLeadForm
            defaultCity={loc.displayLabel}
            defaultZipHint={loc.postalCodes[0]}
            sourceLabel={`town-${loc.slug}`}
            formTitle={`Free Plumbing Diagnosis in ${loc.displayLabel}`}
          />
        </div>
      </section>

      <TrustStrip />

      {/* Answer-First AEO Block */}
      <section className="border-b border-slate-100 bg-slate-50 py-10">
        <div className="mx-auto max-w-6xl px-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <span className="text-xs font-extrabold uppercase tracking-wider text-brand-red">
              Local Master Plumber Dispatch &bull; {loc.displayLabel}
            </span>
            <h2 className="mt-1 text-xl font-extrabold text-brand-navy sm:text-2xl">
              Licensed Plumbing Services in {loc.name}, NJ
            </h2>
            <p data-aeo-answer className="mt-3 text-base leading-relaxed text-slate-700">
              {loc.answerFirst}
            </p>
          </div>
        </div>
      </section>

      {/* Unique Local Housing & Infrastructure Context (Anti-Doorway Depth) */}
      <section className="py-14">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-10 px-4 lg:grid-cols-2">
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-extrabold text-brand-navy">
                Local Plumbing &amp; Housing Insights for {loc.name} Homeowners
              </h2>
              <div className="mt-4 space-y-4 text-sm leading-relaxed text-slate-700 sm:text-base">
                {loc.housingNarrative.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <div className="flex items-center gap-2 text-sm font-extrabold text-brand-navy">
                  <Route className="h-4 w-4 text-brand-red" aria-hidden="true" />
                  <span>Local Dispatch Corridors</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">{loc.dispatchNote}</p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {loc.corridors.map((c) => (
                    <span key={c} className="rounded bg-white px-2 py-0.5 text-[11px] font-semibold text-slate-700 border border-slate-200">
                      {c}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <div className="flex items-center gap-2 text-sm font-extrabold text-brand-navy">
                  <FileCheck2 className="h-4 w-4 text-brand-red" aria-hidden="true" />
                  <span>Permits &amp; Local Code</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">{loc.permitNote}</p>
              </div>
            </div>

            {/* Neighborhoods & ZIP Codes Served */}
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <h3 className="text-sm font-extrabold uppercase tracking-wider text-brand-navy">
                Neighborhoods, Hamlets &amp; ZIP Codes Covered
              </h3>
              <p className="mt-2 text-xs font-bold text-brand-red">ZIP Codes: {loc.postalCodes.join(" • ")}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {loc.neighborhoods.map((hood) => (
                  <span
                    key={hood}
                    className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700"
                  >
                    <MapPin className="h-3 w-3 text-brand-red" aria-hidden="true" />
                    {hood}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <OptimizedPhoto
              imageKey={loc.imageKey}
              caption={loc.imageCaption}
              showCaption
              priority
              imgClassName="max-h-[460px] w-full object-cover"
            />

            {/* Priority Services Highlighted for This Town */}
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <h3 className="text-lg font-extrabold text-brand-navy">
                Most Requested Services in {loc.displayLabel}
              </h3>
              <ul className="mt-4 space-y-3">
                {loc.priorityServices.map((ps) => {
                  const svc = getServiceBySlug(ps.serviceSlug);
                  if (!svc) return null;
                  return (
                    <li key={ps.serviceSlug} className="rounded-lg border border-slate-200 bg-white p-3.5">
                      <Link
                        href={`/services/${svc.slug}/`}
                        className="inline-flex items-center gap-1.5 text-sm font-extrabold text-brand-navy hover:text-brand-red"
                      >
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-red" aria-hidden="true" />
                        <span>{svc.name} in {loc.displayLabel}</span>
                      </Link>
                      <p className="mt-1 pl-5 text-xs leading-relaxed text-slate-600">{ps.reason}</p>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Complete Bidirectional Internal Links to All 13 Core Services */}
      <section className="bg-slate-50 py-14">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-2xl font-extrabold text-brand-navy">
            All Residential Plumbing Services Available in {loc.displayLabel}
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Every core residential service offered by Ed The Plumber LLC is available across {loc.name} under{" "}
            {BUSINESS.licenseFull}:
          </p>
          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {PLUMBING_SERVICES.map((svc) => (
              <Link
                key={svc.slug}
                href={`/services/${svc.slug}/`}
                className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-brand-navy shadow-sm transition hover:border-brand-red hover:text-brand-red"
              >
                <span>{svc.shortName} in {loc.displayLabel}</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Town-Specific FAQs (AEO / AIO / GEO) */}
      <section className="py-14">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-2xl font-extrabold text-brand-navy">
            Plumbing FAQs for {loc.displayLabel} Homeowners
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
            {loc.faqs.map((faq) => (
              <article
                key={faq.question}
                className="rounded-xl border border-slate-200 border-l-4 border-l-brand-navy bg-white p-5 shadow-sm"
              >
                <h3 className="text-base font-extrabold text-brand-navy">{faq.question}</h3>
                <p data-faq-answer className="mt-2 text-sm leading-relaxed text-slate-700">
                  {faq.answer}
                </p>
              </article>
            ))}
          </div>

          {/* Verified Local Review Spotlight */}
          <div className="mt-10 rounded-2xl border border-slate-200 bg-brand-navy p-6 text-white sm:p-8">
            <p className="text-xs font-extrabold uppercase tracking-wider text-brand-gold">
              Verified Monmouth County Customer Review
            </p>
            <blockquote className="mt-3 text-base font-semibold leading-relaxed sm:text-lg">
              &ldquo;{VERIFIED_REVIEWS[0].quote}&rdquo;
            </blockquote>
            <cite className="mt-3 block text-sm font-bold not-italic text-brand-gold-light">
              &mdash; {VERIFIED_REVIEWS[0].author}
            </cite>
          </div>

          {/* Nearby Towns */}
          {nearbyLocations.length > 0 && (
            <div className="mt-10">
              <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-500">
                Nearby Monmouth County Towns We Also Serve
              </h3>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {nearbyLocations.map((near) => (
                  <Link
                    key={near.slug}
                    href={`/service-areas/${near.slug}/`}
                    className="rounded-full border border-slate-200 bg-white px-4 py-1.5 text-sm font-bold text-brand-navy transition hover:border-brand-red hover:text-brand-red"
                  >
                    {near.displayLabel}
                  </Link>
                ))}
                <Link
                  href="/service-areas/monmouth-county-nj/"
                  className="rounded-full border border-brand-red/30 bg-brand-red-soft px-4 py-1.5 text-sm font-bold text-brand-red hover:bg-brand-red hover:text-white"
                >
                  All 37 Monmouth County Towns &rarr;
                </Link>
              </div>
            </div>
          )}

          <div className="mt-10">
            <OfferCouponBanner cityLabel={loc.displayLabel} />
          </div>
        </div>
      </section>
    </>
  );
}
