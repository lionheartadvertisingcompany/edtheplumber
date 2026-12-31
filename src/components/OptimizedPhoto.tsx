import { getImageMeta } from "@/data/images";

interface OptimizedPhotoProps {
  imageKey: string;
  alt?: string;
  caption?: string;
  showCaption?: boolean;
  priority?: boolean;
  sizes?: string;
  className?: string;
  imgClassName?: string;
  figureClassName?: string;
}

export function OptimizedPhoto({
  imageKey,
  alt,
  caption,
  showCaption = false,
  priority = false,
  sizes = "(max-width: 768px) 100vw, 50vw",
  className = "",
  imgClassName = "",
  figureClassName = "",
}: OptimizedPhotoProps) {
  const meta = getImageMeta(imageKey);
  const avifSrcSet = meta.widths.map((w) => `/images/web/${meta.seoSlug}-${w}w.avif ${w}w`).join(", ");
  const webpSrcSet = meta.widths.map((w) => `/images/web/${meta.seoSlug}-${w}w.webp ${w}w`).join(", ");

  const picture = (
    <picture className={className}>
      {avifSrcSet && <source type="image/avif" srcSet={avifSrcSet} sizes={sizes} />}
      {webpSrcSet && <source type="image/webp" srcSet={webpSrcSet} sizes={sizes} />}
      <img
        src={meta.webpDefault}
        alt={alt || meta.alt}
        width={meta.width}
        height={meta.height}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding={priority ? "sync" : "async"}
        className={imgClassName || "h-full w-full object-cover"}
      />
    </picture>
  );

  if (!showCaption) {
    return picture;
  }

  return (
    <figure className={figureClassName || "overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"}>
      {picture}
      <figcaption className="px-4 py-3 text-sm font-semibold text-brand-navy">
        {caption || meta.caption}
      </figcaption>
    </figure>
  );
}
