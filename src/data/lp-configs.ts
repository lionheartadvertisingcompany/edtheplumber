export interface PaidLandingConfig {
  slug: string;
  defaultServiceLabel: string;
  badge: string;
  headlineTemplate: string; // Supports {CITY} and {SERVICE} safe token replacement
  subhead: string;
  offerHeadline: string;
  offerDetail: string;
  defaultIssue: string;
  imageKey: string;
  bulletPoints: string[];
  reviewIds: string[];
}

export const PAID_LANDING_PAGES: PaidLandingConfig[] = [
  {
    slug: "emergency-plumber-monmouth-county",
    defaultServiceLabel: "24/7 Emergency Plumber",
    badge: "24-Hour Emergency Dispatch • NJ Lic. #1364700",
    headlineTemplate: "{SERVICE} in {CITY}, NJ — Fast Local Master Plumber",
    subhead:
      "Active leak, burst pipe, backed-up main drain, or failing water heater? Speak directly with a licensed NJ Master Plumber—free on-site diagnosis and 15% OFF for new customers.",
    offerHeadline: "Free On-Site Problem Diagnosis + 15% OFF New Customers",
    offerDetail: "No upfront diagnostic trip fees. Approve the price before work begins.",
    defaultIssue: "Leak / Burst Pipe",
    imageKey: "copper-water-main",
    bulletPoints: [
      "Direct 24-hour emergency call line — speak to local pros, not an out-of-state call center",
      "Free on-site problem diagnosis before you pay a dime",
      "15% OFF Special Offer for all new Monmouth County residential customers",
      "Licensed & insured NJ Master Plumber (#1364700) with 16+ years experience & bilingual service",
    ],
    reviewIds: ["martin-thompson", "john-chambers"],
  },
  {
    slug: "drain-cleaning-monmouth-county",
    defaultServiceLabel: "Drain Cleaning Specialist",
    badge: "Monmouth County Drain Specialists • Free Diagnosis",
    headlineTemplate: "Fast {SERVICE} in {CITY}, NJ — Clear Stubborn Clogs Today",
    subhead:
      "Kitchen sink backed up, tub standing in water, or main drain gurgling? Ed The Plumber LLC diagnoses the clog for free, clears it safely without pipe-eating chemicals, and saves new customers 15%.",
    offerHeadline: "15% OFF Drain Cleaning for All New Customers + Free Diagnosis",
    offerDetail: "No hidden upfront trip fees. Clear explanation on how to prevent repeat clogs.",
    defaultIssue: "Clogged Drain",
    imageKey: "drain-cleaning",
    bulletPoints: [
      "Go-to Monmouth County drain specialists for persistent kitchen, bath & main clogs",
      "Free on-site diagnosis & upfront estimate before clearing begins",
      "Same-day availability across Monmouth County & surrounding NJ areas",
      "15% OFF Special Offer for all new customers — call (732) 796-8722",
    ],
    reviewIds: ["martin-thompson", "oliver-hartman"],
  },
  {
    slug: "water-heater-monmouth-county",
    defaultServiceLabel: "Water Heater Repair & Installation",
    badge: "Same-Day Hot Water Diagnostics • NJ Lic. #1364700",
    headlineTemplate: "{SERVICE} in {CITY}, NJ — Hot Water Restored Right",
    subhead:
      "Cold showers, rumbling tank, or water pooling around your heater? Licensed NJ Master Plumber (#1364700) with 16+ years experience installs and repairs gas & electric hot water heaters.",
    offerHeadline: "Free Water Heater Assessment + 15% OFF New Customers",
    offerDetail: "Honest repair vs. replace guidance—we stay until the installation is tested and complete.",
    defaultIssue: "No Hot Water",
    imageKey: "water-heater",
    bulletPoints: [
      "16+ years Master Plumber experience handling standard & complex hot water heater installations",
      "Free on-site inspection so you know whether repair or replacement is best",
      "Code-compliant gas connections, venting, shutoffs & local permit handling",
      "Bilingual, licensed & insured service with 15% OFF for new customers",
    ],
    reviewIds: ["stephen-kruft", "john-chambers"],
  },
  {
    slug: "sewer-water-main-monmouth-county",
    defaultServiceLabel: "Sewer & Water Main Repair",
    badge: "Underground Sewer & Water Main Experts • Lic. #1364700",
    headlineTemplate: "{SERVICE} in {CITY}, NJ — Licensed Master Plumber",
    subhead:
      "Recurring main sewer backups, wet yard spots, or low home water pressure? Get an honest free on-site diagnosis for Schedule 40 PVC sewer lines, copper water mains, and municipal permits.",
    offerHeadline: "Free On-Site Main Line Diagnosis + 15% OFF New Customers",
    offerDetail: "Transparent scope, neat excavation/piping, and municipal inspection coordination.",
    defaultIssue: "Sewer / Water Main",
    imageKey: "underground-sewer",
    bulletPoints: [
      "Underground PVC sewer line installation & spot repairs built for proper gravity flow",
      "Copper water main repairs, quarter-turn ball valves & pressure-reducing valves",
      "Full Monmouth County municipal plumbing permit & inspection coordination",
      "Free on-site diagnosis and fair, upfront pricing with zero trip-fee surprises",
    ],
    reviewIds: ["oliver-hartman", "martin-thompson"],
  },
  {
    slug: "boiler-gas-line-monmouth-county",
    defaultServiceLabel: "Boiler & Gas Line Repair",
    badge: "NJ Master Plumber #1364700 • Heating & Gas Safety",
    headlineTemplate: "Licensed {SERVICE} in {CITY}, NJ — Safe & Code-Compliant",
    subhead:
      "Cold baseboard zones, boiler pressure leaks, red-tagged gas piping, or new gas stove/dryer lines? Trust NJ Master Plumber #1364700 for safe repairs, pressure testing, and boiler maintenance packages.",
    offerHeadline: "Free On-Site Diagnosis + Boiler Maintenance Packages Available",
    offerDetail: "15% OFF for all new Monmouth County residential customers.",
    defaultIssue: "Boiler / Gas Line",
    imageKey: "boiler-heating",
    bulletPoints: [
      "Hydronic boiler diagnostics, zone valves, circulators & proactive maintenance packages",
      "Licensed natural gas line leak repair, new gas fixtures & calibrated pressure testing",
      "Full municipal permit and inspection coordination from start to sign-off",
      "24-hour emergency winter response at (732) 796-8722",
    ],
    reviewIds: ["maryann-cartmann", "stephen-kruft"],
  },
  {
    slug: "free-estimate-monmouth-county",
    defaultServiceLabel: "Licensed Master Plumber",
    badge: "Monmouth County Special Offer • 15% OFF New Customers",
    headlineTemplate: "Trusted {SERVICE} in {CITY}, NJ — Free Problem Diagnosis",
    subhead:
      "Stop paying $99+ arrival fees just to get a quote. Ed The Plumber LLC (NJ Master Plumber #1364700) diagnoses your plumbing issue for free and gives all new customers 15% OFF.",
    offerHeadline: "FREE On-Site Diagnosis + 15% OFF for All New Customers",
    offerDetail: "Valid on drains, water heaters, leaks, fixtures, boilers, gas lines, sewers & more.",
    defaultIssue: "General Plumbing / Quote",
    imageKey: "kitchen-remodel",
    bulletPoints: [
      "Zero upfront diagnostic fee — we come out and inspect the problem for free",
      "15% OFF Special Offer for all new residential customers in Monmouth County",
      "NJ Master Plumber License #1364700 • Licensed & Insured • 16+ Years Experience",
      "24-hour emergency service & bilingual communication — call (732) 796-8722",
    ],
    reviewIds: ["martin-thompson", "maryann-cartmann"],
  },
];

export function getPaidLandingBySlug(slug: string): PaidLandingConfig | undefined {
  return PAID_LANDING_PAGES.find((p) => p.slug === slug);
}
