import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Clock, Layers } from "lucide-react";
import { BUSINESS, absoluteUrl } from "@/config/business";
import { PLUMBING_SERVICES } from "@/data/services";
import { ALL_BLOG_POSTS, getBlogPostsByService } from "@/data/blog";
import { buildBlogHubGraph } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { OfferCouponBanner } from "@/components/OfferCouponBanner";
import { TrackedPhone } from "@/components/TrackedPhone";

export const metadata: Metadata = {
  title: "Monmouth County Plumbing Tips & Guides | Ed The Plumber LLC Blog",
  description:
    "Straightforward troubleshooting guides, NJ plumbing permit explainers, and seasonal home tips from Master Plumber Ed (#1364700). Organized by service topic so you can get answers fast.",
  alternates: { canonical: absoluteUrl("/blog/") },
  openGraph: {
    title: "Monmouth County Plumbing Tips & Guides | Ed The Plumber LLC Blog",
    description:
      "26 practical Monmouth County plumbing guides linked directly to our licensed services—covering drains, water heaters, water mains, boilers, gas safety, leaks, and NJ permits.",
    url: absoluteUrl("/blog/"),
    images: [
      {
        url: absoluteUrl(BUSINESS.brandAssets.ogImageJpg),
        width: 1200,
        height: 630,
        alt: "Ed The Plumber LLC — Monmouth County Plumbing Guides & Blog",
      },
    ],
  },
};

export default function BlogHubPage() {
  const schema = buildBlogHubGraph(
    ALL_BLOG_POSTS.map((p) => ({
      slug: p.slug,
      title: p.title,
      publishedDate: p.publishedDate,
    })),
  );

  return (
    <>
      <JsonLd data={schema} />

      {/* Hero */}
      <section className="bg-gradient-to-br from-brand-navy-deep via-brand-navy to-[#3c1016] py-14 text-white">
        <div className="mx-auto max-w-6xl px-4">
          <nav aria-label="Breadcrumb" className="mb-4 text-xs font-semibold text-slate-300">
            <Link href="/" className="hover:text-brand-gold">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-brand-gold">Plumbing Guides Blog</span>
          </nav>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-gold/50 bg-brand-gold/15 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-brand-gold-light">
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            {ALL_BLOG_POSTS.length} Local Guides Across {PLUMBING_SERVICES.length} Plumbing Topics
          </span>
          <h1 className="mt-3 text-3xl font-extrabold sm:text-4xl lg:text-5xl">
            Monmouth County Plumbing Guides &amp; Homeowner Advice
          </h1>
          <p data-aeo-answer className="mt-4 max-w-3xl text-base leading-relaxed text-slate-200 sm:text-lg">
            Plain-English answers from NJ Master Plumber Ed (Lic. #{BUSINESS.licenseNumber}) on what actually happens
            inside Monmouth County basements, crawlspaces, and kitchens. Every article links straight back to its main
            service page so you can read up first or call{" "}
            <strong className="text-brand-gold">{BUSINESS.phoneDisplay}</strong> when you want Ed to take a look.
          </p>
        </div>
      </section>

      {/* Quick Jump Directory to Topic Clusters */}
      <section className="border-b border-slate-200 bg-slate-50 py-6">
        <div className="mx-auto max-w-6xl px-4">
          <p className="mb-3 text-xs font-extrabold uppercase tracking-wider text-slate-500">
            Jump to a Plumbing Topic
          </p>
          <div className="flex flex-wrap gap-2">
            {PLUMBING_SERVICES.map((svc) => (
              <a
                key={svc.slug}
                href={`#cluster-${svc.slug}`}
                className="rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-bold text-brand-navy transition hover:border-brand-red hover:text-brand-red"
              >
                {svc.shortName}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Cornerstone Topic Clusters */}
      <section className="py-14">
        <div className="mx-auto max-w-6xl space-y-12 px-4">
          {PLUMBING_SERVICES.map((svc) => {
            const posts = getBlogPostsByService(svc.slug);
            if (posts.length === 0) return null;

            return (
              <div
                key={svc.slug}
                id={`cluster-${svc.slug}`}
                className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
              >
                <div className="flex flex-col justify-between gap-3 border-b border-slate-100 pb-4 sm:flex-row sm:items-end">
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-brand-red">
                      <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                      Main Service &bull; {svc.category}
                    </span>
                    <h2 className="mt-1 text-2xl font-extrabold text-brand-navy">
                      <Link href={`/services/${svc.slug}/`} className="hover:text-brand-red">
                        {svc.name}
                      </Link>
                    </h2>
                  </div>

                  <Link
                    href={`/services/${svc.slug}/`}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-brand-navy px-4 py-2 text-xs font-extrabold text-white transition hover:bg-brand-red"
                  >
                    <span>Main {svc.shortName} Service Page</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>

                <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
                  {posts.map((post) => (
                    <article
                      key={post.slug}
                      className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/70 p-5 transition hover:border-brand-red/50 hover:bg-white hover:shadow-sm"
                    >
                      <div>
                        <div className="flex items-center gap-3 text-xs font-semibold text-slate-500">
                          <span className="inline-flex items-center gap-1">
                            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                            {post.readTimeMinutes} min read
                          </span>
                          <span>&bull;</span>
                          <span>{post.publishedDate}</span>
                        </div>
                        <h3 className="mt-2 text-lg font-extrabold leading-snug text-brand-navy">
                          <Link href={`/blog/${post.slug}/`} className="hover:text-brand-red">
                            {post.title}
                          </Link>
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-slate-600">{post.excerpt}</p>
                      </div>

                      <div className="mt-4 pt-3 border-t border-slate-200/70">
                        <Link
                          href={`/blog/${post.slug}/`}
                          className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-red hover:underline"
                        >
                          <span>Read Full Guide</span>
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="bg-slate-50 py-12">
        <div className="mx-auto max-w-6xl px-4">
          <OfferCouponBanner ctaHref="/contact/#quote-form" />
          <div className="mt-6 text-center">
            <TrackedPhone
              location="blog-hub-footer-cta"
              showIcon
              label={`Have a Plumbing Question? Call ${BUSINESS.phoneDisplay}`}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-brand-red px-6 py-3 text-sm font-extrabold text-white shadow-md hover:bg-brand-red-dark"
            />
          </div>
        </div>
      </section>
    </>
  );
}
