import fs from "node:fs";
import path from "node:path";
import { absoluteUrl } from "../src/config/business";
import { PLUMBING_SERVICES } from "../src/data/services";
import { PRIMARY_PROJECT_VIDEO } from "../src/data/videos";

const ROOT = process.cwd();
const OUT_PATH = path.join(ROOT, "public", "video-sitemap.xml");

function escXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function main() {
  const videoPages = [
    "/",
    ...PLUMBING_SERVICES.filter((s) => s.includeVideo).map((s) => `/services/${s.slug}/`),
  ];

  const v = PRIMARY_PROJECT_VIDEO;
  const durationSeconds = 60;

  const urlBlocks = videoPages.map(
    (pagePath) => `  <url>
    <loc>${escXml(absoluteUrl(pagePath))}</loc>
    <video:video>
      <video:thumbnail_loc>${escXml(absoluteUrl(v.thumbnailPath))}</video:thumbnail_loc>
      <video:title>${escXml(v.title)}</video:title>
      <video:description>${escXml(v.description)}</video:description>
      <video:player_loc>https://www.youtube-nocookie.com/embed/${escXml(v.youtubeId)}</video:player_loc>
      <video:duration>${durationSeconds}</video:duration>
      <video:publication_date>${escXml(v.uploadDate)}</video:publication_date>
      <video:family_friendly>yes</video:family_friendly>
      <video:live>no</video:live>
    </video:video>
  </url>`,
  );

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset
  xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:video="http://www.google.com/schemas/sitemap-video/1.1"
>
${urlBlocks.join("\n")}
</urlset>
`;

  fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true });
  fs.writeFileSync(OUT_PATH, xml, "utf-8");
  console.log(`✓ Generated public/video-sitemap.xml (${videoPages.length} video-enabled URLs)`);
}

main();
