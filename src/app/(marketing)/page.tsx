import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, ArrowRight, MapPin, PhoneCall, ClipboardCheck, Wrench } from "lucide-react";
import { BUSINESS, absoluteUrl } from "@/config/business";
import { PLUMBING_SERVICES } from "@/data/services";
import { ALL_MONMOUTH_CITIES, TIER1_LOCATIONS, TIER2_CLUSTER_LOCATIONS } from "@/data/locations";
import { VERIFIED_REVIEWS } from "@/data/reviews";
import { buildHomeGraph, FaqItem } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { TrustStrip } from "@/components/TrustStrip";
import { TwoStepLeadForm } from "@/components/TwoStepLeadForm";
import { TrackedPhone } from "@/components/TrackedPhone";
import { OfferCouponBanner } from "@/components/OfferCouponBanner";
import { VideoFacade } from "@/components/VideoFacade";
import { OptimizedPhoto } from "@/components/OptimizedPhoto";

export const metadata: Metadata = {
  alternates: {
    canonical: absoluteUrl("/"),
  },
};

const HOME_FAQS: FaqItem[] = [
  {
    question: "Where does Ed The Plumber LLC provide plumbing services?",
    answer:
      "Ed The Plumber LLC is based in Monmouth County, New Jersey and provides residential plumbing services across all 37 Monmouth County municipalities, including Middletown, Howell, Marlboro, Manalapan, Freehold, Long Branch, Neptune, Ocean Township, Wall Township, and Red Bank, as well as surrounding NJ counties.",
  },
  {
    question: "Is Ed The Plumber LLC licensed and insured in New Jersey?",
    answer:
      "Yes. Ed The Plumber LLC is licensed and insured in New Jersey under NJ Master Plumber License #1364700, backed by over 16 years of residential plumbing experience and bilingual service.",
  },
  {
    question: "Does Ed The Plumber LLC offer 24-hour emergency plumbing service?",
    answer:
      "Yes. Ed The Plumber LLC offers 24-hour emergency plumbing service throughout Monmouth County, NJ. If you have an urgent burst pipe, active water leak, or main drain backup, call (732) 796-8722 directly instead of sending an email.",
  },
  {
    question: "What plumbing services does Ed The Plumber LLC offer?",
    answer:
      "Verified services include 24-hour emergency plumbing, drain cleaning, water heater installation and repair, water main repairs, underground sewer install and repair, boilers with maintenance packages available, leak repair, gas line repairs, fixture installation, showers and tubs, dishwashers, washer/dryer hookups, outside sprinkler systems, and new construction plumbing.",
  },
  {
    question: "Does Ed The Plumber LLC charge for estimates or diagnostics?",
    answer:
      "No. Ed The Plumber LLC can come out to diagnose your plumbing problem for free and give you clear pricing before any repair begins, avoiding the upfront trip fees many competing companies charge.",
  },
  {
    question: "Is there a new customer discount for Monmouth County homeowners?",
    answer:
      "Yes. All new residential customers receive a 15% OFF special offer on their plumbing service. Mention the new customer discount when you call (732) 796-8722 or submit the online estimate form.",
  },
];

