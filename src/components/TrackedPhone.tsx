"use client";

import { BUSINESS } from "@/config/business";
import { trackPhoneClick } from "@/lib/tracking";
import { Phone } from "lucide-react";
import React from "react";

interface TrackedPhoneProps {
  location: string;
  label?: string;
  className?: string;
  showIcon?: boolean;
  children?: React.ReactNode;
}

/**
 * Standardized DNI-compatible phone link (CallRail / WhatConverts / GoHighLevel ready).
 * Fires GTM/GA4 + Meta Pixel/CAPI + Microsoft UET phone_call_click events on click.
 */
export function TrackedPhone({
  location,
  label,
  className = "",
  showIcon = false,
  children,
}: TrackedPhoneProps) {
  const dniClass = process.env.NEXT_PUBLIC_DNI_SWAP_CLASS || "dni-phone-swap";

  return (
    <a
      href={BUSINESS.phoneHref}
      data-dni-phone={BUSINESS.phoneDigits}
      data-call-location={location}
      onClick={() => {
        void trackPhoneClick({ location });
      }}
      className={`${dniClass} ${className}`.trim()}
    >
      {showIcon && <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />}
      {children || <span>{label || BUSINESS.phoneDisplay}</span>}
    </a>
  );
}
