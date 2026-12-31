import { ShieldCheck, Clock, Award, CheckCircle2, Languages } from "lucide-react";
import { BUSINESS } from "@/config/business";

export function TrustStrip() {
  const items = [
    {
      Icon: ShieldCheck,
      title: BUSINESS.licenseShort,
      sub: "Licensed & insured in NJ",
    },
    {
      Icon: Award,
      title: BUSINESS.yearsExperienceText,
      sub: "Hands-on Master Plumber",
    },
    {
      Icon: Clock,
      title: "24-Hour Emergency",
      sub: "Call anytime for urgent leaks",
    },
    {
      Icon: CheckCircle2,
      title: "Free On-Site Diagnosis",
      sub: "15% OFF all new customers",
    },
    {
      Icon: Languages,
      title: BUSINESS.bilingualText,
      sub: "Clear, honest explanations",
    },
  ];

  return (
    <section className="border-b border-slate-200 bg-white py-5" aria-label="Verified company credentials">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-3 px-4 sm:grid-cols-3 lg:grid-cols-5">
        {items.map(({ Icon, title, sub }) => (
          <div key={title} className="flex items-start gap-2.5 border-l-2 border-brand-red pl-3">
            <Icon className="mt-0.5 h-5 w-5 shrink-0 text-brand-red" aria-hidden="true" />
            <div>
              <p className="text-sm font-extrabold text-brand-navy">{title}</p>
              <p className="text-xs text-slate-600">{sub}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
