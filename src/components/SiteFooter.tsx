import Link from "next/link";
import { BUSINESS } from "@/config/business";
import { PLUMBING_SERVICES } from "@/data/services";
import { TIER1_LOCATIONS } from "@/data/locations";
import { TrackedPhone } from "@/components/TrackedPhone";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-brand-navy-deep pb-24 pt-14 text-slate-300 md:pb-10">
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div>
            <div className="flex items-start gap-3">
              <picture>
                <source srcSet={BUSINESS.brandAssets.logoHeaderWebp} type="image/webp" />
                <img
                  src={BUSINESS.brandAssets.logoPng}
                  alt="Ed The Plumber LLC official shield emblem"
                  width={220}
                  height={241}
                  loading="lazy"
                  decoding="async"
                  className="w-16 shrink-0"
                />
              </picture>
              <div>
                <h3 className="text-base font-bold text-white">{BUSINESS.name}</h3>
                <p className="mt-1 text-xs font-semibold text-brand-gold">{BUSINESS.licenseFull}</p>
                <p className="mt-1 text-xs text-slate-400">
                  {BUSINESS.insuredText} &bull; {BUSINESS.yearsExperienceText} &bull; {BUSINESS.bilingualText}
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              Trusted residential Master Plumber serving Monmouth County, New Jersey and surrounding counties. Free
              on-site diagnosis, 15% OFF for new customers, and 24-hour emergency service.
            </p>
            <div className="mt-4">
              <TrackedPhone
                location="footer-phone"
                showIcon
                label={BUSINESS.phoneDisplay}
                className="inline-flex items-center gap-2 text-base font-extrabold text-brand-gold hover:text-white"
              />
            </div>
          </div>

          {/* Core Services */}
          <div>
            <h3 className="mb-3 text-sm font-bold uppercase tracking-wider text-white">Plumbing Services</h3>
            <ul className="space-y-2 text-sm">
              {PLUMBING_SERVICES.slice(0, 8).map((svc) => (
                <li key={svc.slug}>
                  <Link href={`/services/${svc.slug}/`} className="hover:text-brand-gold">
                    {svc.shortName}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/services/" className="font-bold text-brand-gold hover:underline">
                  View All 13 Services &rarr;
                </Link>
              </li>
            </ul>
          </div>

          {/* Top Monmouth County Towns */}
          <div>
            <h3 className="mb-3 text-sm font-bold uppercase tracking-wider text-white">Monmouth County Areas</h3>
            <ul className="grid grid-cols-2 gap-x-3 gap-y-2 text-sm">
              {TIER1_LOCATIONS.slice(0, 12).map((town) => (
                <li key={town.slug}>
                  <Link href={`/service-areas/${town.slug}/`} className="hover:text-brand-gold">
                    {town.name}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-sm">
              <Link href="/service-areas/monmouth-county-nj/" className="font-bold text-brand-gold hover:underline">
                All 37 Monmouth County Towns &rarr;
              </Link>
            </p>
          </div>

          {/* Company & Social */}
          <div>
            <h3 className="mb-3 text-sm font-bold uppercase tracking-wider text-white">Company &amp; Dispatch</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/" className="hover:text-brand-gold">Home</Link></li>
              <li><Link href="/blog/" className="hover:text-brand-gold">Plumbing Guides Blog</Link></li>
              <li><Link href="/about/" className="hover:text-brand-gold">About Ed &amp; Credentials</Link></li>
              <li><Link href="/contact/" className="hover:text-brand-gold">Contact &amp; Free Estimate</Link></li>
              <li><Link href="/#faq" className="hover:text-brand-gold">Monmouth County FAQ</Link></li>
            </ul>
            <div className="mt-4 flex flex-wrap gap-2">
              <a
                href={BUSINESS.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-white/10 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-brand-red"
              >
                Facebook
              </a>
              <a
                href={BUSINESS.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-white/10 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-brand-red"
              >
                Instagram
              </a>
              <a
                href={BUSINESS.socials.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-white/10 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-brand-red"
              >
                YouTube
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-2 pt-6 text-xs text-slate-400 sm:flex-row">
          <span>&copy; {year} {BUSINESS.name}. All rights reserved.</span>
          <span>Monmouth County, New Jersey &bull; {BUSINESS.insuredText} &bull; {BUSINESS.licenseShort}</span>
        </div>
      </div>
    </footer>
  );
}
