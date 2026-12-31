import type { Metadata } from "next";
import Link from "next/link";
import { AlertTriangle, MapPin, ShieldCheck, Clock, Phone } from "lucide-react";
import { BUSINESS, absoluteUrl } from "@/config/business";
import { VERIFIED_REVIEWS } from "@/data/reviews";
import { buildBreadcrumbNode, buildOrganizationNode, buildWebSiteNode, ORG_ID, WEBSITE_ID } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { TwoStepLeadForm } from "@/components/TwoStepLeadForm";
import { TrackedPhone } from "@/components/TrackedPhone";
import { OptimizedPhoto } from "@/components/OptimizedPhoto";

export const metadata: Metadata = {
  title: "Contact Ed The Plumber LLC | 24/7 Monmouth County, NJ Dispatch",
  description:
    "Contact Ed The Plumber LLC in Monmouth County, NJ (NJ Lic. #1364700). Call (732) 796-8722 for 24-hour emergency plumbing or request a free on-site diagnosis and 15% OFF new customer offer.",
  alternates: { canonical: absoluteUrl("/contact/") },
};

export default function ContactPage() {
  const url = absoluteUrl("/contact/");
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      buildWebSiteNode(),
      buildOrganizationNode(),
      {
        "@type": "ContactPage",
        "@id": `${url}#webpage`,
        url,
        name: "Contact Ed The Plumber LLC — Monmouth County, NJ",
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": ORG_ID },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        inLanguage: "en-US",
      },
      buildBreadcrumbNode(`${url}#breadcrumb`, [
        { name: "Home", path: "/" },
        { name: "Contact", path: "/contact/" },
      ]),
    ],
  };

  const contactReviews = VERIFIED_REVIEWS.filter(
    (r) => r.id === "maryann-cartmann" || r.id === "john-chambers",
  );

  return (
    <>
      <JsonLd data={schema} />

      <section className="bg-gradient-to-br from-brand-navy-deep via-brand-navy to-[#3c1016] py-14 text-white">
        <div className="mx-auto max-w-6xl px-4">
          <nav aria-label="Breadcrumb" className="mb-4 text-xs font-semibold text-slate-300">
            <Link href="/" className="hover:text-brand-gold">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-brand-gold">Contact</span>
          </nav>
          <h1 className="text-3xl font-extrabold sm:text-4xl lg:text-5xl">Contact Ed The Plumber LLC</h1>
          <p className="mt-4 max-w-2xl text-base text-slate-200 sm:text-lg">
            Need help with drains, a water heater, leaks, or a remodel in Monmouth County and surrounding counties?
            Call <strong className="text-brand-gold">{BUSINESS.phoneDisplay}</strong> or request your free diagnosis
            below.
          </p>
        </div>
      </section>

      <section className="py-14">
        <div className="mx-auto max-w-6xl px-4">
          {/* Emergency Call Notice */}
          <div className="mb-8 flex items-start gap-3 rounded-xl border border-brand-red/30 border-l-4 border-l-brand-red bg-brand-red-soft p-4 text-sm text-slate-800">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-brand-red" aria-hidden="true" />
            <p>
              <strong className="text-brand-red-dark">Need 24-Hour Emergency Plumbing Service?</strong> Please call{" "}
              <TrackedPhone location="contact-emergency-banner" className="font-extrabold text-brand-red underline" />{" "}
              directly instead of sending an email or form message.
            </p>
          </div>

          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            <TwoStepLeadForm
              sourceLabel="contact-page"
              formTitle="Schedule Your Free On-Site Diagnosis"
              formSubtitle="15% OFF all new customers • Fast Monmouth County dispatch"
            />

            <div className="space-y-6">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="text-xl font-extrabold text-brand-navy">Direct Dispatch &amp; Credentials</h2>
                <ul className="mt-5 space-y-4 text-sm">
                  <li className="flex items-start gap-3 border-b border-slate-100 pb-4">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-brand-red" aria-hidden="true" />
                    <div>
                      <span className="block text-xs font-bold uppercase tracking-wide text-slate-500">
                        24-Hour Phone Dispatch
                      </span>
                      <TrackedPhone
                        location="contact-info-card"
                        className="text-lg font-extrabold text-brand-navy hover:text-brand-red"
                      />
                    </div>
                  </li>
                  <li className="flex items-start gap-3 border-b border-slate-100 pb-4">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-red" aria-hidden="true" />
                    <div>
                      <span className="block text-xs font-bold uppercase tracking-wide text-slate-500">Service Area</span>
                      <span className="font-bold text-slate-800">{BUSINESS.serviceAreaFull}</span>
                    </div>
                  </li>
                  <li className="flex items-start gap-3 border-b border-slate-100 pb-4">
                    <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand-red" aria-hidden="true" />
                    <div>
                      <span className="block text-xs font-bold uppercase tracking-wide text-slate-500">NJ License</span>
                      <span className="font-bold text-slate-800">
                        {BUSINESS.licenseFull} ({BUSINESS.insuredText})
                      </span>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-brand-red" aria-hidden="true" />
                    <div>
                      <span className="block text-xs font-bold uppercase tracking-wide text-slate-500">Hours</span>
                      <span className="font-bold text-slate-800">{BUSINESS.hours.emergency}</span>
                    </div>
                  </li>
                </ul>

                <div className="mt-6 flex flex-wrap gap-2">
                  <a
                    href={BUSINESS.socials.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-brand-red px-4 py-2 text-xs font-bold text-white hover:bg-brand-red-dark"
                  >
                    Facebook
                  </a>
                  <a
                    href={BUSINESS.socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-brand-red px-4 py-2 text-xs font-bold text-white hover:bg-brand-red-dark"
                  >
                    Instagram
                  </a>
                  <a
                    href={BUSINESS.socials.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-brand-red px-4 py-2 text-xs font-bold text-white hover:bg-brand-red-dark"
                  >
                    YouTube
                  </a>
                </div>
              </div>

              <div className="flex justify-center rounded-2xl border border-slate-200 bg-slate-50 p-6">
                <picture>
                  <source srcSet={BUSINESS.brandAssets.logoWebp} type="image/webp" />
                  <img
                    src={BUSINESS.brandAssets.logoPng}
                    alt="Ed The Plumber LLC official shield emblem"
                    width={600}
                    height={659}
                    loading="lazy"
                    decoding="async"
                    className="w-44 drop-shadow-md"
                  />
                </picture>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Page Reviews & Real Installation Photos */}
      <section className="bg-slate-50 py-14">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-2xl font-extrabold text-brand-navy">Recent Projects &amp; Verified Reviews</h2>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            {contactReviews.map((rev) => (
              <article key={rev.id} className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="text-sm tracking-widest text-brand-gold" aria-hidden="true">
                  &#9733;&#9733;&#9733;&#9733;&#9733;
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-700">&ldquo;{rev.quote}&rdquo;</p>
                <p className="mt-4 text-sm font-extrabold text-brand-navy">&mdash; {rev.author}</p>
              </article>
            ))}
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            <OptimizedPhoto
              imageKey="under-sink-plumbing"
              showCaption
              caption="Clean Under-Sink Drain P-Trap & Copper Shutoff Valves"
              imgClassName="aspect-[4/3] w-full object-cover"
            />
            <OptimizedPhoto
              imageKey="farmhouse-sink"
              showCaption
              caption="Kitchen Addition & Farmhouse Sink Installation"
              imgClassName="aspect-[4/3] w-full object-cover"
            />
          </div>
        </div>
      </section>
    </>
  );
}
