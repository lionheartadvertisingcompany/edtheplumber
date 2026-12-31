"use client";

import React, { useEffect, useState } from "react";
import {
  Droplets,
  Flame,
  Wrench,
  Waves,
  ShowerHead,
  AlertTriangle,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Camera,
  ShieldCheck,
} from "lucide-react";
import {
  AttributionData,
  buildEnhancedUserData,
  createEmptyAttribution,
  createEventId,
  fireMetaPixel,
  fireUetEvent,
  getAttribution,
  pushDataLayer,
} from "@/lib/tracking";
import { BUSINESS } from "@/config/business";

const ISSUE_OPTIONS = [
  { id: "Leak / Burst Pipe", label: "Leak / Burst Pipe", Icon: AlertTriangle },
  { id: "Clogged Drain", label: "Clogged Drain", Icon: Waves },
  { id: "No Hot Water", label: "No Hot Water", Icon: Flame },
  { id: "Sewer / Water Main", label: "Sewer / Main", Icon: Droplets },
  { id: "Boiler / Gas Line", label: "Boiler / Gas", Icon: Wrench },
  { id: "Fixtures / Remodel", label: "Fixtures / Other", Icon: ShowerHead },
] as const;

interface TwoStepLeadFormProps {
  defaultIssue?: string;
  defaultCity?: string;
  defaultZipHint?: string;
  formTitle?: string;
  formSubtitle?: string;
  sourceLabel?: string;
  compact?: boolean;
}

