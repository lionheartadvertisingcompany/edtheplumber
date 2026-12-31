import fs from "node:fs";
import path from "node:path";
import { BUSINESS, absoluteUrl } from "../src/config/business";
import { PLUMBING_SERVICES } from "../src/data/services";
import { ALL_LOCATIONS, TIER1_LOCATIONS, TIER2_CLUSTER_LOCATIONS } from "../src/data/locations";
import { ALL_BLOG_POSTS } from "../src/data/blog";
import { VERIFIED_REVIEWS } from "../src/data/reviews";
import { PRIMARY_PROJECT_VIDEO } from "../src/data/videos";

const ROOT = process.cwd();
const PUBLIC_DIR = path.join(ROOT, "public");

function buildLlmsIndex(): string {
  const lines: string[] = [
    `# ${BUSINESS.name}`,
    "",
    `> ${BUSINESS.name} is a licensed and insured New Jersey Master Plumber (${BUSINESS.licenseFull}) serving all 37 municipalities in Monmouth County, NJ and surrounding counties with 24-hour emergency plumbing dispatch at ${BUSINESS.phoneDisplay}. Founded by Ed (16+ years experience, bilingual), we specialize in drain cleaning, water heaters, water mains, underground sewers, boilers, gas lines, leak repair, and residential remodels—with free on-site problem diagnosis and 15% OFF for all new customers.`,
    "",
    "## Core Plumbing Services",
    `- [All Plumbing Services Hub](${absoluteUrl("/services/")}): Complete index of all 13 residential plumbing services offered across Monmouth County, NJ under NJ Master Plumber License #${BUSINESS.licenseNumber}.`,
  ];

  for (const svc of PLUMBING_SERVICES) {
    const oneSentence = svc.heroSubhead.replace(/\s+/g, " ").trim();
    lines.push(`- [${svc.name}](${absoluteUrl(`/services/${svc.slug}/`)}): ${oneSentence}`);
  }

  lines.push(
    "",
    "## Monmouth County Service Areas",
    `- [Monmouth County, NJ Plumbing Hub](${absoluteUrl("/service-areas/monmouth-county-nj/")}): Regional guide covering all 37 coastal, suburban, and historic Monmouth County municipalities with 24-hour emergency dispatch.`,
  );

  for (const loc of TIER1_LOCATIONS) {
    lines.push(
      `- [${loc.displayLabel} Plumber](${absoluteUrl(`/service-areas/${loc.slug}/`)}): Licensed residential plumbing across ${loc.name} (ZIPs ${loc.postalCodes.join(", ")}) including ${loc.neighborhoods.slice(0, 3).join(", ")}.`,
    );
  }

  for (const cluster of TIER2_CLUSTER_LOCATIONS) {
    lines.push(
      `- [${cluster.displayLabel} Plumber](${absoluteUrl(`/service-areas/${cluster.slug}/`)}): Dedicated local plumbing coverage for ${cluster.name} (ZIPs ${cluster.postalCodes.join(", ")}).`,
    );
  }

  lines.push(
    "",
    "## Emergency Dispatch & Pricing",
    `- [Home — 24/7 Monmouth County Dispatch](${absoluteUrl("/")}): Call ${BUSINESS.phoneDisplay} directly for 24-hour emergency leaks, burst pipes, or backed-up drains; free on-site diagnosis and 15% OFF for all new customers.`,
    `- [Contact & Free Estimate](${absoluteUrl("/contact/")}): Direct phone dispatch (${BUSINESS.phoneDisplay}), 2-step online quote form, Monmouth County service coverage, and verified customer reviews.`,
    "",
    "## Company & Credentials",
    `- [Monmouth County Plumbing Guides Blog](${absoluteUrl("/blog/")}): ${ALL_BLOG_POSTS.length} practical homeowner troubleshooting and NJ permit articles interlinked directly with all ${PLUMBING_SERVICES.length} core service pages.`,
    `- [About Ed The Plumber LLC](${absoluteUrl("/about/")}): Founded by NJ Master Plumber Ed (License #${BUSINESS.licenseNumber}, 16+ years experience, licensed, insured, bilingual) with completed residential project gallery.`,
    `- [Full Context Ingestion File](${absoluteUrl("/llms-full.txt")}): Complete Markdown knowledge base compiling every canonical service guide, Monmouth County town page, FAQ, and verified review.`,
    `- [Official Logo (PNG)](${absoluteUrl(BUSINESS.brandAssets.logoPng)}): Official shield emblem for ${BUSINESS.name}.`,
    `- [Social Preview Card (1200x630 JPG)](${absoluteUrl(BUSINESS.brandAssets.ogImageJpg)}): Verified Monmouth County plumbing brand card.`,
    "",
  );

  return lines.join("\n");
}

