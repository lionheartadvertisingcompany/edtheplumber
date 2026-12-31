"use client";

export interface AttributionData {
  gclid: string;
  gbraid: string;
  wbraid: string;
  fbclid: string;
  _fbp: string;
  _fbc: string;
  msclkid: string;
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  utm_term: string;
  utm_content: string;
  landing_page: string;
  referrer: string;
  captured_at: string;
}

const STORAGE_KEY = "etp_attribution_v1";
const COOKIE_NAME = "etp_attr";
const TTL_DAYS = 90;

const TRACKED_PARAMS = [
  "gclid",
  "gbraid",
  "wbraid",
  "fbclid",
  "msclkid",
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
] as const;

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    fbq?: (...args: unknown[]) => void;
    uetq?: Array<unknown>;
  }
}

function readCookie(name: string): string {
  if (typeof document === "undefined") return "";
  const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = document.cookie.match(new RegExp(`(?:^|; )${escaped}=([^;]*)`));
  return match ? decodeURIComponent(match[1]) : "";
}

function writeCookie(name: string, value: string, days: number): void {
  if (typeof document === "undefined") return;
  const maxAge = days * 24 * 60 * 60;
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${name}=${encodeURIComponent(value)}; path=/; max-age=${maxAge}; SameSite=Lax${secure}`;
}

export function createEmptyAttribution(): AttributionData {
  return {
    gclid: "",
    gbraid: "",
    wbraid: "",
    fbclid: "",
    _fbp: "",
    _fbc: "",
    msclkid: "",
    utm_source: "",
    utm_medium: "",
    utm_campaign: "",
    utm_term: "",
    utm_content: "",
    landing_page: "",
    referrer: "",
    captured_at: "",
  };
}

/**
 * Capture Click IDs & UTMs on arrival and persist in first-party storage + cookie for 90 days.
 */
export function captureAttribution(): AttributionData {
  if (typeof window === "undefined") return createEmptyAttribution();

  let stored = createEmptyAttribution();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY) || readCookie(COOKIE_NAME);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<AttributionData>;
      stored = { ...stored, ...parsed };
    }
  } catch {
    // Ignore malformed storage
  }

  const params = new URLSearchParams(window.location.search);
  let hasNewParams = false;

  for (const key of TRACKED_PARAMS) {
    const val = params.get(key)?.trim();
    if (val) {
      stored[key] = val.slice(0, 200);
      hasNewParams = true;
    }
  }

  // Capture Meta _fbp and _fbc cookies (or derive _fbc from fbclid per Meta CAPI spec)
  const fbp = readCookie("_fbp");
  if (fbp) stored._fbp = fbp;

  const existingFbc = readCookie("_fbc");
  if (existingFbc) {
    stored._fbc = existingFbc;
  } else if (stored.fbclid && !stored._fbc) {
    stored._fbc = `fb.1.${Date.now()}.${stored.fbclid}`;
  }

  if (!stored.landing_page || hasNewParams) {
    stored.landing_page = window.location.href.slice(0, 500);
    stored.referrer = (document.referrer || "").slice(0, 500);
    stored.captured_at = new Date().toISOString();
  }

  try {
    const serialized = JSON.stringify(stored);
    window.localStorage.setItem(STORAGE_KEY, serialized);
    writeCookie(COOKIE_NAME, serialized, TTL_DAYS);
  } catch {
    // Storage quota or privacy mode
  }

  return stored;
}

export function getAttribution(): AttributionData {
  return captureAttribution();
}

export function createEventId(prefix = "etp"): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return `${prefix}_${crypto.randomUUID()}`;
  }
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}

/**
 * SHA-256 hash helper for Google Ads Enhanced Conversions & Meta CAPI user_data matching.
 */
export async function sha256Hex(value: string): Promise<string> {
  const normalized = value.trim().toLowerCase();
  if (!normalized || typeof crypto === "undefined" || !crypto.subtle) return "";
  const encoded = new TextEncoder().encode(normalized);
  const digest = await crypto.subtle.digest("SHA-256", encoded);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export async function buildEnhancedUserData(input: {
  email?: string;
  phone?: string;
  name?: string;
  zip?: string;
}) {
  const digits = (input.phone || "").replace(/\D/g, "");
  const e164 = digits.length === 10 ? `+1${digits}` : digits.length === 11 && digits.startsWith("1") ? `+${digits}` : digits;
  const parts = (input.name || "").trim().split(/\s+/);
  const firstName = parts[0] || "";
  const lastName = parts.slice(1).join(" ") || "";

  const [sha256_email_address, sha256_phone_number, sha256_first_name, sha256_last_name, sha256_postal_code] =
    await Promise.all([
      input.email ? sha256Hex(input.email) : Promise.resolve(""),
      e164 ? sha256Hex(e164) : Promise.resolve(""),
      firstName ? sha256Hex(firstName) : Promise.resolve(""),
      lastName ? sha256Hex(lastName) : Promise.resolve(""),
      input.zip ? sha256Hex(input.zip.replace(/\D/g, "").slice(0, 5)) : Promise.resolve(""),
    ]);

  return {
    sha256_email_address,
    sha256_phone_number,
    sha256_first_name,
    sha256_last_name,
    sha256_postal_code,
  };
}

export function pushDataLayer(event: string, payload: Record<string, unknown> = {}): void {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event,
    timestamp: new Date().toISOString(),
    ...payload,
  });
}

export function fireMetaPixel(
  eventName: "Lead" | "Contact" | "Schedule" | "ViewContent",
  params: Record<string, unknown>,
  eventId: string,
): void {
  if (typeof window === "undefined" || typeof window.fbq !== "function") return;
  window.fbq("track", eventName, params, { eventID: eventId });
}

export function fireUetEvent(eventAction: string, params: Record<string, unknown> = {}): void {
  if (typeof window === "undefined") return;
  window.uetq = window.uetq || [];
  window.uetq.push("event", eventAction, params);
}

export async function trackPhoneClick(context: { location: string; pagePath?: string }): Promise<void> {
  const attr = getAttribution();
  const eventId = createEventId("call");
  const pageUrl = typeof window !== "undefined" ? window.location.href : "";

  pushDataLayer("phone_call_click", {
    event_id: eventId,
    click_location: context.location,
    page_path: context.pagePath || (typeof window !== "undefined" ? window.location.pathname : ""),
    phone_number: "+17327968722",
    attribution: attr,
  });

  fireMetaPixel("Contact", { content_name: `Phone Call (${context.location})` }, eventId);
  fireUetEvent("phone_call_click", { event_category: "engagement", event_label: context.location });

  // Non-blocking server-side CAPI ping with deduplication event_id
  try {
    if (typeof navigator !== "undefined" && typeof navigator.sendBeacon === "function") {
      const body = JSON.stringify({
        event_name: "Contact",
        event_id: eventId,
        event_source_url: pageUrl,
        attribution: attr,
        custom_data: { click_location: context.location },
      });
      navigator.sendBeacon("/api/meta-capi/", new Blob([body], { type: "application/json" }));
    }
  } catch {
    // Non-blocking
  }
}

export async function trackCouponClaim(couponTitle: string): Promise<void> {
  const attr = getAttribution();
  const eventId = createEventId("coupon");
  pushDataLayer("coupon_claim", {
    event_id: eventId,
    coupon_title: couponTitle,
    attribution: attr,
  });
  fireMetaPixel("ViewContent", { content_name: couponTitle }, eventId);
  fireUetEvent("coupon_claim", { event_category: "offer", event_label: couponTitle });
}
