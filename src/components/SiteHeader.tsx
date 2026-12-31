"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { BUSINESS } from "@/config/business";
import { TrackedPhone } from "@/components/TrackedPhone";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/services/", label: "Services" },
  { href: "/service-areas/monmouth-county-nj/", label: "Service Areas" },
  { href: "/blog/", label: "Blog" },
  { href: "/about/", label: "About" },
  { href: "/contact/", label: "Contact" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname() || "/";

  function isActive(href: string) {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href.replace(/\/$/, ""));
  }

  return (
    <>
      {/* Top Utility Bar */}
      <div className="border-b-2 border-brand-gold bg-brand-navy-deep py-2 text-xs text-slate-200 sm:text-sm">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-4 gap-y-1 px-4 text-center sm:justify-between sm:text-left">
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-0.5">
            <span>Serving Monmouth County, NJ &amp; Surrounding Areas</span>
            <span className="hidden opacity-40 sm:inline" aria-hidden="true">|</span>
            <span className="font-semibold text-white">{BUSINESS.licenseShort}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span>24-Hour Emergency Service:</span>
            <TrackedPhone
              location="top-bar"
              className="font-bold text-brand-gold transition hover:text-white"
            />
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur-sm">
        <div className="mx-auto flex min-h-[78px] max-w-6xl items-center justify-between gap-4 px-4 py-2">
          <Link
            href="/"
            className="flex items-center gap-3 text-brand-navy"
            aria-label="Ed The Plumber LLC — Monmouth County, NJ Home"
          >
            <picture>
              <source srcSet={BUSINESS.brandAssets.logoHeaderWebp} type="image/webp" />
              <img
                src={BUSINESS.brandAssets.logoPng}
                alt="Ed The Plumber LLC official shield logo — Licensed Master Plumber in Monmouth County, NJ"
                width={220}
                height={241}
                fetchPriority="high"
                decoding="async"
                className="h-14 w-auto shrink-0 object-contain drop-shadow-sm sm:h-16"
              />
            </picture>
            <span className="flex flex-col leading-tight">
              <span className="text-base font-extrabold tracking-tight text-brand-navy sm:text-lg">
                {BUSINESS.name}
              </span>
              <span className="text-[11px] font-semibold text-slate-600 sm:text-xs">
                Monmouth County, NJ &bull; {BUSINESS.licenseShort}
              </span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-6 lg:flex" aria-label="Main navigation">
            <ul className="flex items-center gap-5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`border-b-2 py-1 text-sm font-bold transition ${
                      isActive(link.href)
                        ? "border-brand-red text-brand-red"
                        : "border-transparent text-slate-800 hover:border-brand-red hover:text-brand-red"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <TrackedPhone
              location="header-cta"
              showIcon
              label={`Call ${BUSINESS.phoneDisplay}`}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-brand-red px-4 py-2 text-sm font-bold text-white shadow-sm transition hover:bg-brand-red-dark"
            />
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav-drawer"
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 rounded-lg border border-slate-200 px-3 text-sm font-bold text-brand-navy lg:hidden"
          >
            {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
            <span>{open ? "Close" : "Menu"}</span>
          </button>
        </div>

        {/* Mobile Drawer */}
        {open && (
          <nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            className="border-t border-slate-200 bg-white px-4 py-4 shadow-lg lg:hidden"
          >
            <ul className="space-y-1">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className={`block min-h-[44px] rounded-lg px-3 py-2.5 text-base font-bold ${
                      isActive(link.href)
                        ? "bg-brand-red-soft text-brand-red"
                        : "text-slate-800 hover:bg-slate-50"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-3 border-t border-slate-100 pt-3">
              <TrackedPhone
                location="mobile-drawer-cta"
                showIcon
                label={`Call ${BUSINESS.phoneDisplay} (24/7)`}
                className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-brand-red px-4 py-3 text-base font-bold text-white"
              />
            </div>
          </nav>
        )}
      </header>
    </>
  );
}
