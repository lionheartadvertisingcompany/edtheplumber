import fs from "node:fs";
import path from "node:path";
import piexif from "piexifjs";

const ROOT = process.cwd();
const APP_BUILD_DIR = path.join(ROOT, ".next", "server", "app");
const PUBLIC_DIR = path.join(ROOT, "public");

function collectHtmlFiles(dir: string): string[] {
  const out: string[] = [];
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...collectHtmlFiles(full));
    } else if (entry.isFile() && entry.name.endsWith(".html")) {
      out.push(full);
    }
  }
  return out;
}

function validateJsonLdBlocks(htmlPath: string): { blocks: number; types: string[] } {
  const html = fs.readFileSync(htmlPath, "utf-8");
  const rel = path.relative(APP_BUILD_DIR, htmlPath);
  const isLp = rel.includes(`${path.sep}lp${path.sep}`) || rel.startsWith("lp");
  const isSystemPage = rel.includes("_not-found");

  if (isLp) {
    if (!/content="noindex,\s*nofollow"/i.test(html)) {
      throw new Error(`Paid landing page missing noindex, nofollow meta: ${rel}`);
    }
    return { blocks: 0, types: ["noindex-lp"] };
  }

  if (isSystemPage) {
    return { blocks: 0, types: [] };
  }

  const regex = /<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi;
  let match: RegExpExecArray | null;
  let blocks = 0;
  const types: string[] = [];

  while ((match = regex.exec(html)) !== null) {
    blocks++;
    const parsed = JSON.parse(match[1]) as { "@context"?: string; "@graph"?: Array<Record<string, unknown>> };
    if (parsed["@context"] !== "https://schema.org") {
      throw new Error(`Invalid @context in ${rel}`);
    }
    if (!Array.isArray(parsed["@graph"]) || parsed["@graph"].length === 0) {
      throw new Error(`Empty @graph in ${rel}`);
    }
    for (const node of parsed["@graph"]) {
      const nodeType = node["@type"];
      if (!nodeType) throw new Error(`Missing @type in node of ${rel}`);
      const typeLabel = Array.isArray(nodeType) ? nodeType.join("+") : String(nodeType);
      types.push(typeLabel);

      if (typeLabel.includes("FAQPage")) {
        const items = node.mainEntity as Array<Record<string, unknown>> | undefined;
        if (!items || items.length === 0) throw new Error(`Empty FAQPage in ${rel}`);
        for (const q of items) {
          const ans = q.acceptedAnswer as Record<string, unknown> | undefined;
          if (!q.name || !ans?.text) throw new Error(`Malformed FAQ Question/Answer in ${rel}`);
        }
      }

      if (typeLabel.includes("VideoObject")) {
        if (!node.name || !node.thumbnailUrl || !node.uploadDate || !node.embedUrl) {
          throw new Error(`Missing required VideoObject properties in ${rel}`);
        }
      }
    }
  }

  if (blocks === 0) {
    throw new Error(`Zero JSON-LD blocks found on indexable page: ${rel}`);
  }
  return { blocks, types };
}

