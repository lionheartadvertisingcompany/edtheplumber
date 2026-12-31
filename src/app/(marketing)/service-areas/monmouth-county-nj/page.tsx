import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, ArrowRight, Waves, Home, Landmark } from "lucide-react";
import { BUSINESS, absoluteUrl } from "@/config/business";
import { ALL_MONMOUTH_CITIES, TIER1_LOCATIONS, TIER2_CLUSTER_LOCATIONS } from "@/data/locations";
import { PLUMBING_SERVICES } from "@/data/services";
import { buildBreadcrumbNode, buildOrganizationNode, buildWebSiteNode, ORG_ID, WEBSITE_ID } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { OfferCouponBanner } from "@/components/OfferCouponBanner";
import { TrackedPhone } from "@/components/TrackedPhone";

export const metadata: Metadata = {
  title: "Monmouth County, NJ Plumbing Service Areas (All 37 Towns) | Ed The Plumber LLC",
  description:
    "Ed The Plumber LLC (NJ Master Plumber Lic. #1364700) serves all 37 Monmouth County, NJ towns, from Middletown, Freehold & Marlboro to Long Branch, Red Bank, Wall & Manasquan. 24-hour emergency service & free diagnostics.",
  alternates: { canonical: absoluteUrl("/service-areas/monmouth-county-nj/") },
};

export default function MonmouthCountyHubPage() {
  const url = absoluteUrl("/service-areas/monmouth-county-nj/");
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      buildWebSiteNode(),
      buildOrganizationNode(ALL_MONMOUTH_CITIES, PLUMBING_SERVICES.map((s) => s.name)),
      {
        "@type": "CollectionPage",
        "@id": `${url}#webpage`,
        url,
        name: "Monmouth County, NJ Plumbing Service Areas | Ed The Plumber LLC",
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": ORG_ID },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        inLanguage: "en-US",
      },
      buildBreadcrumbNode(`${url}#breadcrumb`, [
        { name: "Home", path: "/" },
        { name: "Monmouth County Service Areas", path: "/service-areas/monmouth-county-nj/" },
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
            <span className="text-brand-gold">Monmouth County, NJ</span>
          </nav>
          <span className="inline-block rounded-full border border-brand-gold/50 bg-brand-gold/15 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-brand-gold-light">
            All 37 Monmouth County Municipalities Covered
          </span>
          <h1 className="mt-3 text-3xl font-extrabold sm:text-4xl lg:text-5xl">
            Plumbing Service Areas Across Monmouth County, NJ
          </h1>
          <p data-aeo-answer className="mt-4 max-w-3xl text-base leading-relaxed text-slate-200 sm:text-lg">
            Ed The Plumber LLC ({BUSINESS.licenseFull}) provides residential drain cleaning, water heaters, water mains,
            underground sewers, boilers, gas lines, leak repairs, and 24-hour emergency plumbing across every coastal,
            suburban, and historic municipality in Monmouth County, New Jersey.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <TrackedPhone
              location="county-hub-hero"
              showIcon
              label={`Call ${BUSINESS.phoneDisplay} (24/7)`}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-brand-red px-5 py-3 text-sm font-extrabold text-white hover:bg-brand-red-dark"
            />
            <Link
              href="/contact/"
              className="inline-flex min-h-[48px] items-center rounded-lg border border-white/40 px-5 py-3 text-sm font-bold text-white hover:bg-white hover:text-brand-navy"
            >
              Request Free Diagnosis
            </Link>
          </div>
        </div>
      </section>

      {/* Regional Plumbing Profiles Across Monmouth County */}
      <section className="border-b border-slate-100 bg-slate-50 py-12">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 md:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <Waves className="h-6 w-6 text-brand-red" aria-hidden="true" />
            <h2 className="mt-3 text-lg font-extrabold text-brand-navy">Shore &amp; Coastal Boroughs</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Long Branch, Asbury Park, Belmar, Manasquan, Spring Lake, Rumson &amp; Highlands face salt-air valve
              corrosion, coastal humidity, high water tables, and seasonal home winterization needs.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <Home className="h-6 w-6 text-brand-red" aria-hidden="true" />
            <h2 className="mt-3 text-lg font-extrabold text-brand-navy">Western &amp; Suburban Townships</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Marlboro, Manalapan, Howell, Freehold, Colts Neck &amp; Millstone deal with mineral-heavy water affecting
              water heaters, multi-bath sizing demands, outside sprinklers, and hard inland freezes.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <Landmark className="h-6 w-6 text-brand-red" aria-hidden="true" />
            <h2 className="mt-3 text-lg font-extrabold text-brand-navy">Historic &amp; Bayshore Communities</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Red Bank, Freehold Borough, Ocean Grove, Keyport &amp; Matawan feature classic Victorians and mid-century
              homes requiring older boiler care, galvanized/cast-iron upgrades, and root-free sewers.
            </p>
          </div>
        </div>
      </section>

      {/* Tier 1 Dedicated Town Pages */}
      <section className="py-14">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-2xl font-extrabold text-brand-navy sm:text-3xl">
            Primary Monmouth County Service Areas (16 Dedicated Town Guides)
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {TIER1_LOCATIONS.map((town) => (
              <Link
                key={town.slug}
                href={`/service-areas/${town.slug}/`}
                className="group rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-brand-red hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-base font-extrabold text-brand-navy group-hover:text-brand-red">
                    <MapPin className="h-4 w-4 text-brand-red" aria-hidden="true" />
                    {town.name}, NJ
                  </span>
                  <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-brand-red" aria-hidden="true" />
                </div>
                <p className="mt-2 text-xs font-semibold text-slate-500">ZIPs: {town.postalCodes.join(", ")}</p>
                <p className="mt-1.5 text-xs text-slate-600 line-clamp-2">
                  {town.neighborhoods.slice(0, 4).join(", ")}
                </p>
              </Link>
            ))}
          </div>

          {/* Tier 2 Regional Hubs */}
          <h2 className="mt-14 text-2xl font-extrabold text-brand-navy sm:text-3xl">
            Additional Monmouth County Shore, Peninsula, Bayshore &amp; Western Towns
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
            {TIER2_CLUSTER_LOCATIONS.map((cluster) => (
              <Link
                key={cluster.slug}
                href={`/service-areas/${cluster.slug}/`}
                className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50 p-6 transition hover:border-brand-red hover:bg-white hover:shadow-md"
              >
                <div>
                  <h3 className="text-lg font-extrabold text-brand-navy group-hover:text-brand-red">
                    {cluster.name}
                  </h3>
                  <p className="mt-2 text-xs font-semibold text-slate-500">
                    ZIP Codes: {cluster.postalCodes.join(", ")}
                  </p>
                  <p className="mt-2 text-sm text-slate-600">{cluster.heroSubhead}</p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-brand-red">
                  View Local Plumbing Guide <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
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
