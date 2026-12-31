import rawMeta from "@/data/generated-image-meta.json";

export interface OptimizedImageMeta {
  seoSlug: string;
  width: number;
  height: number;
  webpDefault: string;
  avifDefault: string;
  exifOriginal: string;
  widths: number[];
  alt: string;
  caption: string;
  town: string;
  gps: { latitude: number; longitude: number };
}

const IMAGE_MAP = rawMeta as Record<string, OptimizedImageMeta>;

export function getImageMeta(key: string): OptimizedImageMeta {
  return IMAGE_MAP[key] || IMAGE_MAP["kitchen-remodel"];
}

export const ALL_OPTIMIZED_IMAGES: Array<{ key: string } & OptimizedImageMeta> = Object.entries(IMAGE_MAP).map(
  ([key, val]) => ({ key, ...val }),
);