export function TwoStepLeadForm({
  defaultIssue = "",
  defaultCity = "Monmouth County",
  defaultZipHint = "07728",
  formTitle = "Request Your Free On-Site Diagnosis",
  formSubtitle = "Zero upfront trip fees • 15% OFF for all new Monmouth County customers",
  sourceLabel = "site-hero-form",
  compact = false,
}: TwoStepLeadFormProps) {
  const [step, setStep] = useState<1 | 2>(1);
  const [issue, setIssue] = useState<string>(defaultIssue || ISSUE_OPTIONS[0].id);
  const [zip, setZip] = useState<string>("");
  const [name, setName] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [message, setMessage] = useState<string>("");
  const [photoName, setPhotoName] = useState<string>("");
  const [attribution, setAttribution] = useState<AttributionData>(createEmptyAttribution());
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  useEffect(() => {
    setAttribution(getAttribution());
  }, []);

  function handleNextStep(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const cleanZip = zip.replace(/\D/g, "");
    if (cleanZip.length > 0 && cleanZip.length !== 5) {
      setError("Please enter a valid 5-digit New Jersey ZIP code (e.g., 07728).");
      return;
    }
    setStep(2);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (!name.trim() || (!phone.trim() && !email.trim())) {
      setError("Please enter your name and phone number (or email) so Ed can reach you.");
      return;
    }

    setSubmitting(true);
    const eventId = createEventId("lead");

    try {
      const enhancedUser = await buildEnhancedUserData({
        name,
        phone,
        email,
        zip,
      });

      const res = await fetch("/api/leads/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          email: email.trim(),
          zip: zip.trim(),
          issue,
          message: message.trim(),
          photoFileName: photoName,
          sourcePage: typeof window !== "undefined" ? window.location.href : sourceLabel,
          eventId,
          attribution,
        }),
      });

      const data = (await res.json()) as { ok?: boolean; error?: string; message?: string };
      if (!res.ok || !data.ok) {
        setError(data.error || `Something went wrong. Please call ${BUSINESS.phoneDisplay} directly.`);
        setSubmitting(false);
        return;
      }

      // Push Enhanced Conversions + Pixel + UET with matching deduplication event_id
      pushDataLayer("generate_lead", {
        event_id: eventId,
        form_source: sourceLabel,
        service_issue: issue,
        postal_code: zip.trim(),
        city_context: defaultCity,
        user_data: enhancedUser,
        attribution,
      });

      fireMetaPixel(
        "Lead",
        {
          content_name: issue,
          content_category: "Monmouth County Plumbing",
        },
        eventId,
      );

      fireUetEvent("generate_lead", {
        event_category: "lead",
        event_label: issue,
      });

      setSuccessMsg(
        data.message ||
          `Thanks, ${name.trim()}! We received your request. For 24-hour emergencies, call ${BUSINESS.phoneDisplay}.`,
      );
      setName("");
      setPhone("");
      setEmail("");
      setMessage("");
      setPhotoName("");
      setZip("");
      setStep(1);
    } catch {
      setError(`Unable to send right now. Please call ${BUSINESS.phoneDisplay} directly for immediate assistance.`);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div
      id="quote-form"
      className={`rounded-2xl border border-slate-200 bg-white text-slate-900 shadow-xl ${compact ? "p-5" : "p-6 sm:p-7"}`}
    >
      <div className="mb-4 flex items-center justify-between gap-2 border-b border-slate-100 pb-3">
        <div>
          <h2 className="text-lg font-bold text-brand-navy sm:text-xl">{formTitle}</h2>
          <p className="mt-0.5 text-xs font-semibold text-slate-600 sm:text-sm">{formSubtitle}</p>
        </div>
        {successMsg ? (
          <span className="shrink-0 rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-bold text-emerald-800">
            Received
          </span>
        ) : (
          <span className="shrink-0 rounded-full bg-brand-navy/10 px-2.5 py-1 text-xs font-bold text-brand-navy">
            Step {step} of 2
          </span>
        )}
      </div>

      {successMsg ? (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-900" role="status">
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
            <div>
              <p className="text-sm font-bold">{successMsg}</p>
              <button
                type="button"
                onClick={() => setSuccessMsg("")}
                className="mt-3 text-xs font-bold text-brand-red underline hover:text-brand-red-dark"
              >
                Submit another request
              </button>
            </div>
          </div>
        </div>
      ) : step === 1 ? (
        <form onSubmit={handleNextStep} className="space-y-4" noValidate>
          <div>
            <p className="mb-2 text-sm font-bold text-slate-800">1. What plumbing issue can Ed help with?</p>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {ISSUE_OPTIONS.map(({ id, label, Icon }) => {
                const active = issue === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setIssue(id)}
                    className={`flex min-h-[52px] flex-col items-center justify-center gap-1 rounded-lg border px-2 py-2.5 text-center text-xs font-bold transition ${
                      active
                        ? "border-brand-red bg-brand-red-soft text-brand-red ring-2 ring-brand-red/20"
                        : "border-slate-200 bg-slate-50 text-slate-700 hover:border-brand-navy/40 hover:bg-white"
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label htmlFor={`zip-${sourceLabel}`} className="mb-1 block text-sm font-bold text-slate-800">
              2. Your Monmouth County ZIP Code
            </label>
            <input
              id={`zip-${sourceLabel}`}
              name="zip"
              type="text"
              inputMode="numeric"
              maxLength={10}
              value={zip}
              onChange={(e) => setZip(e.target.value)}
              placeholder={`e.g. ${defaultZipHint} (${defaultCity})`}
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-3 text-base text-slate-900 placeholder:text-slate-400 focus:border-brand-red focus:outline-none focus:ring-2 focus:ring-brand-red/20"
            />
          </div>

          {error && (
            <p className="rounded-lg bg-brand-red-soft px-3 py-2 text-sm font-semibold text-brand-red" role="alert">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-brand-red px-5 py-3 text-base font-bold text-white shadow-md transition hover:bg-brand-red-dark"
          >
            <span>Continue to Free Estimate</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>

          <p className="flex items-center justify-center gap-1.5 text-center text-xs font-medium text-slate-500">
            <ShieldCheck className="h-4 w-4 text-emerald-600" aria-hidden="true" />
            <span>NJ Master Plumber Lic. #{BUSINESS.licenseNumber} &bull; Licensed &amp; Insured</span>
          </p>
        </form>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-3.5" noValidate>
          <div className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700">
            <span>
              Selected: <strong className="text-brand-navy">{issue}</strong>
              {zip ? ` • ZIP ${zip}` : ""}
            </span>
            <button
              type="button"
              onClick={() => setStep(1)}
              className="inline-flex items-center gap-1 font-bold text-brand-red hover:underline"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" /> Change
            </button>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor={`name-${sourceLabel}`} className="mb-1 block text-xs font-bold uppercase tracking-wide text-slate-700">
                Full Name *
              </label>
              <input
                id={`name-${sourceLabel}`}
                name="name"
                type="text"
                required
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-base text-slate-900 focus:border-brand-red focus:outline-none focus:ring-2 focus:ring-brand-red/20"
              />
            </div>

            <div>
              <label htmlFor={`phone-${sourceLabel}`} className="mb-1 block text-xs font-bold uppercase tracking-wide text-slate-700">
                Phone Number *
              </label>
              <input
                id={`phone-${sourceLabel}`}
                name="phone"
                type="tel"
                required
                autoComplete="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="(732) 555-0199"
                className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-base text-slate-900 focus:border-brand-red focus:outline-none focus:ring-2 focus:ring-brand-red/20"
              />
            </div>
          </div>

          <div>
            <label htmlFor={`email-${sourceLabel}`} className="mb-1 block text-xs font-bold uppercase tracking-wide text-slate-700">
              Email Address (Optional)
            </label>
            <input
              id={`email-${sourceLabel}`}
              name="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-base text-slate-900 focus:border-brand-red focus:outline-none focus:ring-2 focus:ring-brand-red/20"
            />
          </div>

          <div>
            <label htmlFor={`msg-${sourceLabel}`} className="mb-1 block text-xs font-bold uppercase tracking-wide text-slate-700">
              Brief Details (Optional)
            </label>
            <textarea
              id={`msg-${sourceLabel}`}
              name="message"
              rows={2}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell us what's going on so Ed comes prepared..."
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-base text-slate-900 focus:border-brand-red focus:outline-none focus:ring-2 focus:ring-brand-red/20"
            />
          </div>

          <div>
            <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-dashed border-slate-300 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 hover:border-brand-navy">
              <Camera className="h-4 w-4 shrink-0 text-brand-navy" aria-hidden="true" />
              <span className="truncate">
                {photoName ? `Photo attached: ${photoName}` : "Optional: Attach a photo of the plumbing issue"}
              </span>
              <input
                type="file"
                accept="image/*"
                className="sr-only"
                onChange={(e) => setPhotoName(e.target.files?.[0]?.name || "")}
              />
            </label>
          </div>

          {/* Hidden Paid-Media Attribution Fields */}
          <input type="hidden" name="gclid" value={attribution.gclid} />
          <input type="hidden" name="gbraid" value={attribution.gbraid} />
          <input type="hidden" name="wbraid" value={attribution.wbraid} />
          <input type="hidden" name="fbclid" value={attribution.fbclid} />
          <input type="hidden" name="_fbp" value={attribution._fbp} />
          <input type="hidden" name="_fbc" value={attribution._fbc} />
          <input type="hidden" name="msclkid" value={attribution.msclkid} />
          <input type="hidden" name="utm_source" value={attribution.utm_source} />
          <input type="hidden" name="utm_medium" value={attribution.utm_medium} />
          <input type="hidden" name="utm_campaign" value={attribution.utm_campaign} />

          {error && (
            <p className="rounded-lg bg-brand-red-soft px-3 py-2 text-sm font-semibold text-brand-red" role="alert">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-brand-red px-5 py-3 text-base font-bold text-white shadow-md transition hover:bg-brand-red-dark disabled:opacity-60"
          >
            <span>{submitting ? "Sending Request..." : "Get My Free Upfront Estimate"}</span>
          </button>

          <p className="text-center text-xs text-slate-500">
            Urgent leak or burst pipe? Call{" "}
            <a href={BUSINESS.phoneHref} className="font-bold text-brand-red underline">
              {BUSINESS.phoneDisplay}
            </a>{" "}
            for immediate 24-hour dispatch.
          </p>
        </form>
      )}
    </div>
  );
}
