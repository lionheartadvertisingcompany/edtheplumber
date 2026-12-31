import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, Award, Languages, Clock, CheckCircle2 } from "lucide-react";
import { BUSINESS, absoluteUrl } from "@/config/business";
import { PLUMBING_SERVICES } from "@/data/services";
import { VERIFIED_REVIEWS } from "@/data/reviews";
import { ALL_OPTIMIZED_IMAGES } from "@/data/images";
import { buildBreadcrumbNode, buildOrganizationNode, buildWebSiteNode, ORG_ID, WEBSITE_ID } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { OptimizedPhoto } from "@/components/OptimizedPhoto";
import { OfferCouponBanner } from "@/components/OfferCouponBanner";
import { TrackedPhone } from "@/components/TrackedPhone";

export const metadata: Metadata = {
  title: "About Ed The Plumber LLC | NJ Master Plumber #1364700 in Monmouth County",
  description:
    "Meet Ed—founder of Ed The Plumber LLC in Monmouth County, NJ. Over 16 years experience, NJ Master Plumber License #1364700, bilingual service, free on-site diagnostics, and 24-hour emergency plumbing.",
  alternates: { canonical: absoluteUrl("/about/") },
};

export default function AboutPage() {
  const url = absoluteUrl("/about/");
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      buildWebSiteNode(),
      buildOrganizationNode(),
      {
        "@type": "AboutPage",
        "@id": `${url}#webpage`,
        url,
        name: "About Ed The Plumber LLC — Monmouth County, NJ",
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": ORG_ID },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        inLanguage: "en-US",
      },
      buildBreadcrumbNode(`${url}#breadcrumb`, [
        { name: "Home", path: "/" },
        { name: "About Us", path: "/about/" },
      ]),
    ],
  };

  const oliverReview = VERIFIED_REVIEWS.find((r) => r.id === "oliver-hartman")!;

  return (
    <>
      <JsonLd data={schema} />

      <section className="bg-gradient-to-br from-brand-navy-deep via-brand-navy to-[#3c1016] py-14 text-white">
        <div className="mx-auto max-w-6xl px-4">
          <nav aria-label="Breadcrumb" className="mb-4 text-xs font-semibold text-slate-300">
            <Link href="/" className="hover:text-brand-gold">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-brand-gold">About Us</span>
          </nav>
          <h1 className="text-3xl font-extrabold sm:text-4xl lg:text-5xl">About Ed The Plumber LLC</h1>
          <p data-aeo-answer className="mt-4 max-w-3xl text-base leading-relaxed text-slate-200 sm:text-lg">
            Ed The Plumber LLC is a local Monmouth County, New Jersey plumbing business run by Master Plumber Ed (
            <strong className="text-white">{BUSINESS.licenseFull}</strong>). We focus on tough drain clogs, leaks, hot
            water heaters, boilers, gas lines, and 24-hour emergency calls without charging homeowners a dime just to
            diagnose what is wrong.
          </p>
        </div>
      </section>

      {/* Founder Story & E-E-A-T Credentials */}
      <section className="py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 lg:grid-cols-2">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-brand-red">Our Story</span>
            <h2 className="mt-1 text-2xl font-extrabold text-brand-navy sm:text-3xl">
              Straight-Talking Master Plumber Service Built on Trust
            </h2>
            <p className="mt-4 leading-relaxed text-slate-700">
              Ed started Ed The Plumber LLC with a straightforward goal: do clean residential plumbing work at a fair
              price and treat every homeowner like a neighbor. With more than 16 years in the trade and NJ Master
              Plumber License #1364700, Ed built his reputation on honest diagnostics, neat job sites, and showing up
              when he says he will.
            </p>
            <p className="mt-4 leading-relaxed text-slate-700">
              Ed got into plumbing young because he liked figuring out how water systems work and fixing tough problems
              other crews walk away from. Over the years, stubborn drains, tricky water heater swaps, underground sewer
              repairs, and permitted remodels became his bread and butter across Monmouth County.
            </p>
            <p className="mt-4 leading-relaxed text-slate-700">
              You get clear answers before any wrench turns, zero surprise trip fees, bilingual service, and clean work
              done to New Jersey code from demo and permits to the final water test.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 p-3 text-sm font-bold text-brand-navy">
                <ShieldCheck className="h-5 w-5 shrink-0 text-brand-red" aria-hidden="true" />
                <span>{BUSINESS.licenseShort}</span>
              </div>
              <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 p-3 text-sm font-bold text-brand-navy">
                <Award className="h-5 w-5 shrink-0 text-brand-red" aria-hidden="true" />
                <span>16+ Years Experience</span>
              </div>
              <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 p-3 text-sm font-bold text-brand-navy">
                <Languages className="h-5 w-5 shrink-0 text-brand-red" aria-hidden="true" />
                <span>Bilingual Service</span>
              </div>
              <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 p-3 text-sm font-bold text-brand-navy">
                <Clock className="h-5 w-5 shrink-0 text-brand-red" aria-hidden="true" />
                <span>24-Hour Emergency</span>
              </div>
            </div>
          </div>

          <OptimizedPhoto
            imageKey="underground-sewer"
            showCaption
            caption="Underground Schedule 40 PVC residential sewer line installation by Ed The Plumber LLC."
            imgClassName="max-h-[520px] w-full object-cover object-[center_65%]"
          />
        </div>
      </section>

      {/* Oliver Hartman Spotlight */}
      <section className="bg-brand-navy py-12 text-white">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <div className="text-lg tracking-widest text-brand-gold" aria-hidden="true">
            &#9733;&#9733;&#9733;&#9733;&#9733;
          </div>
          <blockquote className="mt-3 text-lg font-semibold leading-relaxed sm:text-xl">
            &ldquo;{oliverReview.quote}&rdquo;
          </blockquote>
          <cite className="mt-4 block text-sm font-extrabold not-italic text-brand-gold">
            &mdash; {oliverReview.author}
          </cite>
        </div>
      </section>

      {/* Complete Verified Services Checklist */}
      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-6xl px-4">
          <div className="max-w-2xl">
            <span className="text-xs font-extrabold uppercase tracking-wider text-brand-red">Services</span>
            <h2 className="mt-1 text-2xl font-extrabold text-brand-navy sm:text-3xl">
              Complete List of Monmouth County Plumbing Services
            </h2>
            <p className="mt-2 text-slate-600">
              Click any service below for details, homeowner guides, and Monmouth County FAQs.
            </p>
          </div>
          <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {PLUMBING_SERVICES.map((svc) => (
              <li key={svc.slug}>
                <Link
                  href={`/services/${svc.slug}/`}
                  className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm font-bold text-brand-navy shadow-sm transition hover:border-brand-red hover:text-brand-red"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-red" aria-hidden="true" />
                  <span>{svc.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Work Photo Gallery */}
      <section className="py-16">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-extrabold uppercase tracking-wider text-brand-red">Portfolio</span>
            <h2 className="mt-1 text-2xl font-extrabold text-brand-navy sm:text-3xl">
              Recent Plumbing Work Around Monmouth County
            </h2>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {ALL_OPTIMIZED_IMAGES.slice(0, 6).map((img) => (
              <OptimizedPhoto
                key={img.key}
                imageKey={img.key}
                showCaption
                caption={img.town}
                imgClassName="aspect-[4/3] w-full object-cover"
              />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-12">
        <div className="mx-auto max-w-6xl px-4">
          <OfferCouponBanner ctaHref="/contact/#quote-form" />
          <div className="mt-8 text-center">
            <TrackedPhone
              location="about-bottom-cta"
              showIcon
              label={`Call ${BUSINESS.phoneDisplay} Today`}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-brand-red px-6 py-3 text-base font-extrabold text-white shadow-md hover:bg-brand-red-dark"
            />
          </div>
        </div>
      </section>
    </>
  );
}
