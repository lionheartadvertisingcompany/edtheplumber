import type { MetadataRoute } from "next";
import { BUSINESS, absoluteUrl } from "@/config/business";
import { PLUMBING_SERVICES } from "@/data/services";
import { ALL_LOCATIONS } from "@/data/locations";
import { ALL_BLOG_POSTS } from "@/data/blog";
import { getImageMeta } from "@/data/images";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const coreEntries: MetadataRoute.Sitemap = [
    {
      url: absoluteUrl("/"),
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1.0,
      images: [
        absoluteUrl(BUSINESS.brandAssets.ogImageJpg),
        absoluteUrl(BUSINESS.brandAssets.logoPng),
      ],
    },
    {
      url: absoluteUrl("/services/"),
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.95,
    },
    {
      url: absoluteUrl("/service-areas/monmouth-county-nj/"),
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.95,
    },
    {
      url: absoluteUrl("/blog/"),
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: absoluteUrl("/about/"),
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: absoluteUrl("/contact/"),
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.85,
    },
  ];

  const serviceEntries: MetadataRoute.Sitemap = PLUMBING_SERVICES.map((svc) => {
    const img = getImageMeta(svc.imageKey);
    return {
      url: absoluteUrl(`/services/${svc.slug}/`),
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.9,
      images: [absoluteUrl(img.exifOriginal)],
    };
  });

  const locationEntries: MetadataRoute.Sitemap = ALL_LOCATIONS.map((loc) => {
    const img = getImageMeta(loc.imageKey);
    return {
      url: absoluteUrl(`/service-areas/${loc.slug}/`),
      lastModified: now,
      changeFrequency: "monthly",
      priority: loc.tier === "tier1" ? 0.85 : 0.8,
      images: [absoluteUrl(img.exifOriginal)],
    };
  });

  const blogEntries: MetadataRoute.Sitemap = ALL_BLOG_POSTS.map((post) => {
    const img = getImageMeta(post.imageKey);
    return {
      url: absoluteUrl(`/blog/${post.slug}/`),
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.75,
      images: [absoluteUrl(img.exifOriginal)],
    };
  });

  return [...coreEntries, ...serviceEntries, ...locationEntries, ...blogEntries];
}