function validateDiscoveryAndMedia() {
  // 1. Validate llms.txt & llms-full.txt (no BOM, pure Markdown, non-empty)
  for (const fn of ["llms.txt", "llms-full.txt"]) {
    const p = path.join(PUBLIC_DIR, fn);
    if (!fs.existsSync(p)) throw new Error(`Missing public/${fn}`);
    const buf = fs.readFileSync(p);
    if (buf[0] === 0xef && buf[1] === 0xbb && buf[2] === 0xbf) {
      throw new Error(`BOM detected in public/${fn}`);
    }
    const text = buf.toString("utf-8");
    if (!text.startsWith("# Ed The Plumber LLC")) {
      throw new Error(`Invalid H1 header in public/${fn}`);
    }
    if (/<html|<body|<div|<script/i.test(text)) {
      throw new Error(`HTML tags found in pure Markdown public/${fn}`);
    }
  }

  // 2. Validate video-sitemap.xml
  const vsPath = path.join(PUBLIC_DIR, "video-sitemap.xml");
  if (!fs.existsSync(vsPath)) throw new Error("Missing public/video-sitemap.xml");
  const vsText = fs.readFileSync(vsPath, "utf-8");
  if (!vsText.includes("<video:video>") || !vsText.includes("<video:player_loc>")) {
    throw new Error("Malformed public/video-sitemap.xml");
  }

  // 3. Validate dual-output EXIF originals & web WebP/AVIF files
  const exifDir = path.join(PUBLIC_DIR, "images", "exif-originals");
  const webDir = path.join(PUBLIC_DIR, "images", "web");
  const exifFiles = fs.readdirSync(exifDir).filter((f) => f.endsWith(".jpg"));
  const webpFiles = fs.readdirSync(webDir).filter((f) => f.endsWith(".webp"));
  const avifFiles = fs.readdirSync(webDir).filter((f) => f.endsWith(".avif"));

  if (exifFiles.length < 10) throw new Error(`Expected >= 10 EXIF originals, found ${exifFiles.length}`);
  if (webpFiles.length < 10 || avifFiles.length < 10) {
    throw new Error(`Missing responsive WebP/AVIF web assets (webp=${webpFiles.length}, avif=${avifFiles.length})`);
  }

  // Spot-check real EXIF GPS + Copyright inside every EXIF-enriched JPEG
  for (const file of exifFiles) {
    const bin = fs.readFileSync(path.join(exifDir, file)).toString("binary");
    const parsed = piexif.load(bin);
    const gps = parsed.GPS || {};
    const zeroth = parsed["0th"] || {};
    if (!gps[piexif.GPSIFD.GPSLatitude] || !gps[piexif.GPSIFD.GPSLongitude]) {
      throw new Error(`Missing GPS EXIF tags in exif-originals/${file}`);
    }
    if (!zeroth[piexif.ImageIFD.Copyright] || !zeroth[piexif.ImageIFD.ImageDescription]) {
      throw new Error(`Missing Copyright/ImageDescription EXIF tags in exif-originals/${file}`);
    }
  }

  console.log(`✓ Discovery files validated: public/llms.txt, public/llms-full.txt, public/video-sitemap.xml`);
  console.log(`✓ Media pipeline validated: ${exifFiles.length} GPS/EXIF JPEGs, ${webpFiles.length} WebPs, ${avifFiles.length} AVIFs`);
}

function main() {
  const htmlFiles = collectHtmlFiles(APP_BUILD_DIR);
  if (htmlFiles.length === 0) {
    throw new Error(`No pre-rendered HTML files found in ${APP_BUILD_DIR}. Run next build first.`);
  }

  let totalSchemaBlocks = 0;
  let lpCount = 0;
  let indexableCount = 0;
  const seenTitles = new Map<string, string>();
  const seenH1s = new Map<string, string>();

  for (const file of htmlFiles) {
    const { blocks, types } = validateJsonLdBlocks(file);
    totalSchemaBlocks += blocks;
    if (types.includes("noindex-lp")) {
      lpCount++;
    } else if (blocks > 0) {
      indexableCount++;
      const rel = path.relative(APP_BUILD_DIR, file);
      const html = fs.readFileSync(file, "utf-8");

      // Anti-cannibalization check: ensure unique <title> and <h1> across all indexable URLs
      const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
      const h1Match = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
      const titleText = (titleMatch?.[1] || "").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim().toLowerCase();
      const h1Text = (h1Match?.[1] || "").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim().toLowerCase();

      if (!titleText) throw new Error(`Missing <title> on ${rel}`);
      if (!h1Text) throw new Error(`Missing <h1> on ${rel}`);

      if (seenTitles.has(titleText)) {
        throw new Error(`Duplicate <title> cannibalization conflict between ${seenTitles.get(titleText)} and ${rel}`);
      }
      seenTitles.set(titleText, rel);

      if (seenH1s.has(h1Text)) {
        throw new Error(`Duplicate <h1> cannibalization conflict between ${seenH1s.get(h1Text)} and ${rel}`);
      }
      seenH1s.set(h1Text, rel);

      // Verify bidirectional cornerstone interlinking on service & blog pages
      if (rel.includes(`services${path.sep}`) && !rel.endsWith(`services.html`)) {
        if (!html.includes("/blog/")) {
          throw new Error(`Cornerstone service page missing downward /blog/ sub-topic links: ${rel}`);
        }
      }
      if (rel.includes(`blog${path.sep}`) && !rel.endsWith(`blog.html`)) {
        if (!html.includes("/services/")) {
          throw new Error(`Blog sub-topic article missing upward /services/ cornerstone link: ${rel}`);
        }
      }
    }
  }

  validateDiscoveryAndMedia();
  console.log(
    `✓ Schema & Anti-Cannibalization QA PASSED: ${indexableCount} unique-title/unique-H1 indexable pages (${totalSchemaBlocks} valid JSON-LD @graph blocks) + ${lpCount} noindex /lp/ funnels + 100% bidirectional blog<->service links verified.`,
  );
}

main();
