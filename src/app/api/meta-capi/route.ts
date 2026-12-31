import { NextRequest, NextResponse } from "next/server";
import crypto from "node:crypto";

function sha256(val?: string): string {
  if (!val) return "";
  return crypto.createHash("sha256").update(val.trim().toLowerCase()).digest("hex");
}

/**
 * Dedicated Meta Conversions API (CAPI) endpoint with event_id deduplication.
 * Supports browser pixel + server CAPI deduplication for Lead, Contact, and Schedule events.
 */
export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      event_name?: "Lead" | "Contact" | "Schedule" | "ViewContent";
      event_id?: string;
      event_source_url?: string;
      email?: string;
      phone?: string;
      attribution?: Record<string, string>;
      custom_data?: Record<string, unknown>;
    };

    const pixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID;
    const accessToken = process.env.META_CAPI_ACCESS_TOKEN;

    if (!pixelId || !accessToken) {
      return NextResponse.json({
        ok: true,
        mode: "unconfigured_noop",
        event_id: body.event_id || null,
      });
    }

    const attr = body.attribution || {};
    const clientIp = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || undefined;
    const userAgent = req.headers.get("user-agent") || undefined;

    const payload: Record<string, unknown> = {
      data: [
        {
          event_name: body.event_name || "Contact",
          event_time: Math.floor(Date.now() / 1000),
          event_id: body.event_id || `capi_${crypto.randomUUID()}`,
          action_source: "website",
          event_source_url: body.event_source_url || "https://www.edtheplumberllc.com/",
          user_data: {
            ...(body.email ? { em: [sha256(body.email)] } : {}),
            ...(body.phone ? { ph: [sha256(body.phone.replace(/\D/g, ""))] } : {}),
            ...(attr._fbp ? { fbp: attr._fbp } : {}),
            ...(attr._fbc ? { fbc: attr._fbc } : {}),
            ...(clientIp ? { client_ip_address: clientIp } : {}),
            ...(userAgent ? { client_user_agent: userAgent } : {}),
          },
          custom_data: body.custom_data || {},
        },
      ],
    };

    if (process.env.META_CAPI_TEST_EVENT_CODE) {
      payload.test_event_code = process.env.META_CAPI_TEST_EVENT_CODE;
    }

    const fbRes = await fetch(
      `https://graph.facebook.com/v21.0/${pixelId}/events?access_token=${encodeURIComponent(accessToken)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      },
    );

    const fbJson = await fbRes.json().catch(() => ({}));
    return NextResponse.json({ ok: fbRes.ok, meta_response: fbJson });
  } catch {
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
