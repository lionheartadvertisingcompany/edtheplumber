"use client";

import React from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, ShieldCheck } from "lucide-react";
import { BUSINESS } from "@/config/business";
import { ALL_MONMOUTH_CITIES, WHITELISTED_CITIES } from "@/data/locations";
import { PaidLandingConfig } from "@/data/lp-configs";
import { TwoStepLeadForm } from "@/components/TwoStepLeadForm";
import { TrackedPhone } from "@/components/TrackedPhone";

const WHITELISTED_SERVICES = [
  "24/7 Emergency Plumber",
  "Emergency Plumber",
  "Drain Cleaning",
  "Drain Cleaning Specialist",
  "Clogged Drain Repair",
  "Water Heater Repair",
  "Water Heater Installation",
  "Water Heater Repair & Installation",
  "Tankless Water Heater Installation",
  "Sewer Line Repair",
  "Sewer & Water Main Repair",
  "Water Main Repair",
  "Boiler Repair",
  "Boiler & Gas Line Repair",
  "Gas Line Repair",
  "Leak Repair",
  "Burst Pipe Repair",
  "Licensed Plumber",
  "Licensed Master Plumber",
];

function matchWhitelist(raw: string | null, whitelist: string[], fallback: string): string {
  if (!raw) return fallback;
  const cleaned = raw.replace(/\+/g, " ").trim().toLowerCase();
  const found = whitelist.find((item) => item.toLowerCase() === cleaned);
  return found || fallback;
}

interface DynamicLpHeroProps {
  config: PaidLandingConfig;
}

/**
 * Whitelisted Dynamic Message Match for Google Ads, Bing Ads, and Meta/Facebook Ads.
 * Example: /lp/emergency-plumber-monmouth-county/?city=Howell&service=Water+Heater+Repair
 */
export function DynamicLpHero({ config }: DynamicLpHeroProps) {
  const searchParams = useSearchParams();
  const city = matchWhitelist(searchParams.get("city"), WHITELISTED_CITIES, "Monmouth County");
  const service = matchWhitelist(searchParams.get("service"), WHITELISTED_SERVICES, config.defaultServiceLabel);
  const matchedCity = ALL_MONMOUTH_CITIES.find((c) => c.name.toLowerCase() === city.toLowerCase());
  const zipHint = matchedCity?.postalCodes[0] || "07728";

  const headline = config.headlineTemplate
    .replace("{SERVICE}", service)
    .replace("{CITY}", city);

  return (
    <section className="bg-gradient-to-br from-[#0c1b33] via-brand-navy to-[#4a0e14] py-8 text-white sm:py-14">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 px-4 lg:grid-cols-[1.15fr_0.95fr]">
        <div>
          <span className="inline-block rounded-full border border-brand-gold/50 bg-brand-gold/15 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-brand-gold-light">
            {config.badge}
          </span>
          <h1 className="mt-3 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">{headline}</h1>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-slate-200">{config.subhead}</p>

          <div className="mt-4 rounded-xl border border-brand-gold/40 bg-white/10 p-3.5 sm:p-4">
            <p className="text-sm font-extrabold text-brand-gold">{config.offerHeadline}</p>
            <p className="mt-0.5 text-xs text-slate-200">{config.offerDetail}</p>
          </div>

          <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:items-center">
            <TrackedPhone
              location={`lp-hero-${config.slug}`}
              showIcon
              label={`Call ${BUSINESS.phoneDisplay} Now`}
              className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-lg bg-brand-red px-6 py-3.5 text-base font-extrabold text-white shadow-lg hover:bg-brand-red-dark"
            />
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-200 sm:ml-2">
              <ShieldCheck className="h-4 w-4 text-brand-gold" aria-hidden="true" />
              Direct Local Dispatch &bull; No Trip Fee Surprises
            </span>
          </div>

          <ul className="mt-5 space-y-2 text-sm font-semibold text-slate-100">
            {config.bulletPoints.map((pt) => (
              <li key={pt} className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-gold" aria-hidden="true" />
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        </div>

        <TwoStepLeadForm
          defaultIssue={config.defaultIssue}
          defaultCity={city}
          defaultZipHint={zipHint}
          sourceLabel={`lp-${config.slug}`}
          formTitle={`Get Your Free ${city} Plumbing Estimate`}
          formSubtitle="Free on-site diagnosis + 15% OFF all new customers"
          compact
        />
      </div>
    </section>
  );
}
