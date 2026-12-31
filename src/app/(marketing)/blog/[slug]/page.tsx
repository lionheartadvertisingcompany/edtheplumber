import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, Clock, Layers, MapPin, ShieldCheck } from "lucide-react";
import { BUSINESS, absoluteUrl } from "@/config/business";
import { ALL_BLOG_POSTS, getBlogPostBySlug, getSiblingBlogPosts } from "@/data/blog";
import { getServiceBySlug } from "@/data/services";
import { getLocationBySlug } from "@/data/locations";
import { getImageMeta } from "@/data/images";
import { buildBlogPostGraph } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { OptimizedPhoto } from "@/components/OptimizedPhoto";
import { TrackedPhone } from "@/components/TrackedPhone";
import { TwoStepLeadForm } from "@/components/TwoStepLeadForm";

export function generateStaticParams() {
  return ALL_BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return {};

  const canonical = absoluteUrl(`/blog/${post.slug}/`);
  return {
    title: post.metaTitle,
    description: post.metaDescription,
    alternates: { canonical },
    openGraph: {
      type: "article",
      title: post.metaTitle,
      description: post.metaDescription,
      url: canonical,
      publishedTime: post.publishedDate,
      images: [
        {
          url: absoluteUrl(BUSINESS.brandAssets.ogImageJpg),
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const cornerstone = getServiceBySlug(post.cornerstoneServiceSlug);
  if (!cornerstone) notFound();

  const imgMeta = getImageMeta(post.imageKey);
  const siblings = getSiblingBlogPosts(post.slug, post.cornerstoneServiceSlug);
  const relatedTowns = post.relatedTownSlugs
    .map((ts) => getLocationBySlug(ts))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));

  const schema = buildBlogPostGraph({
    slug: post.slug,
    title: post.title,
    description: post.metaDescription,
    publishedDate: post.publishedDate,
    cornerstoneServiceSlug: cornerstone.slug,
    cornerstoneServiceName: cornerstone.name,
    imagePath: imgMeta.exifOriginal,
    imageCaption: post.imageCaption,
    imageWidth: imgMeta.width,
    imageHeight: imgMeta.height,
    faqs: post.faqs,
  });

  return (
    <>
      <JsonLd data={schema} />

      {/* Article Header */}
      <section className="bg-gradient-to-br from-brand-navy-deep via-brand-navy to-[#3c1016] py-12 text-white">
        <div className="mx-auto max-w-6xl px-4">
          <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-1.5 text-xs font-semibold text-slate-300">
            <Link href="/" className="hover:text-brand-gold">Home</Link>
            <span>/</span>
            <Link href="/blog/" className="hover:text-brand-gold">Blog</Link>
            <span>/</span>
            <Link href={`/services/${cornerstone.slug}/`} className="hover:text-brand-gold">
              {cornerstone.shortName}
            </Link>
          </nav>

          <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-brand-gold-light">
            <span className="rounded-full border border-brand-gold/50 bg-brand-gold/15 px-3 py-1 uppercase tracking-wider">
              {post.category}
            </span>
            <span className="inline-flex items-center gap-1 text-slate-200">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {post.readTimeMinutes} min read
            </span>
            <span className="text-slate-300">Published {post.publishedDate}</span>
            <span className="inline-flex items-center gap-1 text-slate-200">
              <ShieldCheck className="h-3.5 w-3.5 text-brand-gold" aria-hidden="true" />
              Reviewed by NJ Master Plumber #{BUSINESS.licenseNumber}
            </span>
          </div>

          <h1 className="mt-4 max-w-4xl text-3xl font-extrabold leading-tight sm:text-4xl">
            {post.title}
          </h1>
          <p className="mt-3 max-w-3xl text-base text-slate-200">{post.excerpt}</p>
        </div>
      </section>

      {/* Main Article + Sticky Conversion Sidebar */}
      <section className="py-12">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-10 px-4 lg:grid-cols-[1fr_360px]">
          <article className="min-w-0 space-y-8">
            {/* Answer-First AEO Summary Box */}
            <div className="rounded-2xl border border-slate-200 border-l-4 border-l-brand-red bg-slate-50 p-6">
              <span className="text-xs font-extrabold uppercase tracking-wider text-brand-red">
                Short Answer for Monmouth County Homeowners
              </span>
              <p data-aeo-answer className="mt-2 text-base font-medium leading-relaxed text-slate-800">
                {post.answerFirst}
              </p>
            </div>

            {/* Upward Interlink Banner -> Cornerstone Service Page */}
            <div className="flex flex-col justify-between gap-4 rounded-2xl border border-brand-navy/20 bg-brand-navy p-5 text-white sm:flex-row sm:items-center">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-brand-gold">
                  <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                  Main Service Guide
                </span>
                <p className="mt-1 text-sm text-slate-200">
                  Looking for hands-on help instead of troubleshooting? Visit our main{" "}
                  <Link
                    href={`/services/${cornerstone.slug}/`}
                    className="font-extrabold text-brand-gold underline hover:text-white"
                  >
                    {post.cornerstoneAnchorText}
                  </Link>{" "}
                  page for full details and free diagnostics.
                </p>
              </div>
              <Link
                href={`/services/${cornerstone.slug}/`}
                className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg bg-brand-red px-4 py-2.5 text-xs font-extrabold text-white transition hover:bg-brand-red-dark"
              >
                <span>View {cornerstone.shortName}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            {/* Featured Photo */}
            <OptimizedPhoto
              imageKey={post.imageKey}
              alt={post.imageAlt}
              caption={post.imageCaption}
              showCaption
              priority
              imgClassName="max-h-[420px] w-full object-cover"
            />

            {/* Key Takeaways */}
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-lg font-extrabold text-brand-navy">Key Takeaways</h2>
              <ul className="mt-3 space-y-2.5">
                {post.keyTakeaways.map((tk) => (
                  <li key={tk} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                    <span>{tk}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Article Sections */}
            <div className="space-y-8">
              {post.sections.map((sec, idx) => (
                <section key={sec.heading} className="space-y-3">
                  <h2 className="text-2xl font-extrabold text-brand-navy">{sec.heading}</h2>
                  {sec.paragraphs.map((para, pIdx) => (
                    <p key={pIdx} className="text-base leading-relaxed text-slate-700">
                      {para}
                    </p>
                  ))}
                  {sec.bullets && sec.bullets.length > 0 && (
                    <ul className="mt-2 space-y-2 rounded-xl bg-slate-50 p-5">
                      {sec.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2 text-sm leading-relaxed text-slate-700">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-red" aria-hidden="true" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* Contextual Mid-Article Link Back to Cornerstone Service Page */}
                  {idx === 0 && (
                    <p className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700">
                      Need a licensed local pro to inspect this in person? Learn more on our{" "}
                      <Link
                        href={`/services/${cornerstone.slug}/`}
                        className="font-bold text-brand-red underline hover:text-brand-red-dark"
                      >
                        {cornerstone.name}
                      </Link>{" "}
                      service page or call{" "}
                      <TrackedPhone
                        location={`blog-inline-${post.slug}`}
                        className="font-bold text-brand-navy underline"
                      />{" "}
                      for a free on-site look.
                    </p>
                  )}
                </section>
              ))}
            </div>

            {/* Sub-Topic FAQs */}
            <section className="space-y-4 border-t border-slate-200 pt-8">
              <h2 className="text-2xl font-extrabold text-brand-navy">Common Questions About This Topic</h2>
              <div className="space-y-4">
                {post.faqs.map((faq) => (
                  <div
                    key={faq.question}
                    className="rounded-xl border border-slate-200 border-l-4 border-l-brand-navy bg-white p-5 shadow-sm"
                  >
                    <h3 className="text-base font-extrabold text-brand-navy">{faq.question}</h3>
                    <p data-faq-answer className="mt-2 text-sm leading-relaxed text-slate-700">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Bottom Main Service + Related Guides + Local Town Links */}
            <div className="space-y-5 rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-wider text-brand-red">
                  Next Steps &amp; Related Reading
                </span>
                <h2 className="mt-1 text-xl font-extrabold text-brand-navy">
                  Main Service &amp; Related Monmouth County Guides
                </h2>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Link
                  href={`/services/${cornerstone.slug}/`}
                  className="rounded-xl border-2 border-brand-red bg-white p-4 shadow-sm transition hover:bg-brand-red-soft"
                >
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-brand-red">
                    Main Service Page
                  </span>
                  <p className="mt-1 text-base font-extrabold text-brand-navy">{cornerstone.name}</p>
                  <p className="mt-1 text-xs text-slate-600">
                    Free diagnosis, 15% OFF new customers &amp; NJ Lic. #{BUSINESS.licenseNumber}.
                  </p>
                </Link>

                {siblings.map((sib) => (
                  <Link
                    key={sib.slug}
                    href={`/blog/${sib.slug}/`}
                    className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-brand-navy"
                  >
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                      Related Guide
                    </span>
                    <p className="mt-1 text-base font-extrabold text-brand-navy">{sib.title}</p>
                    <span className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-brand-red">
                      Read Guide <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </Link>
                ))}
              </div>

              {relatedTowns.length > 0 && (
                <div className="border-t border-slate-200 pt-4">
                  <p className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-500">
                    Monmouth County Towns Where We Frequently See This Issue
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {relatedTowns.map((town) => (
                      <Link
                        key={town.slug}
                        href={`/service-areas/${town.slug}/`}
                        className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-bold text-brand-navy hover:border-brand-red hover:text-brand-red"
                      >
                        <MapPin className="h-3 w-3 text-brand-red" aria-hidden="true" />
                        <span>{town.displayLabel}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </article>

          {/* Sticky Sidebar Conversion Column */}
          <aside className="space-y-6 lg:sticky lg:top-24">
            <TwoStepLeadForm
              defaultIssue={cornerstone.shortName}
              sourceLabel={`blog-${post.slug}`}
              formTitle="Need Ed to Take a Look?"
              formSubtitle="Free on-site diagnosis • 15% OFF new customers"
              compact
            />

            <div className="rounded-2xl border border-slate-200 bg-brand-navy p-5 text-white">
              <p className="text-xs font-extrabold uppercase tracking-wider text-brand-gold">
                24-Hour Emergency Dispatch
              </p>
              <p className="mt-2 text-sm text-slate-200">
                Active leak, backed-up drain, or no hot water in Monmouth County? Skip the form and call directly.
              </p>
              <TrackedPhone
                location={`blog-sidebar-${post.slug}`}
                showIcon
                label={`Call ${BUSINESS.phoneDisplay}`}
                className="mt-4 flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-brand-red px-4 py-2.5 text-sm font-extrabold text-white hover:bg-brand-red-dark"
              />
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