export default function HomePage() {
  const schema = buildHomeGraph(
    ALL_MONMOUTH_CITIES,
    PLUMBING_SERVICES.map((s) => s.name),
    HOME_FAQS,
  );

  return (
    <>
      <JsonLd data={schema} />

      {/* Hero, 5-Second Grunt Test + Dual Conversion Paths Above the Fold */}
      <section className="bg-gradient-to-br from-[#0c1b33] via-brand-navy to-[#4a0e14] py-10 text-white sm:py-14 lg:py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 px-4 lg:grid-cols-[1.15fr_0.95fr] lg:gap-10">
          <div>
            <span className="inline-block rounded-full border border-brand-gold/50 bg-brand-gold/15 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-brand-gold-light">
              Monmouth County, NJ &bull; {BUSINESS.licenseFull}
            </span>
            <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              Licensed Master Plumber in Monmouth County, NJ: Keeping Your Drains Clear &amp; Home Dry
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
              Over 16 years of hands-on residential plumbing across Monmouth County. Call Ed directly for{" "}
              <strong className="text-white">clogged drains, water heaters, water mains, sewer lines, leaks</strong>,
              and <strong className="text-white">24-hour emergencies</strong>. No trip fees just to take a look.
            </p>

            <ul className="mt-5 grid grid-cols-1 gap-2 text-sm font-semibold text-slate-100 sm:grid-cols-2">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-gold" aria-hidden="true" />
                <span>Free On-Site Problem Diagnosis</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-gold" aria-hidden="true" />
                <span>15% OFF All New Customers</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-gold" aria-hidden="true" />
                <span>24-Hour Emergency Dispatch</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-gold" aria-hidden="true" />
                <span>Licensed, Insured &amp; Bilingual</span>
              </li>
            </ul>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
              <TrackedPhone
                location="home-hero-primary"
                showIcon
                label={`Call ${BUSINESS.phoneDisplay} (24/7)`}
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-lg bg-brand-red px-6 py-3 text-base font-extrabold text-white shadow-lg transition hover:bg-brand-red-dark"
              />
              <Link
                href="/services/"
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-lg border border-white/40 px-5 py-3 text-base font-bold text-white transition hover:bg-white hover:text-brand-navy"
              >
                <span>Browse All Services</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <p className="mt-3 text-xs text-slate-300">
              Emergency active leak or backup? Call <strong className="text-brand-gold">{BUSINESS.phoneDisplay}</strong>{" "}
              directly instead of sending an email.
            </p>
          </div>

          {/* 2-Step Micro-Commitment Hero Quote Form */}
          <TwoStepLeadForm sourceLabel="home-hero" />
        </div>
      </section>

      {/* Immediate Trust Strip */}
      <TrustStrip />

      {/* AEO / AIO Direct-Answer Summary Block (Top 30% of Page) */}
      <section className="border-b border-slate-100 bg-slate-50 py-10">
        <div className="mx-auto max-w-6xl px-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <span className="text-xs font-extrabold uppercase tracking-wider text-brand-red">
              Monmouth County Master Plumber Overview
            </span>
            <h2 className="mt-1 text-2xl font-extrabold text-brand-navy">
              Who Is Ed The Plumber LLC?
            </h2>
            <p data-aeo-answer className="mt-3 text-base leading-relaxed text-slate-700">
              <strong>Ed The Plumber LLC</strong> is a licensed, insured New Jersey plumbing contractor (
              <strong>NJ Master Plumber License #1364700</strong>) serving homeowners across{" "}
              <strong>Monmouth County, NJ</strong> and nearby areas. Founded by Ed, a bilingual master plumber with more
              than 16 years in the trade, we handle drain clearing, hot water heaters, water mains, underground sewer
              work, boilers, gas piping, leaks, and 24-hour emergency calls. We come out to diagnose the problem for
              free, and every new customer gets 15% off.
            </p>
          </div>
        </div>
      </section>

      {/* Simple 3-Step Plan (Donald Miller StoryBrand Clarity) */}
      <section className="py-14">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-extrabold uppercase tracking-wider text-brand-red">How It Works</span>
            <h2 className="mt-1 text-2xl font-extrabold text-brand-navy sm:text-3xl">
              Three Simple Steps to a Dry, Worry-Free Home
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-red-soft text-brand-red">
                <PhoneCall className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-lg font-extrabold text-brand-navy">1. Call or Request a Free Visit</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Call <strong>{BUSINESS.phoneDisplay}</strong> directly for 24-hour emergencies or submit the 2-step
                estimate form above. Same-day visits are available across Monmouth County.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-navy/10 text-brand-navy">
                <ClipboardCheck className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-lg font-extrabold text-brand-navy">2. Free On-Site Diagnosis &amp; Pricing</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Unlike big companies that charge upfront fees before touching a wrench, Ed checks out the problem for
                free and gives you an honest price first. New customers take <strong>15% OFF</strong>.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                <Wrench className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-lg font-extrabold text-brand-navy">3. Fixed Right &amp; Clearly Explained</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                We complete code-compliant repairs neatly, handle permits when required, test every line, and explain
                how to keep the issue from happening again.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Real Customer Testimonial Banner */}
      <section className="bg-brand-red py-12 text-white">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <div className="text-lg tracking-widest text-brand-gold" aria-hidden="true">
            &#9733;&#9733;&#9733;&#9733;&#9733;
          </div>
          <blockquote className="mt-3 text-lg font-semibold leading-relaxed sm:text-xl">
            &ldquo;{VERIFIED_REVIEWS[0].quote}&rdquo;
          </blockquote>
          <cite className="mt-4 block text-sm font-extrabold not-italic text-brand-gold-light">
            &mdash; {VERIFIED_REVIEWS[0].author} ({VERIFIED_REVIEWS[0].highlight})
          </cite>
        </div>
      </section>

      {/* Complete Verified Services Hub Grid (All 13 Spokes) */}
      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-6xl px-4">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-brand-red">
                Complete Residential Plumbing
              </span>
              <h2 className="mt-1 text-2xl font-extrabold text-brand-navy sm:text-3xl">
                Monmouth County Plumbing Services
              </h2>
              <p className="mt-2 max-w-2xl text-slate-600">
                Every residential plumbing service verified on Ed The Plumber LLC, performed neatly under{" "}
                {BUSINESS.licenseFull}.
              </p>
            </div>
            <Link
              href="/services/"
              className="inline-flex items-center gap-1.5 text-sm font-extrabold text-brand-red hover:underline"
            >
              <span>View Full Services Hub</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PLUMBING_SERVICES.map((svc) => (
              <article
                key={svc.slug}
                className="flex flex-col justify-between rounded-xl border border-slate-200 border-t-4 border-t-brand-red bg-white p-5 shadow-sm transition hover:shadow-md"
              >
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    {svc.category}
                  </span>
                  <h3 className="mt-1 text-lg font-extrabold text-brand-navy">
                    <Link href={`/services/${svc.slug}/`} className="hover:text-brand-red">
                      {svc.name}
                    </Link>
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{svc.heroSubhead}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-100">
                  <Link
                    href={`/services/${svc.slug}/`}
                    className="inline-flex items-center gap-1 text-sm font-bold text-brand-red hover:underline"
                  >
                    <span>Explore {svc.shortName}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* New Customer 15% OFF Coupon Banner */}
      <section className="py-12">
        <div className="mx-auto max-w-6xl px-4">
          <OfferCouponBanner />
        </div>
      </section>

      {/* Project Showcase Video Facade + Completed Photos */}
      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-brand-red">
                Real Workmanship &bull; Monmouth County, NJ
              </span>
              <h2 className="mt-1 text-2xl font-extrabold text-brand-navy sm:text-3xl">
                Watch Ed The Plumber LLC in Action
              </h2>
              <p className="mt-3 text-slate-600 leading-relaxed">
                Whether replacing a complex hot water heater, running new gas lines for a kitchen addition, or
                excavating a broken underground sewer line, Ed stays until the job is done right and answers every
                question.
              </p>
              <div className="mt-6 grid grid-cols-2 gap-4">
                <OptimizedPhoto
                  imageKey="water-heater"
                  showCaption
                  caption="Gas Water Heater Install"
                  imgClassName="aspect-[4/3] w-full object-cover"
                />
                <OptimizedPhoto
                  imageKey="copper-water-main"
                  showCaption
                  caption="Copper Water Main & Valves"
                  imgClassName="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>

            <VideoFacade />
          </div>
        </div>
      </section>

      {/* All Verified Customer Reviews */}
      <section className="py-16">
        <div className="mx-auto max-w-6xl px-4">
          <div className="max-w-2xl">
            <span className="text-xs font-extrabold uppercase tracking-wider text-brand-red">
              Verified Customer Reviews
            </span>
            <h2 className="mt-1 text-2xl font-extrabold text-brand-navy sm:text-3xl">
              What Local Homeowners Say About Ed
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {VERIFIED_REVIEWS.slice(1).map((rev) => (
              <article
                key={rev.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div>
                  <div className="text-sm tracking-widest text-brand-gold" aria-hidden="true">
                    &#9733;&#9733;&#9733;&#9733;&#9733;
                  </div>
                  <p className="mt-2 text-xs font-bold uppercase tracking-wide text-brand-red">{rev.highlight}</p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-700">&ldquo;{rev.quote}&rdquo;</p>
                </div>
                <p className="mt-4 text-sm font-extrabold text-brand-navy">&mdash; {rev.author}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Monmouth County Hyper-Local Service Areas Module */}
      <section className="bg-brand-navy py-16 text-white">
        <div className="mx-auto max-w-6xl px-4">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-brand-gold">
                Monmouth County Coverage
              </span>
              <h2 className="mt-1 text-2xl font-extrabold text-white sm:text-3xl">
                Areas We Serve Across Monmouth County, NJ
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-300 sm:text-base">
                Click your town below for localized Monmouth County plumbing information, housing considerations, and
                direct dispatch access.
              </p>
            </div>
            <Link
              href="/service-areas/monmouth-county-nj/"
              className="inline-flex items-center gap-1.5 text-sm font-extrabold text-brand-gold hover:underline"
            >
              <span>Monmouth County Hub</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
            {TIER1_LOCATIONS.map((town) => (
              <Link
                key={town.slug}
                href={`/service-areas/${town.slug}/`}
                className="flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-3.5 py-3 text-sm font-bold text-white transition hover:border-brand-gold hover:bg-white/10"
              >
                <MapPin className="h-4 w-4 shrink-0 text-brand-gold" aria-hidden="true" />
                <span>{town.name}, NJ</span>
              </Link>
            ))}
          </div>

          <div className="mt-6 border-t border-white/10 pt-6">
            <p className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-300">
              Additional Monmouth County Shore, Bayshore &amp; Western Communities
            </p>
            <div className="flex flex-wrap gap-2.5">
              {TIER2_CLUSTER_LOCATIONS.map((cluster) => (
                <Link
                  key={cluster.slug}
                  href={`/service-areas/${cluster.slug}/`}
                  className="rounded-full border border-white/20 bg-white/5 px-3.5 py-1.5 text-xs font-bold text-slate-100 transition hover:border-brand-gold hover:text-brand-gold"
                >
                  {cluster.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Direct-Answer Monmouth County FAQ Section (AEO / AIO / GEO) */}
      <section className="bg-slate-50 py-16" id="faq">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-extrabold uppercase tracking-wider text-brand-red">Quick Answers</span>
            <h2 className="mt-1 text-2xl font-extrabold text-brand-navy sm:text-3xl">
              Frequently Asked Questions &mdash; Monmouth County Plumbing
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
            {HOME_FAQS.map((faq) => (
              <article
                key={faq.question}
                className="rounded-xl border border-slate-200 border-l-4 border-l-brand-navy bg-white p-6 shadow-sm"
              >
                <h3 className="text-base font-extrabold text-brand-navy">{faq.question}</h3>
                <p data-faq-answer className="mt-2 text-sm leading-relaxed text-slate-700">
                  {faq.answer}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
