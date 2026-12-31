export interface VerifiedRatingConfig {
  ratingValue: number;
  reviewCount: number;
  profileUrl: string;
}

export const BUSINESS = {
  name: "Ed The Plumber LLC",
  shortName: "Ed The Plumber",
  founder: "Ed",
  domain: process.env.NEXT_PUBLIC_SITE_URL || "https://www.edtheplumberllc.com",
  phoneDisplay: "(732) 796-8722",
  phoneDigits: "7327968722",
  phoneE164: "+1-732-796-8722",
  phoneHref: "tel:+17327968722",
  licenseNumber: "1364700",
  licenseFull: "NJ Master Plumber License #1364700",
  licenseShort: "NJ Lic. #1364700",
  yearsExperienceText: "16+ Years Experience",
  bilingualText: "Bilingual Service",
  insuredText: "Licensed & Insured",
  serviceAreaShort: "Monmouth County, NJ",
  serviceAreaFull: "Monmouth County, New Jersey & Surrounding Counties",
  countyCenterGeo: {
    latitude: 40.2899,
    longitude: -74.1503,
  },
  hours: {
    emergency: "24-Hour Emergency Service (7 Days a Week)",
    emergencyNote: "If you need emergency plumbing services, please call (732) 796-8722 directly instead of sending an email.",
    regularDisplay: "24/7 Emergency Dispatch • Call for Same-Day Scheduling",
  },
  offers: {
    freeDiagnosis: {
      headline: "Free On-Site Problem Diagnosis & Estimate",
      short: "Free Diagnosis & Estimate",
      detail: "We can come out and diagnose your plumbing problem for free before you commit to any repair.",
    },
    newCustomerDiscount: {
      headline: "15% OFF Special Offer for All New Customers",
      short: "15% OFF New Customers",
      detail: "All new residential plumbing customers in Monmouth County receive 15% OFF their service.",
    },
    boilerMaintenance: {
      headline: "Boiler Maintenance Packages Available",
      short: "Boiler Maintenance Packages",
      detail: "Seasonal hydronic and steam boiler tune-up and maintenance packages available across Monmouth County.",
    },
  },
  // Verified social profiles extracted directly from edtheplumberllc.com
  socials: {
    facebook: "https://facebook.com/Edtheplumberllc",
    instagram: "https://instagram.com/Edtheplumberllc",
    youtube: "https://youtube.com/@EdthePlumberLLC",
  },
  // Optional fields — leave null/empty until user provides verified values (zero fabrication guardrail)
  optional: {
    streetAddress: null as string | null,
    postalCode: null as string | null,
    publicEmail: null as string | null,
    gbpUrl: null as string | null,
    yelpUrl: null as string | null,
    bbbUrl: null as string | null,
    linkedinUrl: null as string | null,
    verifiedRating: null as VerifiedRatingConfig | null,
  },
  brandAssets: {
    logoHeaderWebp: "/assets/images/ed-the-plumber-llc-monmouth-county-nj-logo-header.webp",
    logoWebp: "/assets/images/ed-the-plumber-llc-monmouth-county-nj-logo.webp",
    logoPng: "/assets/images/ed-the-plumber-llc-monmouth-county-nj-logo.png",
    logoSquareWebp: "/assets/images/ed-the-plumber-llc-monmouth-county-nj-logo-square.webp",
    ogImageJpg: "/assets/images/ed-the-plumber-llc-monmouth-county-nj-og.jpg",
    ogImageWebp: "/assets/images/ed-the-plumber-llc-monmouth-county-nj-og.webp",
    specialOfferWebp: "/assets/images/special-offer-15.webp",
  },
} as const;

export function absoluteUrl(path: string): string {
  const base = BUSINESS.domain.replace(/\/+$/, "");
  if (!path || path === "/") return `${base}/`;
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${base}${clean}`;
}