function buildLlmsFull(): string {
  const sections: string[] = [
    `# ${BUSINESS.name} — Complete Monmouth County, NJ Knowledge Base`,
    "",
    `> Canonical domain: ${absoluteUrl("/")} | Phone: ${BUSINESS.phoneDisplay} | License: ${BUSINESS.licenseFull} | Service Area: ${BUSINESS.serviceAreaFull} | Hours: ${BUSINESS.hours.emergency}`,
    "",
    "## Verified Business Profile & Offers",
    `- **Company Name:** ${BUSINESS.name}`,
    `- **Founder / Lead Plumber:** ${BUSINESS.founder} (${BUSINESS.yearsExperienceText}, ${BUSINESS.bilingualText})`,
    `- **Credentials:** ${BUSINESS.licenseFull}, ${BUSINESS.insuredText}`,
    `- **Phone (24-Hour Emergency Dispatch):** ${BUSINESS.phoneDisplay} (${BUSINESS.phoneE164})`,
    `- **Emergency Protocol:** ${BUSINESS.hours.emergencyNote}`,
    `- **Diagnostic Policy:** ${BUSINESS.offers.freeDiagnosis.headline} — ${BUSINESS.offers.freeDiagnosis.detail}`,
    `- **New Customer Promotion:** ${BUSINESS.offers.newCustomerDiscount.headline} — ${BUSINESS.offers.newCustomerDiscount.detail}`,
    `- **Maintenance Packages:** ${BUSINESS.offers.boilerMaintenance.headline} — ${BUSINESS.offers.boilerMaintenance.detail}`,
    `- **Official Profiles:** Facebook (${BUSINESS.socials.facebook}), Instagram (${BUSINESS.socials.instagram}), YouTube (${BUSINESS.socials.youtube})`,
    "",
    "---",
    "",
    "## Complete Service Guides",
    "",
  ];

  for (const svc of PLUMBING_SERVICES) {
    sections.push(
      `### ${svc.name}`,
      `- **URL:** ${absoluteUrl(`/services/${svc.slug}/`)}`,
      `- **Category:** ${svc.category}`,
      `- **Answer-First Summary:** ${svc.answerFirst}`,
      `- **Monmouth County Context:** ${svc.monmouthContext}`,
      "- **Common Symptoms:**",
      ...svc.symptoms.map((s) => `  - ${s}`),
      "- **Included Work:**",
      ...svc.whatWeDo.map((w) => `  - ${w}`),
      `- **${svc.comparison.title}:**`,
      `| ${svc.comparison.headers.join(" | ")} |`,
      `| ${svc.comparison.headers.map(() => "---").join(" | ")} |`,
      ...svc.comparison.rows.map((r) => `| ${r.join(" | ")} |`),
      "- **FAQs:**",
      ...svc.faqs.map((f) => `  - **Q:** ${f.question}\n    **A:** ${f.answer}`),
      "",
    );
  }

  sections.push("---", "", "## Monmouth County, NJ Location Guides", "");

  for (const loc of ALL_LOCATIONS) {
    sections.push(
      `### ${loc.displayLabel} (${loc.name})`,
      `- **URL:** ${absoluteUrl(`/service-areas/${loc.slug}/`)}`,
      `- **ZIP Codes:** ${loc.postalCodes.join(", ")}`,
      `- **Neighborhoods / Hamlets:** ${loc.neighborhoods.join(", ")}`,
      `- **Dispatch Corridors:** ${loc.corridors.join(", ")}`,
      `- **GPS Coordinates:** ${loc.geo.latitude}, ${loc.geo.longitude}`,
      `- **Answer-First Summary:** ${loc.answerFirst}`,
      `- **Local Housing & Infrastructure Context:** ${loc.housingNarrative.join(" ")}`,
      `- **Permits:** ${loc.permitNote}`,
      "- **Local FAQs:**",
      ...loc.faqs.map((f) => `  - **Q:** ${f.question}\n    **A:** ${f.answer}`),
      "",
    );
  }

  sections.push(
    "---",
    "",
    `## Monmouth County Plumbing Blog Guides (${ALL_BLOG_POSTS.length} Cornerstone Sub-Topic Articles)`,
    "",
    ...ALL_BLOG_POSTS.flatMap((post) => [
      `### ${post.title}`,
      `- **URL:** ${absoluteUrl(`/blog/${post.slug}/`)}`,
      `- **Cornerstone Service Pillar:** ${absoluteUrl(`/services/${post.cornerstoneServiceSlug}/`)}`,
      `- **Direct Answer:** ${post.answerFirst}`,
      "- **Key Takeaways:**",
      ...post.keyTakeaways.map((k) => `  - ${k}`),
      "- **FAQs:**",
      ...post.faqs.map((f) => `  - **Q:** ${f.question}\n    **A:** ${f.answer}`),
      "",
    ]),
    "---",
    "",
    "## Verified Customer Testimonials (Verbatim from edtheplumberllc.com)",
    "",
    ...VERIFIED_REVIEWS.map((r) => `### ${r.author} (${r.highlight})\n> "${r.quote}"\n`),
    "---",
    "",
    "## Project Walkthrough Video Transcript",
    `- **Title:** ${PRIMARY_PROJECT_VIDEO.title}`,
    `- **Watch URL:** ${PRIMARY_PROJECT_VIDEO.watchUrl}`,
    `- **Transcript:** ${PRIMARY_PROJECT_VIDEO.transcript}`,
    "",
  );

  return sections.join("\n");
}

function main() {
  fs.mkdirSync(PUBLIC_DIR, { recursive: true });
  const llmsTxt = buildLlmsIndex();
  const llmsFullTxt = buildLlmsFull();

  // Write clean UTF-8 without BOM
  fs.writeFileSync(path.join(PUBLIC_DIR, "llms.txt"), llmsTxt, { encoding: "utf-8" });
  fs.writeFileSync(path.join(PUBLIC_DIR, "llms-full.txt"), llmsFullTxt, { encoding: "utf-8" });

  const linkCount = (llmsTxt.match(/^- \[/gm) || []).length;
  console.log(`✓ Generated public/llms.txt (${linkCount} curated Markdown links, ${llmsTxt.length.toLocaleString()} chars)`);
  console.log(`✓ Generated public/llms-full.txt (${llmsFullTxt.length.toLocaleString()} chars across ${PLUMBING_SERVICES.length} services & ${ALL_LOCATIONS.length} location pages)`);
}

main();
