import { BUSINESS, absoluteUrl } from "@/config/business";
import { PRIMARY_PROJECT_VIDEO, SiteVideo } from "@/data/videos";

export interface FaqItem {
  question: string;
  answer: string;
}

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export interface SchemaCity {
  name: string;
  sameAs?: string;
  postalCodes: string[];
  geo?: { latitude: number; longitude: number };
}

export interface ServiceSchemaInput {
  slug: string;
  name: string;
  serviceType: string;
  description: string;
  imagePath: string;
  imageCaption: string;
  imageWidth: number;
  imageHeight: number;
  faqs: FaqItem[];
  includeVideo?: boolean;
}

export interface LocationSchemaInput {
  slug: string;
  name: string;
  pageTitle: string;
  description: string;
  postalCodes: string[];
  geo: { latitude: number; longitude: number };
  sameAs?: string;
  imagePath: string;
  imageCaption: string;
  imageWidth: number;
  imageHeight: number;
  faqs: FaqItem[];
  serviceNames: string[];
  coveredCities?: SchemaCity[];
}

export const ORG_ID = `${BUSINESS.domain}/#organization`;
export const WEBSITE_ID = `${BUSINESS.domain}/#website`;
export const LOGO_ID = `${BUSINESS.domain}/#logo`;
export const OG_IMAGE_ID = `${BUSINESS.domain}/#og-image`;

export function buildOrganizationNode(areaCities: SchemaCity[] = [], serviceNames: string[] = []) {
  const sameAs: string[] = [
    BUSINESS.socials.facebook,
    BUSINESS.socials.instagram,
    BUSINESS.socials.youtube,
  ];
  if (BUSINESS.optional.gbpUrl) sameAs.push(BUSINESS.optional.gbpUrl);
  if (BUSINESS.optional.yelpUrl) sameAs.push(BUSINESS.optional.yelpUrl);
  if (BUSINESS.optional.bbbUrl) sameAs.push(BUSINESS.optional.bbbUrl);
  if (BUSINESS.optional.linkedinUrl) sameAs.push(BUSINESS.optional.linkedinUrl);

  const address: Record<string, unknown> = {
    "@type": "PostalAddress",
    addressLocality: "Monmouth County",
    addressRegion: "NJ",
    addressCountry: "US",
  };
  if (BUSINESS.optional.streetAddress) address.streetAddress = BUSINESS.optional.streetAddress;
  if (BUSINESS.optional.postalCode) address.postalCode = BUSINESS.optional.postalCode;

  const areaServed: Array<Record<string, unknown>> = [
    {
      "@type": "AdministrativeArea",
      name: "Monmouth County, New Jersey",
      sameAs: "https://en.wikipedia.org/wiki/Monmouth_County,_New_Jersey",
    },
    ...areaCities.map((city) => ({
      "@type": "City",
      name: `${city.name}, NJ`,
      ...(city.sameAs ? { sameAs: city.sameAs } : {}),
    })),
  ];

  const node: Record<string, unknown> = {
    "@type": ["Plumber", "HomeAndConstructionBusiness"],
    "@id": ORG_ID,
    name: BUSINESS.name,
    url: absoluteUrl("/"),
    telephone: BUSINESS.phoneE164,
    priceRange: "$$",
    description:
      "Ed The Plumber LLC is a licensed and insured New Jersey Master Plumber (License #1364700) serving Monmouth County, New Jersey with 24-hour emergency plumbing, drain cleaning, water heaters, water mains, underground sewers, boilers, gas line repairs, and leak repair.",
    logo: {
      "@type": "ImageObject",
      "@id": LOGO_ID,
      url: absoluteUrl(BUSINESS.brandAssets.logoPng),
      contentUrl: absoluteUrl(BUSINESS.brandAssets.logoPng),
      width: 600,
      height: 659,
      caption: "Ed The Plumber LLC Official Shield Logo — Licensed Master Plumber in Monmouth County, NJ",
    },
    image: [
      {
        "@type": "ImageObject",
        "@id": OG_IMAGE_ID,
        url: absoluteUrl(BUSINESS.brandAssets.ogImageJpg),
        contentUrl: absoluteUrl(BUSINESS.brandAssets.ogImageJpg),
        width: 1200,
        height: 630,
        caption: "Ed The Plumber LLC — Licensed Master Plumber (NJ Lic. #1364700) serving Monmouth County, New Jersey",
      },
      {
        "@type": "ImageObject",
        url: absoluteUrl(BUSINESS.brandAssets.logoSquareWebp),
        width: 800,
        height: 800,
        caption: "Ed The Plumber LLC Emblem",
      },
    ],
    address,
    geo: {
      "@type": "GeoCoordinates",
      latitude: BUSINESS.countyCenterGeo.latitude,
      longitude: BUSINESS.countyCenterGeo.longitude,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "00:00",
        closes: "23:59",
        description: "24-hour emergency plumbing service — call (732) 796-8722 for emergencies.",
      },
    ],
    hasCredential: {
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "license",
      name: BUSINESS.licenseFull,
    },
    areaServed,
    sameAs,
  };

  if (serviceNames.length > 0) {
    node.hasOfferCatalog = {
      "@type": "OfferCatalog",
      name: "Plumbing Services in Monmouth County, NJ",
      itemListElement: [
        ...serviceNames.map((svc) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: svc,
          },
        })),
        {
          "@type": "Offer",
          name: BUSINESS.offers.freeDiagnosis.headline,
          price: "0",
          priceCurrency: "USD",
          description: BUSINESS.offers.freeDiagnosis.detail,
        },
        {
          "@type": "Offer",
          name: BUSINESS.offers.newCustomerDiscount.headline,
          description: BUSINESS.offers.newCustomerDiscount.detail,
        },
      ],
    };
  }

  // Only emit AggregateRating when a verified external rating source is configured
  if (BUSINESS.optional.verifiedRating) {
    node.aggregateRating = {
      "@type": "AggregateRating",
      ratingValue: BUSINESS.optional.verifiedRating.ratingValue,
      reviewCount: BUSINESS.optional.verifiedRating.reviewCount,
      bestRating: 5,
      worstRating: 1,
    };
  }

  return node;
}

