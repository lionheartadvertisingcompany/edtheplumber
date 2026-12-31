import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";
import piexif from "piexifjs";

interface ManifestItem {
  key: string;
  sourceFile: string;
  seoSlug: string;
  title: string;
  caption: string;
  alt: string;
  keywords: string[];
  town: string;
  gps: { latitude: number; longitude: number };
  sourceType: string;
  prompt: string;
}

const ROOT = process.cwd();
const MANIFEST_PATH = path.join(ROOT, "assets", "image-manifest.json");
const WEB_DIR = path.join(ROOT, "public", "images", "web");
const EXIF_DIR = path.join(ROOT, "public", "images", "exif-originals");
const META_OUT = path.join(ROOT, "src", "data", "generated-image-meta.json");

const RESPONSIVE_WIDTHS = [400, 800, 1200];

function toDmsRational(decimal: number): [[number, number], [number, number], [number, number]] {
  const abs = Math.abs(decimal);
  const deg = Math.floor(abs);
  const minFloat = (abs - deg) * 60;
  const min = Math.floor(minFloat);
  const sec = Math.round((minFloat - min) * 60 * 100);
  return [
    [deg, 1],
    [min, 1],
    [sec, 100],
  ];
}

function encodeUtf16LeNull(str: string): number[] {
  const bytes: number[] = [];
  for (let i = 0; i < str.length; i++) {
    const code = str.charCodeAt(i);
    bytes.push(code & 0xff, (code >> 8) & 0xff);
  }
  bytes.push(0, 0);
  return bytes;
}

async function main() {
  fs.mkdirSync(WEB_DIR, { recursive: true });
  fs.mkdirSync(EXIF_DIR, { recursive: true });

  const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, "utf-8")) as ManifestItem[];
  const year = new Date().getFullYear();
  const outputMeta: Record<
    string,
    {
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
  > = {};

  for (const item of manifest) {
    const srcPath = path.join(ROOT, item.sourceFile);
    if (!fs.existsSync(srcPath)) {
      throw new Error(`Missing source image for "${item.key}": ${srcPath}`);
    }

    const baseImage = sharp(srcPath).rotate();
    const meta = await baseImage.metadata();
    const srcWidth = meta.width || 1200;
    const srcHeight = meta.height || 800;

    // 1. Produce EXIF/GPS/IPTC-enriched original JPEG for GBP uploads, citations & contentUrl
    const maxExifWidth = Math.min(srcWidth, 1600);
    const jpegBuf = await sharp(srcPath)
      .rotate()
      .resize({ width: maxExifWidth, withoutEnlargement: true })
      .jpeg({ quality: 90, mozjpeg: false })
      .toBuffer();

    const exifMeta = await sharp(jpegBuf).metadata();
    const finalW = exifMeta.width || srcWidth;
    const finalH = exifMeta.height || srcHeight;

    const copyrightStr = `Copyright ${year} Ed The Plumber LLC — NJ Master Plumber License #1364700`;
    const exifObj = {
      "0th": {
        [piexif.ImageIFD.ImageDescription]: item.caption,
        [piexif.ImageIFD.Artist]: "Ed The Plumber LLC (NJ Master Plumber #1364700)",
        [piexif.ImageIFD.Copyright]: copyrightStr,
        [piexif.ImageIFD.Software]: "Ed The Plumber LLC Media Pipeline",
        [piexif.ImageIFD.XPTitle]: encodeUtf16LeNull(item.title),
        [piexif.ImageIFD.XPKeywords]: encodeUtf16LeNull(item.keywords.join("; ")),
        [piexif.ImageIFD.XPSubject]: encodeUtf16LeNull(`${item.title} — ${item.town}`),
      },
      Exif: {},
      GPS: {
        [piexif.GPSIFD.GPSLatitudeRef]: item.gps.latitude >= 0 ? "N" : "S",
        [piexif.GPSIFD.GPSLatitude]: toDmsRational(item.gps.latitude),
        [piexif.GPSIFD.GPSLongitudeRef]: item.gps.longitude >= 0 ? "E" : "W",
        [piexif.GPSIFD.GPSLongitude]: toDmsRational(item.gps.longitude),
      },
    };

    const exifBytes = piexif.dump(exifObj);
    const taggedBinary = piexif.insert(exifBytes, jpegBuf.toString("binary"));
    const exifOutPath = path.join(EXIF_DIR, `${item.seoSlug}.jpg`);
    fs.writeFileSync(exifOutPath, Buffer.from(taggedBinary, "binary"));

    // 2. Produce responsive WebP & AVIF assets (400w, 800w, 1200w) in /public/images/web/
    const generatedWidths: number[] = [];
    for (const w of RESPONSIVE_WIDTHS) {
      const targetW = Math.min(w, finalW);
      if (generatedWidths.includes(targetW)) continue;
      generatedWidths.push(targetW);

      const resized = sharp(srcPath).rotate().resize({ width: targetW, withoutEnlargement: true });
      await resized.clone().webp({ quality: 84, effort: 5 }).toFile(path.join(WEB_DIR, `${item.seoSlug}-${w}w.webp`));
      await resized.clone().avif({ quality: 62, effort: 4 }).toFile(path.join(WEB_DIR, `${item.seoSlug}-${w}w.avif`));
    }

    // Default clean full-width web asset (<= 1200px)
    const defaultResize = sharp(srcPath).rotate().resize({ width: Math.min(1200, finalW), withoutEnlargement: true });
    await defaultResize.clone().webp({ quality: 84, effort: 5 }).toFile(path.join(WEB_DIR, `${item.seoSlug}.webp`));
    await defaultResize.clone().avif({ quality: 62, effort: 4 }).toFile(path.join(WEB_DIR, `${item.seoSlug}.avif`));
    const defMeta = await sharp(path.join(WEB_DIR, `${item.seoSlug}.webp`)).metadata();

    outputMeta[item.key] = {
      seoSlug: item.seoSlug,
      width: defMeta.width || finalW,
      height: defMeta.height || finalH,
      webpDefault: `/images/web/${item.seoSlug}.webp`,
      avifDefault: `/images/web/${item.seoSlug}.avif`,
      exifOriginal: `/images/exif-originals/${item.seoSlug}.jpg`,
      widths: RESPONSIVE_WIDTHS.filter((w) => fs.existsSync(path.join(WEB_DIR, `${item.seoSlug}-${w}w.webp`))),
      alt: item.alt,
      caption: item.caption,
      town: item.town,
      gps: item.gps,
    };

    console.log(
      `✓ ${item.key} -> web/${item.seoSlug}.{webp,avif} (${defMeta.width}x${defMeta.height}) + exif-originals/${item.seoSlug}.jpg (GPS ${item.gps.latitude}, ${item.gps.longitude})`,
    );
  }

  fs.mkdirSync(path.dirname(META_OUT), { recursive: true });
  fs.writeFileSync(META_OUT, JSON.stringify(outputMeta, null, 2) + "\n", "utf-8");
  console.log(`\nWrote image metadata map to ${path.relative(ROOT, META_OUT)} (${Object.keys(outputMeta).length} assets)`);
}

main().catch((err) => {
  console.error("Image optimization pipeline failed:", err);
  process.exit(1);
});
