import { MonmouthLocation, TIER1_LOCATIONS } from "@/data/locations-tier1";
import { TIER2_CLUSTER_LOCATIONS } from "@/data/locations-tier2";
import { SchemaCity } from "@/lib/schema";

export type { MonmouthLocation, LocationProfileType, LocalServicePriority } from "@/data/locations-tier1";
export { TIER1_LOCATIONS } from "@/data/locations-tier1";
export { TIER2_CLUSTER_LOCATIONS } from "@/data/locations-tier2";

export const ALL_LOCATIONS: MonmouthLocation[] = [...TIER1_LOCATIONS, ...TIER2_CLUSTER_LOCATIONS];

export function getLocationBySlug(slug: string): MonmouthLocation | undefined {
  return ALL_LOCATIONS.find((loc) => loc.slug === slug);
}

/**
 * Complete flat list of all 37 Monmouth County municipalities for Schema.org areaServed & dynamic ad message match.
 */
export const ALL_MONMOUTH_CITIES: SchemaCity[] = [
  ...TIER1_LOCATIONS.map((loc) => ({
    name: loc.name,
    sameAs: loc.sameAs,
    postalCodes: loc.postalCodes,
    geo: loc.geo,
  })),
  ...TIER2_CLUSTER_LOCATIONS.flatMap((loc) => loc.coveredCities || []),
];

/**
 * Safe whitelisted city names for Dynamic Text Replacement on paid-traffic /lp/* landing pages.
 */
export const WHITELISTED_CITIES: string[] = [
  "Monmouth County",
  ...ALL_MONMOUTH_CITIES.map((c) => c.name),
  "Lincroft",
  "Morganville",
  "Oakhurst",
  "Ocean Grove",
  "West Freehold",
  "Navesink",
  "Ramtown",
  "Strathmore",
  "Wanamassa",
  "Shark River Hills",
];
