import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BUSINESS, absoluteUrl } from "@/config/business";
import { PLUMBING_SERVICES } from "@/data/services";
import { buildBreadcrumbNode, buildOrganizationNode, buildWebSiteNode, ORG_ID, WEBSITE_ID } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { OfferCouponBanner } from "@/components/OfferCouponBanner";
import { TrackedPhone } from "@/components/TrackedPhone";

export const metadata: Metadata = {
  title: "Plumbing Services in Monmouth County, NJ | Ed The Plumber LLC (Lic. #1364700)",
  description:
    "Explore all residential plumbing services by Ed The Plumber LLC in Monmouth County, NJ: 24-hour emergencies, drain cleaning, water heaters, water mains, underground sewers, boilers, gas lines, leaks & remodels.",
  alternates: { canonical: absoluteUrl("/services/") },
};

const CATEGORIES = [
  "Emergency & Drains",
  "Water & Sewer",
  "Heating & Gas",
  "Fixtures & Remodels",
] as const;

export default function ServicesHubPage() {
  const url = absoluteUrl("/services/");
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      buildWebSiteNode(),
      buildOrganizationNode([], PLUMBING_SERVICES.map((s) => s.name)),
      {
        "@type": "CollectionPage",
        "@id": `${url}#webpage`,
        url,
        name: "Plumbing Services in Monmouth County, NJ | Ed The Plumber LLC",
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": ORG_ID },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        inLanguage: "en-US",
      },
      buildBreadcrumbNode(`${url}#breadcrumb`, [
        { name: "Home", path: "/" },
        { name: "Services", path: "/services/" },
      ]),
    ],
  };

  return (
    <>
      <JsonLd data={schema} />

      <section className="bg-gradient-to-br from-brand-navy-deep via-brand-navy to-[#3c1016] py-14 text-white">
        <div className="mx-auto max-w-6xl px-4">
          <nav aria-label="Breadcrumb" className="mb-4 text-xs font-semibold text-slate-300">
            <Link href="/" className="hover:text-brand-gold">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-brand-gold">Services</span>
          </nav>
          <h1 className="text-3xl font-extrabold sm:text-4xl lg:text-5xl">
            Residential Plumbing Services in Monmouth County, NJ
          </h1>
          <p data-aeo-answer className="mt-4 max-w-3xl text-base leading-relaxed text-slate-200 sm:text-lg">
            Ed The Plumber LLC ({BUSINESS.licenseFull}) provides 13 specialized residential plumbing services across
            Monmouth County, New Jersey, including 24-hour emergency service, free on-site diagnostics, and 15% OFF for
            all new customers.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <TrackedPhone
              location="services-hub-hero"
              showIcon
              label={`Call ${BUSINESS.phoneDisplay} (24/7)`}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-brand-red px-5 py-3 text-sm font-extrabold text-white hover:bg-brand-red-dark"
            />
            <Link
              href="/contact/"
              className="inline-flex min-h-[48px] items-center rounded-lg border border-white/40 px-5 py-3 text-sm font-bold text-white hover:bg-white hover:text-brand-navy"
            >
              Request Free Estimate
            </Link>
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="mx-auto max-w-6xl space-y-12 px-4">
          {CATEGORIES.map((category) => {
            const list = PLUMBING_SERVICES.filter((s) => s.category === category);
            return (
              <div key={category}>
                <h2 className="border-b border-slate-200 pb-2 text-2xl font-extrabold text-brand-navy">{category}</h2>
                <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {list.map((svc) => (
                    <article
                      key={svc.slug}
                      className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-brand-red/40 hover:shadow-md"
                    >
                      <div>
                        <h3 className="text-lg font-extrabold text-brand-navy">
                          <Link href={`/services/${svc.slug}/`} className="hover:text-brand-red">
                            {svc.name}
                          </Link>
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-slate-600">{svc.heroSubhead}</p>
                      </div>
                      <Link
                        href={`/services/${svc.slug}/`}
                        className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-brand-red hover:underline"
                      >
                        <span>View Service Details &amp; FAQ</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </article>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="bg-slate-50 py-12">
        <div className="mx-auto max-w-6xl px-4">
          <OfferCouponBanner ctaHref="/contact/#quote-form" />
        </div>
      </section>
    </>
  );
}