export function buildWebSiteNode() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: absoluteUrl("/"),
    name: BUSINESS.name,
    publisher: { "@id": ORG_ID },
    inLanguage: "en-US",
  };
}

export function buildBreadcrumbNode(id: string, items: BreadcrumbItem[]) {
  return {
    "@type": "BreadcrumbList",
    "@id": id,
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function buildFaqNode(id: string, faqs: FaqItem[]) {
  return {
    "@type": "FAQPage",
    "@id": id,
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildVideoNode(video: SiteVideo, pagePath: string) {
  const pageUrl = absoluteUrl(pagePath);
  return {
    "@type": "VideoObject",
    "@id": `${pageUrl}#video`,
    name: video.title,
    description: video.description,
    thumbnailUrl: [absoluteUrl(video.thumbnailPath)],
    uploadDate: video.uploadDate,
    duration: video.durationIso,
    embedUrl: `https://www.youtube-nocookie.com/embed/${video.youtubeId}`,
    contentUrl: video.watchUrl,
    publisher: { "@id": ORG_ID },
    hasPart: video.keyMoments.map((clip) => ({
      "@type": "Clip",
      name: clip.name,
      startOffset: clip.startOffset,
      endOffset: clip.endOffset,
      url: `${video.watchUrl}&t=${clip.startOffset}`,
    })),
  };
}

export function buildHomeGraph(
  areaCities: SchemaCity[],
  serviceNames: string[],
  faqs: FaqItem[],
) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildOrganizationNode(areaCities, serviceNames),
      buildWebSiteNode(),
      {
        "@type": "WebPage",
        "@id": `${absoluteUrl("/")}#webpage`,
        url: absoluteUrl("/"),
        name: "Ed The Plumber LLC | Licensed Master Plumber in Monmouth County, NJ",
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": ORG_ID },
        primaryImageOfPage: { "@id": OG_IMAGE_ID },
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: ["h1", "[data-aeo-answer]", "[data-faq-answer]"],
        },
        inLanguage: "en-US",
      },
      buildVideoNode(PRIMARY_PROJECT_VIDEO, "/"),
      buildFaqNode(`${absoluteUrl("/")}#faq`, faqs),
    ],
  };
}

