import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, AlertCircle, MapPin, ArrowRight } from "lucide-react";
import { BUSINESS, absoluteUrl } from "@/config/business";
import { PLUMBING_SERVICES, getServiceBySlug } from "@/data/services";
import { getBlogPostsByService } from "@/data/blog";
import { ALL_MONMOUTH_CITIES, TIER1_LOCATIONS } from "@/data/locations";
import { getImageMeta } from "@/data/images";
import { getReviewsForService } from "@/data/reviews";
import { buildServiceGraph } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { TrustStrip } from "@/components/TrustStrip";
import { TwoStepLeadForm } from "@/components/TwoStepLeadForm";
import { TrackedPhone } from "@/components/TrackedPhone";
import { OptimizedPhoto } from "@/components/OptimizedPhoto";
import { OfferCouponBanner } from "@/components/OfferCouponBanner";
import { VideoFacade } from "@/components/VideoFacade";

export function generateStaticParams() {
  return PLUMBING_SERVICES.map((svc) => ({ slug: svc.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  const canonical = absoluteUrl(`/services/${service.slug}/`);
  return {
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: { canonical },
    openGraph: {
      title: service.metaTitle,
      description: service.metaDescription,
      url: canonical,
      images: [
        {
          url: absoluteUrl(BUSINESS.brandAssets.ogImageJpg),
          width: 1200,
          height: 630,
          alt: `${service.name} in Monmouth County, NJ — ${BUSINESS.name}`,
        },
      ],
    },
  };
}

export default async function ServiceSpokePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const imgMeta = getImageMeta(service.imageKey);
  const reviews = getReviewsForService(service.slug, 2);
  const supportingGuides = getBlogPostsByService(service.slug);
  const relatedServices = service.relatedSlugs
    .map((s) => getServiceBySlug(s))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  const schema = buildServiceGraph(
    {
      slug: service.slug,
      name: service.name,
      serviceType: service.serviceType,
      description: service.answerFirst,
      imagePath: imgMeta.exifOriginal,
      imageCaption: service.imageCaption,
      imageWidth: imgMeta.width,
      imageHeight: imgMeta.height,
      faqs: service.faqs,
      includeVideo: service.includeVideo,
    },
    ALL_MONMOUTH_CITIES,
  );

  return (
    <>
      <JsonLd data={schema} />

      {/* Hero with Dual Conversion Paths */}
      <section className="bg-gradient-to-br from-[#0c1b33] via-brand-navy to-[#4a0e14] py-10 text-white sm:py-14">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 px-4 lg:grid-cols-[1.15fr_0.95fr]">
          <div>
            <nav aria-label="Breadcrumb" className="mb-4 text-xs font-semibold text-slate-300">
              <Link href="/" className="hover:text-brand-gold">Home</Link>
              <span className="mx-2">/</span>
              <Link href="/services/" className="hover:text-brand-gold">Services</Link>
              <span className="mx-2">/</span>
              <span className="text-brand-gold">{service.shortName}</span>
            </nav>

            <span className="inline-block rounded-full border border-brand-gold/50 bg-brand-gold/15 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-brand-gold-light">
              {service.category} &bull; Monmouth County, NJ
            </span>
            <h1 className="mt-3 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-[2.6rem]">
              {service.heroHeadline}
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-200">{service.heroSubhead}</p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <TrackedPhone
                location={`service-hero-${service.slug}`}
                showIcon
                label={`Call ${BUSINESS.phoneDisplay} (24/7)`}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-brand-red px-6 py-3 text-base font-extrabold text-white shadow-lg hover:bg-brand-red-dark"
              />
              <a
                href="#service-faq"
                className="inline-flex min-h-[48px] items-center justify-center rounded-lg border border-white/40 px-5 py-3 text-sm font-bold text-white hover:bg-white hover:text-brand-navy"
              >
                Read Monmouth County FAQs
              </a>
            </div>
          </div>

          <TwoStepLeadForm
            defaultIssue={service.shortName}
            sourceLabel={`service-${service.slug}`}
            formTitle={`Free ${service.shortName} Diagnosis`}
          />
        </div>
      </section>

      <TrustStrip />

      {/* Answer-First Block (Top 30% for AEO / AIO / GEO Retrieval) */}
      <section className="border-b border-slate-100 bg-slate-50 py-10">
        <div className="mx-auto max-w-6xl px-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <span className="text-xs font-extrabold uppercase tracking-wider text-brand-red">
              Quick Answer &bull; Monmouth County, NJ
            </span>
            <h2 className="mt-1 text-xl font-extrabold text-brand-navy sm:text-2xl">
              {service.name} by NJ Master Plumber #{BUSINESS.licenseNumber}
            </h2>
            <p data-aeo-answer className="mt-3 text-base leading-relaxed text-slate-700">
              {service.answerFirst}
            </p>
            <p className="mt-3 text-xs font-semibold text-slate-500">{service.entityStatement}</p>
          </div>
        </div>
      </section>

      {/* Symptoms + What Ed Does + EXIF/WebP Photo */}
      <section className="py-14">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-10 px-4 lg:grid-cols-2">
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-extrabold text-brand-navy">When Should You Call for {service.shortName}?</h2>
              <ul className="mt-4 space-y-2.5">
                {service.symptoms.map((sym) => (
                  <li key={sym} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-brand-red" aria-hidden="true" />
                    <span>{sym}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-extrabold text-brand-navy">What&apos;s Included With Ed The Plumber LLC</h2>
              <ul className="mt-4 space-y-2.5">
                {service.whatWeDo.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
              <h3 className="text-base font-extrabold text-brand-navy">Local Monmouth County Context</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">{service.monmouthContext}</p>
            </div>
          </div>

          <div className="space-y-6">
            <OptimizedPhoto
              imageKey={service.imageKey}
              alt={service.imageAlt}
              caption={service.imageCaption}
              showCaption
              priority
              imgClassName="max-h-[460px] w-full object-cover"
            />
            {service.includeVideo && <VideoFacade />}
          </div>
        </div>
      </section>

      {/* Structured HTML Comparison Table (AIO / GEO Passage Retrieval) */}
      <section className="bg-slate-50 py-14">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-2xl font-extrabold text-brand-navy">{service.comparison.title}</h2>
          <div className="mt-5 overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
            <table className="w-full min-w-[600px] border-collapse text-left text-sm">
              <thead>
                <tr className="bg-brand-navy text-white">
                  {service.comparison.headers.map((h) => (
                    <th key={h} className="px-4 py-3.5 font-bold">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {service.comparison.rows.map((row, idx) => (
                  <tr key={idx} className={idx % 2 === 1 ? "bg-slate-50/70" : "bg-white"}>
                    {row.map((cell, cIdx) => (
                      <td
                        key={cIdx}
                        className={`px-4 py-3.5 ${cIdx === 0 ? "font-bold text-brand-navy" : "text-slate-700"}`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {service.comparison.disclaimer && (
            <p className="mt-3 text-xs text-slate-500">{service.comparison.disclaimer}</p>
          )}
        </div>
      </section>

      {/* Verified Customer Testimonials Relevant to This Service */}
      <section className="py-14">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-2xl font-extrabold text-brand-navy">What Monmouth County Homeowners Say</h2>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            {reviews.map((rev) => (
              <article key={rev.id} className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="text-sm tracking-widest text-brand-gold" aria-hidden="true">
                  &#9733;&#9733;&#9733;&#9733;&#9733;
                </div>
                <p className="mt-2 text-xs font-bold uppercase text-brand-red">{rev.highlight}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-700">&ldquo;{rev.quote}&rdquo;</p>
                <p className="mt-4 text-sm font-extrabold text-brand-navy">&mdash; {rev.author}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Question-Based AEO FAQs */}
      <section className="bg-slate-50 py-14" id="service-faq">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-2xl font-extrabold text-brand-navy">
            Frequently Asked Questions: {service.name} in Monmouth County, NJ
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
            {service.faqs.map((faq) => (
              <article
                key={faq.question}
                className="rounded-xl border border-slate-200 border-l-4 border-l-brand-navy bg-white p-5 shadow-sm"
              >
                <h3 className="text-base font-extrabold text-brand-navy">{faq.question}</h3>
                <p data-faq-answer className="mt-2 text-sm leading-relaxed text-slate-700">
                  {faq.answer}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Bidirectional Service -> Monmouth County Location Cross-Linking */}
      <section className="py-14">
        <div className="mx-auto max-w-6xl px-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <h2 className="text-xl font-extrabold text-brand-navy">
                  Areas We Serve for {service.shortName} in Monmouth County, NJ
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  Licensed dispatch across all Monmouth County towns—select your municipality below:
                </p>
              </div>
              <Link
                href="/service-areas/monmouth-county-nj/"
                className="inline-flex items-center gap-1 text-sm font-bold text-brand-red hover:underline"
              >
                <span>All Monmouth County Areas</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {TIER1_LOCATIONS.map((town) => (
                <Link
                  key={town.slug}
                  href={`/service-areas/${town.slug}/`}
                  className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-brand-navy transition hover:border-brand-red hover:text-brand-red"
                >
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-brand-red" aria-hidden="true" />
                  <span>{town.name}, NJ</span>
                </Link>
              ))}
            </div>

            {supportingGuides.length > 0 && (
              <div className="mt-7 border-t border-slate-100 pt-6">
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
                  <div>
                    <h3 className="text-sm font-extrabold uppercase tracking-wider text-brand-red">
                      Helpful Monmouth County Guides on {service.shortName}
                    </h3>
                    <p className="mt-1 text-xs text-slate-600">
                      Local troubleshooting and homeowner tips related to {service.name}:
                    </p>
                  </div>
                  <Link
                    href="/blog/"
                    className="inline-flex items-center gap-1 text-xs font-bold text-brand-navy hover:text-brand-red hover:underline"
                  >
                    <span>Browse All Blog Guides</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                  {supportingGuides.map((guide) => (
                    <Link
                      key={guide.slug}
                      href={`/blog/${guide.slug}/`}
                      className="group rounded-xl border border-slate-200 bg-slate-50 p-4 transition hover:border-brand-red hover:bg-white hover:shadow-sm"
                    >
                      <p className="text-sm font-extrabold text-brand-navy group-hover:text-brand-red">
                        {guide.title}
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{guide.excerpt}</p>
                      <span className="mt-2.5 inline-flex items-center gap-1 text-xs font-bold text-brand-red">
                        Read Guide ({guide.readTimeMinutes} min)
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {relatedServices.length > 0 && (
              <div className="mt-7 border-t border-slate-100 pt-6">
                <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-500">
                  Related Plumbing Services
                </h3>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {relatedServices.map((rel) => (
                    <Link
                      key={rel.slug}
                      href={`/services/${rel.slug}/`}
                      className="rounded-full border border-slate-200 bg-white px-4 py-1.5 text-sm font-bold text-brand-navy transition hover:border-brand-red hover:text-brand-red"
                    >
                      {rel.name}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="mt-10">
            <OfferCouponBanner />
          </div>
        </div>
      </section>
    </>
  );
}
