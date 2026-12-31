import { FaqItem } from "@/lib/schema";

export interface BlogSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  cornerstoneServiceSlug: string;
  cornerstoneAnchorText: string;
  category: "Emergency & Drains" | "Water & Sewer" | "Heating & Gas" | "Fixtures & Remodels";
  publishedDate: string; // YYYY-MM-DD
  readTimeMinutes: number;
  imageKey: string;
  imageAlt: string;
  imageCaption: string;
  excerpt: string;
  answerFirst: string;
  keyTakeaways: string[];
  sections: BlogSection[];
  faqs: FaqItem[];
  relatedTownSlugs: string[];
}