export function buildServiceGraph(input: ServiceSchemaInput, areaCities: SchemaCity[]) {
  const path = `/services/${input.slug}/`;
  const url = absoluteUrl(path);
  const imageId = `${url}#primaryimage`;
  const breadcrumbId = `${url}#breadcrumb`;

  const graph: Array<Record<string, unknown>> = [
    buildWebSiteNode(),
    buildOrganizationNode(areaCities),
    {
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: `${input.name} in Monmouth County, NJ | ${BUSINESS.name}`,
      isPartOf: { "@id": WEBSITE_ID },
      about: { "@id": `${url}#service` },
      primaryImageOfPage: { "@id": imageId },
      breadcrumb: { "@id": breadcrumbId },
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: ["h1", "[data-aeo-answer]", "[data-faq-answer]"],
      },
      inLanguage: "en-US",
    },
    {
      "@type": "ImageObject",
      "@id": imageId,
      url: absoluteUrl(input.imagePath),
      contentUrl: absoluteUrl(input.imagePath),
      width: input.imageWidth,
      height: input.imageHeight,
      caption: input.imageCaption,
      contentLocation: {
        "@type": "AdministrativeArea",
        name: "Monmouth County, New Jersey",
      },
    },
    {
      "@type": "Service",
      "@id": `${url}#service`,
      name: input.name,
      serviceType: input.serviceType,
      description: input.description,
      provider: { "@id": ORG_ID },
      areaServed: {
        "@type": "AdministrativeArea",
        name: "Monmouth County, New Jersey",
        sameAs: "https://en.wikipedia.org/wiki/Monmouth_County,_New_Jersey",
      },
      image: { "@id": imageId },
      offers: [
        {
          "@type": "Offer",
          name: BUSINESS.offers.freeDiagnosis.headline,
          price: "0",
          priceCurrency: "USD",
          description: BUSINESS.offers.freeDiagnosis.detail,
        },
        {
          "@type": "Offer",
          name: BUSINESS.offers.newCustomerDiscount.headline,
          description: BUSINESS.offers.newCustomerDiscount.detail,
        },
      ],
    },
    buildBreadcrumbNode(breadcrumbId, [
      { name: "Home", path: "/" },
      { name: "Services", path: "/services/" },
      { name: input.name, path },
    ]),
    buildFaqNode(`${url}#faq`, input.faqs),
  ];

  if (input.includeVideo) {
    graph.push(buildVideoNode(PRIMARY_PROJECT_VIDEO, path));
  }

  return { "@context": "https://schema.org", "@graph": graph };
}

export function buildLocationGraph(input: LocationSchemaInput) {
  const path = `/service-areas/${input.slug}/`;
  const url = absoluteUrl(path);
  const imageId = `${url}#primaryimage`;
  const breadcrumbId = `${url}#breadcrumb`;

  const areaServedNodes =
    input.coveredCities && input.coveredCities.length > 0
      ? input.coveredCities.map((c) => ({
          "@type": "City",
          name: `${c.name}, NJ`,
          ...(c.sameAs ? { sameAs: c.sameAs } : {}),
        }))
      : [
          {
            "@type": "City",
            name: `${input.name}, NJ`,
            ...(input.sameAs ? { sameAs: input.sameAs } : {}),
          },
        ];

  return {
    "@context": "https://schema.org",
    "@graph": [
      buildWebSiteNode(),
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: input.pageTitle,
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": `${url}#local-plumber` },
        primaryImageOfPage: { "@id": imageId },
        breadcrumb: { "@id": breadcrumbId },
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: ["h1", "[data-aeo-answer]", "[data-faq-answer]"],
        },
        inLanguage: "en-US",
      },
      {
        "@type": "ImageObject",
        "@id": imageId,
        url: absoluteUrl(input.imagePath),
        contentUrl: absoluteUrl(input.imagePath),
        width: input.imageWidth,
        height: input.imageHeight,
        caption: input.imageCaption,
        contentLocation: {
          "@type": "Place",
          name: `${input.name}, NJ`,
          geo: {
            "@type": "GeoCoordinates",
            latitude: input.geo.latitude,
            longitude: input.geo.longitude,
          },
        },
      },
      {
        "@type": ["Plumber", "Service"],
        "@id": `${url}#local-plumber`,
        name: `${BUSINESS.name} — ${input.name}, NJ`,
        description: input.description,
        url,
        telephone: BUSINESS.phoneE164,
        priceRange: "$$",
        provider: { "@id": ORG_ID },
        parentOrganization: { "@id": ORG_ID },
        logo: { "@id": LOGO_ID },
        image: { "@id": imageId },
        address: {
          "@type": "PostalAddress",
          addressLocality: input.name,
          addressRegion: "NJ",
          postalCode: input.postalCodes[0],
          addressCountry: "US",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: input.geo.latitude,
          longitude: input.geo.longitude,
        },
        areaServed: areaServedNodes,
        hasCredential: {
          "@type": "EducationalOccupationalCredential",
          credentialCategory: "license",
          name: BUSINESS.licenseFull,
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: `Plumbing Services in ${input.name}, NJ`,
          itemListElement: input.serviceNames.map((svc) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: `${svc} in ${input.name}, NJ` },
          })),
        },
      },
      buildBreadcrumbNode(breadcrumbId, [
        { name: "Home", path: "/" },
        { name: "Monmouth County Service Areas", path: "/service-areas/monmouth-county-nj/" },
        { name: `${input.name}, NJ`, path },
      ]),
      buildFaqNode(`${url}#faq`, input.faqs),
    ],
  };
}

