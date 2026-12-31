import { NextRequest, NextResponse } from "next/server";
import crypto from "node:crypto";

function sha256(val?: string): string {
  if (!val) return "";
  return crypto.createHash("sha256").update(val.trim().toLowerCase()).digest("hex");
}

function normalizePhone(phone?: string): string {
  const digits = (phone || "").replace(/\D/g, "");
  if (digits.length === 10) return `1${digits}`;
  return digits;
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      name?: string;
      phone?: string;
      email?: string;
      zip?: string;
      issue?: string;
      message?: string;
      photoFileName?: string;
      sourcePage?: string;
      eventId?: string;
      attribution?: Record<string, string>;
    };

    const name = (body.name || "").trim();
    const phone = (body.phone || "").trim();
    const email = (body.email || "").trim();
    const zip = (body.zip || "").trim();
    const issue = (body.issue || "").trim();
    const message = (body.message || "").trim();

    if (!name || (!phone && !email)) {
      return NextResponse.json(
        { ok: false, error: "Please provide your name and a phone number or email address." },
        { status: 400 },
      );
    }

    const eventId = body.eventId || `lead_${crypto.randomUUID()}`;
    const leadPayload = {
      event_id: eventId,
      received_at: new Date().toISOString(),
      business: "Ed The Plumber LLC",
      license: "NJ-1364700",
      lead: {
        name,
        phone,
        email,
        zip,
        issue,
        message,
        photo_filename: body.photoFileName || "",
        source_page: body.sourcePage || "",
      },
      attribution: body.attribution || {},
      enhanced_conversions: {
        sha256_email: sha256(email),
        sha256_phone: sha256(normalizePhone(phone)),
      },
    };

    // Forward to CRM webhook (GoHighLevel / ServiceTitan / Housecall Pro / Zapier) when configured
    const crmWebhookUrl = process.env.CRM_WEBHOOK_URL;
    let crmStatus: "forwarded" | "sandbox_captured" | "webhook_error" = "sandbox_captured";

    if (crmWebhookUrl) {
      try {
        const headers: Record<string, string> = { "Content-Type": "application/json" };
        if (process.env.CRM_WEBHOOK_AUTH_TOKEN) {
          headers["Authorization"] = `Bearer ${process.env.CRM_WEBHOOK_AUTH_TOKEN}`;
        }
        const crmRes = await fetch(crmWebhookUrl, {
          method: "POST",
          headers,
          body: JSON.stringify(leadPayload),
        });
        crmStatus = crmRes.ok ? "forwarded" : "webhook_error";
      } catch {
        crmStatus = "webhook_error";
      }
    }

    // Trigger server-side Meta Conversions API (CAPI) with deduplication event_id if configured
    const pixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID;
    const capiToken = process.env.META_CAPI_ACCESS_TOKEN;
    if (pixelId && capiToken) {
      const clientIp = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || undefined;
      const userAgent = req.headers.get("user-agent") || undefined;
      const attr = body.attribution || {};

      const capiPayload: Record<string, unknown> = {
        data: [
          {
            event_name: "Lead",
            event_time: Math.floor(Date.now() / 1000),
            event_id: eventId,
            action_source: "website",
            event_source_url: attr.landing_page || body.sourcePage || "https://www.edtheplumberllc.com/",
            user_data: {
              ...(email ? { em: [sha256(email)] } : {}),
              ...(phone ? { ph: [sha256(normalizePhone(phone))] } : {}),
              ...(zip ? { zp: [sha256(zip.replace(/\D/g, "").slice(0, 5))] } : {}),
              ...(attr._fbp ? { fbp: attr._fbp } : {}),
              ...(attr._fbc ? { fbc: attr._fbc } : {}),
              ...(clientIp ? { client_ip_address: clientIp } : {}),
              ...(userAgent ? { client_user_agent: userAgent } : {}),
            },
            custom_data: {
              content_name: issue || "Plumbing Estimate Request",
              content_category: "Monmouth County Plumbing",
            },
          },
        ],
      };

      if (process.env.META_CAPI_TEST_EVENT_CODE) {
        capiPayload.test_event_code = process.env.META_CAPI_TEST_EVENT_CODE;
      }

      fetch(`https://graph.facebook.com/v21.0/${pixelId}/events?access_token=${encodeURIComponent(capiToken)}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(capiPayload),
      }).catch(() => {
        // Non-blocking CAPI fire
      });
    }

    return NextResponse.json({
      ok: true,
      event_id: eventId,
      crm_status: crmStatus,
      message:
        `Thanks, ${name}! Your free estimate request has been received. ` +
        `For immediate 24-hour emergency dispatch in Monmouth County, call (732) 796-8722.`,
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Could not process your request. Please call (732) 796-8722 directly." },
      { status: 500 },
    );
  }
}