export interface BlogPostSchemaInput {
  slug: string;
  title: string;
  description: string;
  publishedDate: string;
  cornerstoneServiceSlug: string;
  cornerstoneServiceName: string;
  imagePath: string;
  imageCaption: string;
  imageWidth: number;
  imageHeight: number;
  faqs: FaqItem[];
}

export function buildBlogHubGraph(
  posts: Array<{ slug: string; title: string; publishedDate: string }>,
) {
  const url = absoluteUrl("/blog/");
  const breadcrumbId = `${url}#breadcrumb`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      buildWebSiteNode(),
      buildOrganizationNode(),
      {
        "@type": ["Blog", "CollectionPage"],
        "@id": `${url}#blog`,
        url,
        name: "Monmouth County Plumbing Guides & Advice | Ed The Plumber LLC Blog",
        description:
          "Practical plumbing guides for Monmouth County, NJ homeowners written around our core services: emergency shutoffs, drain care, water heaters, water mains, boilers, gas safety, and NJ plumbing permits.",
        isPartOf: { "@id": WEBSITE_ID },
        publisher: { "@id": ORG_ID },
        breadcrumb: { "@id": breadcrumbId },
        inLanguage: "en-US",
        blogPost: posts.map((p) => ({
          "@type": "BlogPosting",
          headline: p.title,
          url: absoluteUrl(`/blog/${p.slug}/`),
          datePublished: p.publishedDate,
        })),
      },
      buildBreadcrumbNode(breadcrumbId, [
        { name: "Home", path: "/" },
        { name: "Plumbing Guides Blog", path: "/blog/" },
      ]),
    ],
  };
}

export function buildBlogPostGraph(input: BlogPostSchemaInput) {
  const path = `/blog/${input.slug}/`;
  const url = absoluteUrl(path);
  const serviceUrl = absoluteUrl(`/services/${input.cornerstoneServiceSlug}/`);
  const imageId = `${url}#primaryimage`;
  const breadcrumbId = `${url}#breadcrumb`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      buildWebSiteNode(),
      buildOrganizationNode(),
      {
        "@type": "ImageObject",
        "@id": imageId,
        url: absoluteUrl(input.imagePath),
        contentUrl: absoluteUrl(input.imagePath),
        width: input.imageWidth,
        height: input.imageHeight,
        caption: input.imageCaption,
      },
      {
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        mainEntityOfPage: { "@type": "WebPage", "@id": url },
        isPartOf: { "@id": `${absoluteUrl("/blog/")}#blog` },
        headline: input.title,
        description: input.description,
        datePublished: input.publishedDate,
        dateModified: input.publishedDate,
        author: { "@id": ORG_ID },
        publisher: { "@id": ORG_ID },
        image: { "@id": imageId },
        about: {
          "@type": "Service",
          "@id": `${serviceUrl}#service`,
          name: input.cornerstoneServiceName,
          url: serviceUrl,
        },
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: ["h1", "[data-aeo-answer]", "[data-faq-answer]"],
        },
        inLanguage: "en-US",
      },
      buildBreadcrumbNode(breadcrumbId, [
        { name: "Home", path: "/" },
        { name: "Blog", path: "/blog/" },
        { name: input.title, path },
      ]),
      buildFaqNode(`${url}#faq`, input.faqs),
    ],
  };
}
