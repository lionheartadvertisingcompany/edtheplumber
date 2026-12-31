import { FaqItem, SchemaCity } from "@/lib/schema";

export type LocationProfileType = "coastal" | "suburban" | "historic" | "mixed";

export interface LocalServicePriority {
  serviceSlug: string;
  reason: string;
}

export interface MonmouthLocation {
  slug: string;
  tier: "tier1" | "tier2-cluster";
  name: string;
  displayLabel: string;
  metaTitle: string;
  metaDescription: string;
  postalCodes: string[];
  neighborhoods: string[];
  corridors: string[];
  geo: { latitude: number; longitude: number };
  sameAs?: string;
  coveredCities?: SchemaCity[];
  profileType: LocationProfileType;
  heroHeadline: string;
  heroSubhead: string;
  answerFirst: string;
  housingNarrative: string[];
  dispatchNote: string;
  permitNote: string;
  priorityServices: LocalServicePriority[];
  imageKey: string;
  imageCaption: string;
  faqs: FaqItem[];
  nearbySlugs: string[];
}

export const TIER1_LOCATIONS: MonmouthLocation[] = [
  {
    slug: "middletown-nj",
    tier: "tier1",
    name: "Middletown",
    displayLabel: "Middletown, NJ",
    metaTitle: "Plumber in Middletown, NJ | 24/7 Emergency, Drains & Water Heaters | Ed The Plumber LLC",
    metaDescription:
      "Licensed NJ Master Plumber (#1364700) serving Middletown, Lincroft, Navesink & Belford, NJ (07748, 07738). 24-hour emergency plumbing, drain cleaning, water heaters & sewer lines. Free diagnosis & 15% OFF new customers.",
    postalCodes: ["07748", "07701", "07738", "07758"],
    neighborhoods: ["Lincroft", "Navesink", "Belford", "Leonardo", "Port Monmouth", "River Plaza", "Chapel Hill"],
    corridors: ["Garden State Parkway (Exits 109–114)", "Route 35", "Route 36"],
    geo: { latitude: 40.394, longitude: -74.1157 },
    sameAs: "https://en.wikipedia.org/wiki/Middletown_Township,_New_Jersey",
    profileType: "mixed",
    heroHeadline: "Licensed Plumber in Middletown, NJ — 24/7 Emergency & Drain Specialists",
    heroSubhead:
      "Serving Lincroft, Navesink, Belford, Leonardo, and Port Monmouth with NJ Master Plumber License #1364700, free on-site problem diagnosis, and 15% OFF for new customers.",
    answerFirst:
      "Homeowners in Middletown Township, NJ (Lincroft, Navesink, Belford, and Port Monmouth across ZIPs 07748, 07738, and 07758) call Ed The Plumber LLC (NJ License #1364700) for dependable local service. We provide 24-hour emergency plumbing, drain cleaning, water heater installations, underground sewer repairs, and free on-site diagnostics by calling (732) 796-8722.",
    housingNarrative: [
      "Middletown spans everything from bayside coastal cottages in Belford, Leonardo, and Port Monmouth along Route 36 to established split-levels and custom colonials in Lincroft and Navesink off Exit 109 and Exit 114. Bayside properties contend with salt-air corrosion on exterior spigots, sprinkler manifolds, and exposed crawlspace piping, alongside high coastal water tables that put extra strain on basement drains.",
      "In older inland sections of Middletown and River Plaza, mature street trees frequently invade original clay or cast-iron underground sewer laterals, while decades-old gate shutoff valves and original copper mains develop pinhole leaks. Ed The Plumber LLC diagnoses the exact source of your Middletown plumbing issue for free and completes clean, code-compliant repairs built for local conditions.",
    ],
    dispatchNote:
      "Quick access along Route 35, Route 36, Newman Springs Road, and Garden State Parkway Exits 109–114 allows prompt emergency and same-day dispatch across all Middletown sections.",
    permitNote:
      "Middletown Township Construction Department requires NJ UCC plumbing subcode permits for water heater replacements, gas line modifications, sewer replacements, and remodels, Ed guides your project cleanly through inspection.",
    priorityServices: [
      { serviceSlug: "drain-cleaning", reason: "Clears stubborn kitchen, bath, and root-affected main drains common in older Middletown neighborhoods." },
      { serviceSlug: "underground-sewer-line-repair", reason: "Replaces aging clay and cast-iron sewer laterals impacted by mature tree roots in Lincroft & River Plaza." },
      { serviceSlug: "water-heater-installation-repair", reason: "Same-day hot water heater diagnostics and code-compliant replacements across 07748 & 07738." },
      { serviceSlug: "leak-repair", reason: "Fixes salt-air exterior spigots in Belford/Port Monmouth and pinhole copper leaks in split-levels." },
    ],
    imageKey: "underground-sewer",
    imageCaption: "Underground PVC sewer and drain line installation serving Middletown, NJ homeowners.",
    faqs: [
      {
        question: "Do you serve all Middletown neighborhoods like Lincroft, Belford, and Navesink?",
        answer:
          "Yes. Ed The Plumber LLC serves every section of Middletown Township, including Lincroft, Navesink, Belford, Leonardo, Port Monmouth, and River Plaza across ZIP codes 07748, 07738, 07758, and 07701.",
      },
      {
        question: "How fast can an emergency plumber respond in Middletown, NJ?",
        answer:
          "For active leaks, burst pipes, or backed-up main drains in Middletown, call (732) 796-8722 directly for 24-hour emergency dispatch via Route 35, Route 36, and the Parkway.",
      },
      {
        question: "Why do Bayshore homes in Belford and Port Monmouth see more pipe and spigot leaks?",
        answer:
          "Salt-laden bay air accelerates corrosion on outdoor brass hose bibbs, exterior sprinkler risers, and crawlspace fittings, making periodic valve inspections and brass/copper upgrades important.",
      },
    ],
    nearbySlugs: ["red-bank-nj", "holmdel-nj", "hazlet-nj", "bayshore-highlands-nj"],
  },
  {
    slug: "howell-nj",
    tier: "tier1",
    name: "Howell",
    displayLabel: "Howell, NJ",
    metaTitle: "Plumber in Howell, NJ (07731) | Water Heaters, Drains & Emergency | Ed The Plumber LLC",
    metaDescription:
      "Trusted NJ Master Plumber (#1364700) in Howell Township, NJ (07731) including Ramtown & Freewood Acres. 24-hour emergency plumbing, water heaters, drain cleaning, boilers & gas lines. Call (732) 796-8722.",
    postalCodes: ["07731"],
    neighborhoods: ["Ramtown", "Freewood Acres", "Adelphia", "Candlewood", "Aldrich Estates", "Southard"],
    corridors: ["Route 9", "I-195", "Route 33", "Aldrich Road"],
    geo: { latitude: 40.1565, longitude: -74.2054 },
    sameAs: "https://en.wikipedia.org/wiki/Howell_Township,_New_Jersey",
    profileType: "suburban",
    heroHeadline: "Licensed Plumber in Howell, NJ — Reliable Suburban & Emergency Plumbing",
    heroSubhead:
      "Serving Ramtown, Candlewood, Freewood Acres, and Adelphia (07731) with NJ Master Plumber #1364700, free on-site diagnostics, and 15% OFF for new customers.",
    answerFirst:
      "Across Howell Township, NJ (07731), including Ramtown, Candlewood, Adelphia, and Freewood Acres, Ed The Plumber LLC handles local plumbing under NJ Master Plumber License #1364700. From hard-water hot water heater replacements and winter burst-pipe repairs to stubborn drain clogs and gas lines, call (732) 796-8722 for a free diagnosis and 24-hour emergency service.",
    housingNarrative: [
      "Howell's large western Monmouth geography combines 1970s–1990s suburban developments like Ramtown and Candlewood with larger wooded lots near Adelphia and I-195. Many Howell residences experience mineral-heavy water that accelerates sediment buildup inside gas and electric water heaters, gradually choking off hot water capacity and corroding tank bottoms and shutoff valves.",
      "Because Howell sits further inland away from the moderating ocean breeze, winter nights regularly drop well below freezing, putting uninsulated garage lines, crawlspaces, and outside sprinkler risers at high risk of freeze splits. Ed The Plumber LLC diagnoses Howell plumbing problems for free and installs durable, code-compliant repairs that stand up to Jersey winters.",
    ],
    dispatchNote:
      "Direct dispatch along Route 9, I-195, and Route 33 reaches Ramtown, Candlewood, Freewood Acres, and Southard quickly for both urgent emergencies and same-day estimates.",
    permitNote:
      "Howell Township Construction Office requires NJ plumbing subcode permits for water heater replacements, gas piping, new construction, and bathroom/kitchen remodels, handled neatly under License #1364700.",
    priorityServices: [
      { serviceSlug: "water-heater-installation-repair", reason: "Replaces sediment-damaged water heaters and sizes high-demand units for Howell family homes." },
      { serviceSlug: "emergency-plumbing", reason: "24/7 response for inland winter freeze-burst pipes, crawlspace leaks, and sudden backups." },
      { serviceSlug: "outside-sprinkler-systems", reason: "Repairs freeze-split irrigation risers, backflow preventers, and indoor shutoffs on large Howell lots." },
      { serviceSlug: "drain-cleaning", reason: "Clears slow kitchen, laundry, and main drains cleanly without harsh chemicals." },
    ],
    imageKey: "water-heater",
    imageCaption: "Residential gas water heater installation for Monmouth County & Howell, NJ homes.",
    faqs: [
      {
        question: "Do you service Ramtown, Candlewood, and all of Howell Township (07731)?",
        answer:
          "Yes. Ed The Plumber LLC serves all of Howell, NJ (07731) including Ramtown, Candlewood, Adelphia, Freewood Acres, and Aldrich Estates with free on-site diagnostics.",
      },
      {
        question: "Why do water heaters in Howell often rumble or fail early?",
        answer:
          "Mineral-rich local water leaves calcium and iron sediment at the bottom of tank water heaters, causing popping noises and overheating the tank floor. Timely diagnosis helps determine if service or replacement is best.",
      },
      {
        question: "Can you repair frozen outdoor sprinkler pipes or garage lines in Howell?",
        answer:
          "Yes. We repair split copper lines, upgrade indoor shutoffs to tight quarter-turn ball valves, and replace freeze-damaged outdoor backflow preventers.",
      },
    ],
    nearbySlugs: ["freehold-nj", "wall-township-nj", "manalapan-nj", "western-monmouth-estates-nj"],
  },
  {
    slug: "marlboro-nj",
    tier: "tier1",
    name: "Marlboro",
    displayLabel: "Marlboro, NJ",
    metaTitle: "Plumber in Marlboro & Morganville, NJ | Water Heaters, Fixtures & Gas | Ed The Plumber LLC",
    metaDescription:
      "Licensed NJ Master Plumber (#1364700) serving Marlboro (07746) & Morganville (07751), NJ. Water heater installations, kitchen/bath remodels, drain cleaning, boilers & gas lines. Call (732) 796-8722.",
    postalCodes: ["07746", "07751"],
    neighborhoods: ["Morganville", "Robertsville", "Wickatunk", "Bradevelt", "Hillsdale", "Marlboro Village"],
    corridors: ["Route 9", "Route 18", "Route 79", "Tennent Road"],
    geo: { latitude: 40.3154, longitude: -74.2463 },
    sameAs: "https://en.wikipedia.org/wiki/Marlboro_Township,_New_Jersey",
    profileType: "suburban",
    heroHeadline: "Licensed Plumber in Marlboro & Morganville, NJ",
    heroSubhead:
      "Master Plumber (#1364700) serving Marlboro (07746) and Morganville (07751) for high-demand water heaters, kitchen & bath upgrades, drain clearing, and 24-hour emergencies.",
    answerFirst:
      "In Marlboro and Morganville, NJ (07746 and 07751), homeowners call Ed The Plumber LLC (NJ Master Plumber #1364700) for honest residential plumbing. Specializing in drain cleaning, properly sized water heaters for larger multi-bath homes, kitchen and bathroom remodel plumbing, outside sprinkler tie-ins, and 24-hour emergency repairs, we provide free on-site diagnostics and 15% off for new customers.",
    housingNarrative: [
      "Marlboro and Morganville feature predominantly larger multi-bathroom colonials, executive homes, and active suburban estates along Route 9, Route 18, and Route 79. High simultaneous hot water demand across three or four bathrooms, combined with western Monmouth mineral scale, makes proper water heater sizing, clean boiler maintenance, and durable fixture installations top priorities for Marlboro families.",
      "Homeowners in Morganville, Robertsville, and Wickatunk also frequently invest in custom kitchen remodels (farmhouse sinks, new gas ranges, dishwashers), finished basements, and expansive lawn sprinkler systems. Ed The Plumber LLC brings 16+ years of neat, detail-driven Master Plumber workmanship and manages the plumbing permit process smoothly.",
    ],
    dispatchNote:
      "Rapid service access along Route 9, Route 18, and Route 79 covers Morganville, Robertsville, Wickatunk, and central Marlboro cleanly.",
    permitNote:
      "Marlboro Township Construction Department enforces NJ UCC plumbing subcode permits on gas additions, kitchen/bath remodels, water heaters, and new construction, coordinated end-to-end by Ed.",
    priorityServices: [
      { serviceSlug: "water-heater-installation-repair", reason: "Solves lukewarm shower issues in larger multi-bath Marlboro & Morganville homes." },
      { serviceSlug: "new-construction-remodel-plumbing", reason: "End-to-end kitchen, bath, and home addition plumbing with neat finish work & permits." },
      { serviceSlug: "gas-line-repair", reason: "Safe gas line runs for upgraded chef ranges, dryers, outdoor kitchens, and heating units." },
      { serviceSlug: "outside-sprinkler-systems", reason: "Licensed water tie-ins, shutoffs, and backflow preventer repairs for expansive lawns." },
    ],
    imageKey: "kitchen-remodel",
    imageCaption: "Kitchen remodel sink, faucet, and dishwasher plumbing serving Marlboro & Morganville, NJ.",
    faqs: [
      {
        question: "Do you cover both Marlboro (07746) and Morganville (07751)?",
        answer:
          "Yes. Ed The Plumber LLC provides full residential plumbing, free on-site estimates, and 24-hour emergency service across Marlboro, Morganville, Robertsville, and Wickatunk.",
      },
      {
        question: "Can you handle all plumbing and permits for a Marlboro kitchen or bathroom renovation?",
        answer:
          "Yes. Ed manages plumbing demo, water/drain rough-ins, gas fixture hookups, shower/tub installations, and Marlboro plumbing permit inspections from start to finish.",
      },
      {
        question: "Why does my Marlboro home run out of hot water when two showers run at once?",
        answer:
          "Sediment accumulation inside an aging tank or an undersized water heater for a multi-bath home often causes rapid hot water depletion. We inspect your setup for free and recommend the right capacity.",
      },
    ],
    nearbySlugs: ["manalapan-nj", "holmdel-nj", "freehold-nj", "western-monmouth-estates-nj"],
  },
  {
    slug: "manalapan-nj",
    tier: "tier1",
    name: "Manalapan",
    displayLabel: "Manalapan, NJ",
    metaTitle: "Plumber in Manalapan, NJ (07726) | Drains, Water Heaters & Gas | Ed The Plumber LLC",
    metaDescription:
      "Licensed NJ Master Plumber (#1364700) serving Manalapan, Tennent & Gordons Corner, NJ (07726). Drain cleaning, water heaters, leak repair, boilers & 24/7 emergency service. Call (732) 796-8722.",
    postalCodes: ["07726"],
    neighborhoods: ["Tennent", "Gordons Corner", "Yorketown", "Millhurst", "Taylors Mills"],
    corridors: ["Route 9", "Route 33", "Gordons Corner Road", "Tennent Road"],
    geo: { latitude: 40.2859, longitude: -74.3496 },
    sameAs: "https://en.wikipedia.org/wiki/Manalapan_Township,_New_Jersey",
    profileType: "suburban",
    heroHeadline: "Licensed Plumber in Manalapan, NJ — Fast Local Service & Free Diagnostics",
    heroSubhead:
      "Serving Yorketown, Gordons Corner, Tennent, and Millhurst (07726) with licensed Master Plumber expertise (#1364700) and 15% OFF for all new customers.",
    answerFirst:
      "Around Manalapan Township, NJ (07726), including Gordons Corner, Yorketown, Tennent, and Millhurst, homeowners call Ed The Plumber LLC under NJ License #1364700. We handle 24-hour emergency plumbing, drain clearing, water heater replacements, copper leak repairs, gas lines, and fixture upgrades with free on-site problem diagnosis at (732) 796-8722.",
    housingNarrative: [
      "Manalapan's well-established neighborhoods, from classic Yorketown and Gordons Corner colonials to active-adult communities and newer developments along Route 33, combine decades-old copper supply piping with high modern appliance usage. In 1970s and 1980s Manalapan homes, original main shutoff valves, copper elbows, and cast-iron branch drains often begin showing wear and recurring clogs.",
      "Winter freeze protection, water heater reliability for busy households, and clean appliance/gas hookups are everyday calls across 07726. Instead of charging upfront arrival fees like big regional chains, Ed The Plumber LLC diagnoses the issue for free and explains every option clearly before work begins.",
    ],
    dispatchNote:
      "Convenient routing via Route 9, Route 33, and Gordons Corner Road delivers dependable same-day and 24-hour emergency service across 07726.",
    permitNote:
      "Manalapan Township Construction Office permits for water heaters, gas lines, sewer repairs, and remodels are handled properly under NJ License #1364700.",
    priorityServices: [
      { serviceSlug: "drain-cleaning", reason: "Solves persistent kitchen, laundry, and main-line clogs in Yorketown & Gordons Corner homes." },
      { serviceSlug: "leak-repair", reason: "Repairs pinhole copper leaks and aging shutoff valves in 1970s–1990s Manalapan colonials." },
      { serviceSlug: "water-heater-installation-repair", reason: "Fast diagnosis and replacement of leaking or failing residential hot water heaters." },
      { serviceSlug: "appliance-plumbing-hookups", reason: "Clean dishwasher and gas/water washer-dryer hookups when delivery crews require a licensed plumber." },
    ],
    imageKey: "under-sink-plumbing",
    imageCaption: "Neat under-sink copper shutoffs and drain installation for Manalapan, NJ homeowners.",
    faqs: [
      {
        question: "Do you provide free plumbing estimates in Manalapan (07726)?",
        answer:
          "Yes. Ed The Plumber LLC comes out to diagnose plumbing problems in Manalapan for free before quoting repair or installation work, and new customers receive 15% OFF.",
      },
      {
        question: "Can you fix recurring drain clogs in older Yorketown or Gordons Corner homes?",
        answer:
          "Yes. Drain cleaning is our core specialty, we clear stubborn kitchen, bathroom, and main drain restrictions safely and explain how to prevent them from returning.",
      },
      {
        question: "Are you available for 24-hour emergencies in Manalapan, NJ?",
        answer:
          "Yes. For burst pipes, active water leaks, or backed-up drains in Manalapan, call (732) 796-8722 directly for 24-hour emergency service.",
      },
    ],
    nearbySlugs: ["marlboro-nj", "freehold-nj", "western-monmouth-estates-nj", "howell-nj"],
  },
  {
    slug: "freehold-nj",
    tier: "tier1",
    name: "Freehold",
    displayLabel: "Freehold, NJ",
    metaTitle: "Plumber in Freehold Township & Borough, NJ (07728) | 24/7 Service | Ed The Plumber LLC",
    metaDescription:
      "Licensed NJ Master Plumber (#1364700) serving Freehold Borough, Freehold Township, West Freehold & East Freehold (07728). Boilers, drains, water heaters, leaks & emergency plumbing. Call (732) 796-8722.",
    postalCodes: ["07728"],
    neighborhoods: ["Freehold Borough", "Freehold Township", "West Freehold", "East Freehold", "Silvermead"],
    corridors: ["Route 9", "Route 33", "Route 537", "Route 79"],
    geo: { latitude: 40.2601, longitude: -74.2738 },
    sameAs: "https://en.wikipedia.org/wiki/Freehold_Township,_New_Jersey",
    profileType: "historic",
    heroHeadline: "Licensed Plumber in Freehold Township & Freehold Borough, NJ",
    heroSubhead:
      "Serving historic Freehold Borough homes and suburban Freehold Township neighborhoods (07728) with NJ Master Plumber #1364700, free diagnostics, and 24-hour emergency service.",
    answerFirst:
      "Working across both Freehold Borough and Freehold Township, NJ (07728), including West Freehold and East Freehold, Ed The Plumber LLC brings NJ Master Plumber License #1364700 right to your door. Whether maintaining historic hydronic boilers and replacing aging cast-iron/galvanized piping in the Borough or installing water heaters and clearing drains in the Township, call (732) 796-8722 for a free on-site diagnosis.",
    housingNarrative: [
      "Freehold offers two distinct plumbing profiles inside ZIP code 07728. Historic Freehold Borough features century-old Victorians and early-1900s homes near Main Street that frequently rely on hydronic or steam boilers, original galvanized supply lines, and aging cast-iron sewer lines vulnerable to mature tree roots.",
      "Surrounding Freehold Township, including West Freehold and East Freehold along Route 9, Route 33, and Route 537, features mid-century splits, colonials, and larger family subdivisions where water heater replacements, kitchen/bath remodels, gas fixture upgrades, and winter pipe protection are essential. Ed brings 16+ years of bilingual, licensed Master Plumber workmanship to both historic and modern Freehold homes.",
    ],
    dispatchNote:
      "Central western-Monmouth junction at Route 9, Route 33, Route 79, and Route 537 ensures fast dispatch across Freehold Borough and Freehold Township.",
    permitNote:
      "Freehold Borough and Freehold Township maintain separate municipal construction offices; Ed ensures your plumbing subcode permits and inspections are filed properly with the right office.",
    priorityServices: [
      { serviceSlug: "boiler-repair-maintenance", reason: "Keeps older Freehold Borough radiator and baseboard boilers running safely with maintenance packages available." },
      { serviceSlug: "water-main-repair", reason: "Replaces aging galvanized/copper supply mains and stuck shutoffs in older 07728 homes." },
      { serviceSlug: "drain-cleaning", reason: "Clears tree-root main line backups and persistent kitchen/bath drains." },
      { serviceSlug: "water-heater-installation-repair", reason: "Dependable same-day water heater diagnostics and installations across West & East Freehold." },
    ],
    imageKey: "boiler-heating",
    imageCaption: "Hydronic boiler and copper manifold plumbing service for Freehold, NJ homes.",
    faqs: [
      {
        question: "Do you serve both Freehold Borough and Freehold Township (07728)?",
        answer:
          "Yes. Ed The Plumber LLC serves all of Freehold Borough, Freehold Township, West Freehold, and East Freehold with free on-site problem diagnosis and 24-hour emergency service.",
      },
      {
        question: "Can you repair older boilers and cast-iron drains in historic Freehold Borough homes?",
        answer:
          "Yes. We service residential hydronic boilers (with maintenance packages available), clear persistent drains, and upgrade aging cast-iron or galvanized lines cleanly to NJ code.",
      },
      {
        question: "Does Ed The Plumber LLC offer a new customer discount in Freehold, NJ?",
        answer:
          "Yes, all new residential customers in Freehold receive 15% OFF their plumbing service plus a free on-site diagnosis. Call (732) 796-8722.",
      },
    ],
    nearbySlugs: ["manalapan-nj", "marlboro-nj", "howell-nj", "western-monmouth-estates-nj"],
  },
  {
    slug: "long-branch-nj",
    tier: "tier1",
    name: "Long Branch",
    displayLabel: "Long Branch, NJ",
    metaTitle: "Plumber in Long Branch, NJ (07740) | Coastal 24/7 Emergency & Drains | Ed The Plumber LLC",
    metaDescription:
      "Licensed NJ Master Plumber (#1364700) serving Long Branch, West End, Elberon & Pier Village (07740). Coastal leak repair, drain cleaning, water heaters, gas lines & 24-hour emergencies. Call (732) 796-8722.",
    postalCodes: ["07740"],
    neighborhoods: ["West End", "Elberon", "North Long Branch", "Pier Village", "Branchport"],
    corridors: ["Route 36", "Ocean Boulevard", "Broadway", "Cedar Avenue"],
    geo: { latitude: 40.3043, longitude: -73.9924 },
    sameAs: "https://en.wikipedia.org/wiki/Long_Branch,_New_Jersey",
    profileType: "coastal",
    heroHeadline: "Licensed Plumber in Long Branch, NJ — Coastal & 24/7 Emergency Specialists",
    heroSubhead:
      "Serving West End, Elberon, North Long Branch, and Branchport (07740) with licensed Master Plumber expertise (#1364700), bilingual service, and free diagnostics.",
    answerFirst:
      "Along the coast in Long Branch, NJ (07740), including West End, Elberon, Branchport, and North Long Branch, Ed The Plumber LLC provides licensed, bilingual plumbing (#1364700). We specialize in salt-air leak repair, drain cleaning, water heater installations, outdoor shower/spigot plumbing, and 24-hour emergency service. Call (732) 796-8722 for a free on-site diagnosis.",
    housingNarrative: [
      "Living right on the Atlantic oceanfront in Long Branch, from Elberon estates and West End homes to North Long Branch residences, exposes residential plumbing to constant salt air and coastal humidity. Outdoor showers, exterior hose bibbs, metal water heater vents, and exposed crawlspace fittings corrode noticeably faster near Ocean Boulevard than inland, making durable brass/copper repairs and preventive shutoff upgrades essential.",
      "Long Branch also includes many seasonal shore properties and multi-bath remodels that require careful seasonal winterization/de-winterization, fast drain clearing before summer guests arrive, and code-compliant gas and fixture work. Ed The Plumber LLC offers clear bilingual communication, free diagnostics, and 24-hour emergency support year-round.",
    ],
    dispatchNote:
      "Fast coastal dispatch along Route 36, Ocean Boulevard, Joline Avenue, and Cedar Avenue reaches every Long Branch neighborhood promptly.",
    permitNote:
      "Long Branch Building Department requires licensed NJ plumbing permits for water heater replacements, gas line work, sewer repairs, and renovations, coordinated smoothly by Ed.",
    priorityServices: [
      { serviceSlug: "leak-repair", reason: "Fixes salt-air corroded outdoor showers, hose bibbs, and crawlspace supply leaks." },
      { serviceSlug: "drain-cleaning", reason: "Clears sand- and grease-impacted kitchen, outdoor shower, and main drains." },
      { serviceSlug: "water-heater-installation-repair", reason: "Replaces humidity-corroded water heaters and flues with reliable, code-compliant units." },
      { serviceSlug: "shower-tub-installation", reason: "Installs coastal walk-in showers, anti-scald valves, and bathroom remodel plumbing." },
    ],
    imageKey: "shower-tub",
    imageCaption: "Coastal residential bathroom shower and soaking tub installation serving Long Branch, NJ.",
    faqs: [
      {
        question: "Why do exterior spigots and water heaters wear out faster in Long Branch?",
        answer:
          "Ocean salt air and coastal humidity accelerate oxidation on exterior brass valves, outdoor shower connections, and steel water heater vents. Using quality fittings and timely inspections prevents unexpected leaks.",
      },
      {
        question: "Does Ed The Plumber LLC offer bilingual plumbing service in Long Branch, NJ?",
        answer:
          "Yes! Ed is a bilingual licensed NJ Master Plumber (#1364700) with over 16 years of experience serving Long Branch homeowners.",
      },
      {
        question: "Can I call for an emergency leak or backed-up drain in Long Branch at night?",
        answer:
          "Yes. Call (732) 796-8722 directly for 24-hour emergency plumbing service across Long Branch (07740).",
      },
    ],
    nearbySlugs: ["ocean-township-nj", "eatontown-nj", "asbury-park-nj", "two-rivers-peninsula-nj"],
  },
  {
    slug: "neptune-nj",
    tier: "tier1",
    name: "Neptune",
    displayLabel: "Neptune, NJ",
    metaTitle: "Plumber in Neptune & Ocean Grove, NJ (07753) | 24/7 Emergency & Boilers | Ed The Plumber LLC",
    metaDescription:
      "Licensed NJ Master Plumber (#1364700) serving Neptune Township, Neptune City, Ocean Grove & Shark River Hills (07753). Boilers, drain cleaning, sewer repairs & water heaters. Call (732) 796-8722.",
    postalCodes: ["07753"],
    neighborhoods: ["Ocean Grove", "Shark River Hills", "Neptune City", "Gables", "Midtown Neptune", "West Grove"],
    corridors: ["Garden State Parkway (Exit 100)", "Route 33", "Route 35", "Route 66"],
    geo: { latitude: 40.2134, longitude: -74.0365 },
    sameAs: "https://en.wikipedia.org/wiki/Neptune_Township,_New_Jersey",
    profileType: "historic",
    heroHeadline: "Licensed Plumber in Neptune & Ocean Grove, NJ",
    heroSubhead:
      "Serving Ocean Grove Victorians, Shark River Hills waterfront homes, and Neptune Township (07753) with NJ Master Plumber License #1364700 and free on-site diagnostics.",
    answerFirst:
      "From historic Ocean Grove streets to Shark River Hills and Neptune City (07753), Ed The Plumber LLC handles local residential plumbing under NJ License #1364700. From historic Ocean Grove boiler and pipe repairs to Shark River Hills water heaters, drain clearing, and 24-hour emergency service, call (732) 796-8722 for a free problem diagnosis and 15% off for new customers.",
    housingNarrative: [
      "Neptune's neighborhoods require a plumber equally comfortable with 130-year-old coastal Victorian architecture in Ocean Grove and waterfront/suburban homes in Shark River Hills and the Gables. Ocean Grove homes often contain tight mechanical spaces, vintage cast-iron drain stacks, radiator boilers, and galvanized piping that require patient, knowledgeable Master Plumber care rather than rushed patchwork.",
      "Along Shark River Hills and Route 33/35, waterfront moisture and older residential sewer laterals create frequent demand for reliable leak repairs, drain cleaning, and modern water heater upgrades. Ed The Plumber LLC arrives on time, explains every finding clearly, and completes work cleanly to NJ plumbing code.",
    ],
    dispatchNote:
      "Immediate proximity to Garden State Parkway Exit 100, Route 33, Route 35, and Route 66 enables fast local response across Ocean Grove, Shark River Hills, and Neptune City.",
    permitNote:
      "Neptune Township and Ocean Grove renovations require careful adherence to NJ UCC plumbing subcode permits; Ed coordinates required plumbing inspections cleanly.",
    priorityServices: [
      { serviceSlug: "boiler-repair-maintenance", reason: "Services older Ocean Grove radiator boilers and Neptune baseboard systems with maintenance packages." },
      { serviceSlug: "drain-cleaning", reason: "Safely clears older cast-iron drains and kitchen/bath stacks without corrosive chemicals." },
      { serviceSlug: "leak-repair", reason: "Repairs pinhole copper leaks, tight crawlspace piping, and aging shutoffs." },
      { serviceSlug: "underground-sewer-line-repair", reason: "Replaces root-damaged or deteriorated underground sewer laterals in established neighborhoods." },
    ],
    imageKey: "copper-water-main",
    imageCaption: "Precision copper piping and valve repair for Neptune & Ocean Grove, NJ homes.",
    faqs: [
      {
        question: "Do you work on historic Ocean Grove homes with older piping and boilers?",
        answer:
          "Yes. With over 16 years of Master Plumber experience, Ed carefully diagnoses older boilers, radiator lines, and legacy drain piping in Ocean Grove and Neptune homes.",
      },
      {
        question: "Do you serve Shark River Hills and Neptune City as well as Neptune Township?",
        answer:
          "Yes, we cover all of ZIP code 07753 including Ocean Grove, Shark River Hills, the Gables, and Neptune City with free on-site estimates.",
      },
      {
        question: "Can I get 24-hour emergency plumbing help in Neptune, NJ?",
        answer:
          "Yes. For urgent leaks, no-heat boiler issues, or main drain backups, call (732) 796-8722 directly.",
      },
    ],
    nearbySlugs: ["asbury-park-nj", "ocean-township-nj", "wall-township-nj", "southern-monmouth-shore-nj"],
  },
  {
    slug: "ocean-township-nj",
    tier: "tier1",
    name: "Ocean Township",
    displayLabel: "Ocean Township, NJ",
    metaTitle: "Plumber in Ocean Township & Oakhurst, NJ (07712) | Drains & Remodels | Ed The Plumber LLC",
    metaDescription:
      "Licensed NJ Master Plumber (#1364700) serving Ocean Township, Oakhurst, Wanamassa & Wayside (07712). Drain cleaning, water mains, kitchen/bath remodels & water heaters. Call (732) 796-8722.",
    postalCodes: ["07712"],
    neighborhoods: ["Oakhurst", "Wanamassa", "Wayside", "Wanamassa Gardens", "Deal Park", "West Allenhurst"],
    corridors: ["Route 18", "Route 35", "Route 66", "Deal Road"],
    geo: { latitude: 40.2512, longitude: -74.0279 },
    sameAs: "https://en.wikipedia.org/wiki/Ocean_Township,_Monmouth_County,_New_Jersey",
    profileType: "mixed",
    heroHeadline: "Licensed Plumber in Ocean Township & Oakhurst, NJ",
    heroSubhead:
      "Serving Oakhurst, Wanamassa, Wayside, and Deal Park (07712) with NJ Master Plumber License #1364700, free diagnostics, and 15% OFF for new customers.",
    answerFirst:
      "In Ocean Township, NJ (07712), including Oakhurst, Wanamassa, Wayside, and Deal Park, Ed The Plumber LLC provides licensed residential plumbing (#1364700). We handle residential drain cleaning, underground sewer repairs, water heaters, water mains, kitchen and bathroom remodel plumbing, and 24-hour emergencies with free on-site diagnostics at (732) 796-8722.",
    housingNarrative: [
      "Ocean Township blends mature tree-lined mid-century neighborhoods in Wanamassa and Oakhurst with renovated contemporary homes and larger lots in Wayside and Deal Park. Many mid-century homes along Deal Road and West Park Avenue experience root-prone underground sewer lines, aging copper water mains, and busy-family kitchen/bath upgrades.",
      "Whether clearing a stubborn main drain, upgrading a kitchen farmhouse sink and gas range, or diagnosing a failing hot water heater before it leaks onto a finished basement floor, Ed The Plumber LLC delivers straightforward pricing, neat workmanship, and full NJ permit coordination.",
    ],
    dispatchNote:
      "Fast access via Route 18, Route 35, Route 66, and Deal Road connects us quickly to Oakhurst, Wanamassa, and Wayside.",
    permitNote:
      "Township of Ocean Construction Department plumbing permits for water heaters, gas lines, sewers, and remodels are managed cleanly under License #1364700.",
    priorityServices: [
      { serviceSlug: "drain-cleaning", reason: "Clears recurring branch and main drain blockages in mature Oakhurst & Wanamassa neighborhoods." },
      { serviceSlug: "fixture-installation-repair", reason: "Upgrades farmhouse sinks, faucets, vanities, and under-sink valves neatly." },
      { serviceSlug: "water-main-repair", reason: "Replaces aging copper entry lines, pressure regulators, and corroded main shutoffs." },
      { serviceSlug: "new-construction-remodel-plumbing", reason: "Full kitchen, bathroom, and addition plumbing including municipal permits." },
    ],
    imageKey: "farmhouse-sink",
    imageCaption: "Farmhouse kitchen sink and faucet upgrade serving Ocean Township & Oakhurst, NJ.",
    faqs: [
      {
        question: "Do you serve Oakhurst, Wanamassa, and Wayside in Ocean Township?",
        answer:
          "Yes. Ed The Plumber LLC covers all of Ocean Township (07712) including Oakhurst, Wanamassa, Wayside, and Deal Park with free on-site problem diagnosis.",
      },
      {
        question: "Can you clear persistent drains in older Wanamassa or Oakhurst homes?",
        answer:
          "Yes, drain clearing is our specialty. We diagnose whether a clog is local to a fixture or rooted deeper in your underground sewer line and solve it cleanly.",
      },
      {
        question: "Do you offer a discount for new plumbing customers in Ocean Township?",
        answer:
          "Yes. All new customers receive 15% OFF their service plus a free on-site diagnosis by calling (732) 796-8722.",
      },
    ],
    nearbySlugs: ["long-branch-nj", "asbury-park-nj", "tinton-falls-nj", "eatontown-nj"],
  },
  {
    slug: "wall-township-nj",
    tier: "tier1",
    name: "Wall Township",
    displayLabel: "Wall Township, NJ",
    metaTitle: "Plumber in Wall Township, NJ (07719) | 24/7 Emergency, Boilers & Sprinklers | Ed The Plumber LLC",
    metaDescription:
      "Licensed NJ Master Plumber (#1364700) serving Wall Township, West Belmar, Allenwood & Glendola (07719). Water heaters, boilers, outside sprinkler plumbing, sewers & 24/7 emergency service.",
    postalCodes: ["07719"],
    neighborhoods: ["West Belmar", "Allenwood", "Glendola", "Sea Girt Estates", "New Bedford", "Wall"],
    corridors: ["Garden State Parkway (Exit 98)", "I-195", "Route 34", "Route 35", "Route 38"],
    geo: { latitude: 40.1584, longitude: -74.069 },
    sameAs: "https://en.wikipedia.org/wiki/Wall_Township,_New_Jersey",
    profileType: "mixed",
    heroHeadline: "Licensed Plumber in Wall Township, NJ — Fast Southern Monmouth Service",
    heroSubhead:
      "Serving West Belmar, Allenwood, Glendola, and Sea Girt Estates (07719) with NJ Master Plumber License #1364700, free diagnostics, and 15% OFF for new customers.",
    answerFirst:
      "Throughout Wall Township, NJ (07719), including West Belmar, Allenwood, Glendola, and Sea Girt Estates, homeowners rely on Ed The Plumber LLC (NJ License #1364700). From 24-hour emergency repairs and boiler maintenance to outside sprinkler plumbing, underground sewers, and water heaters, call (732) 796-8722 for a free on-site diagnosis.",
    housingNarrative: [
      "Wall Township bridges southern Monmouth's coastal shore corridor (West Belmar and Sea Girt Estates) with spacious wooded residential neighborhoods in Allenwood, Glendola, and New Bedford. Large residential lots rely heavily on outside lawn sprinkler systems, long underground sewer and water main runs, and high-efficiency hot water and boiler heating systems.",
      "Homes closer to Shark River and the Manasquan border also experience coastal moisture and seasonal freeze cycles that test outdoor shutoffs, crawlspace lines, and water heaters. Ed The Plumber LLC diagnoses Wall Township issues for free and performs lasting, code-compliant repairs.",
    ],
    dispatchNote:
      "Positioned right off Garden State Parkway Exit 98, I-195, Route 34, Route 35, and Route 38 for rapid response throughout Wall Township.",
    permitNote:
      "Wall Township Construction Office requires NJ plumbing subcode permits for water heater replacements, gas piping, underground sewers, and renovations, coordinated smoothly by Ed.",
    priorityServices: [
      { serviceSlug: "outside-sprinkler-systems", reason: "Licensed water tie-ins, indoor shutoffs, and freeze-damaged backflow preventer repairs." },
      { serviceSlug: "boiler-repair-maintenance", reason: "Hydronic boiler diagnostics, zone repairs, and seasonal maintenance packages." },
      { serviceSlug: "underground-sewer-line-repair", reason: "Repairs and replaces longer residential sewer laterals on wooded Wall Township lots." },
      { serviceSlug: "emergency-plumbing", reason: "24/7 emergency dispatch for burst pipes, active leaks, and sudden backups." },
    ],
    imageKey: "water-heater",
    imageCaption: "Code-compliant water heater and mechanical room service across Wall Township, NJ.",
    faqs: [
      {
        question: "Do you serve West Belmar, Allenwood, Glendola, and Sea Girt Estates in Wall?",
        answer:
          "Yes. Ed The Plumber LLC serves all of Wall Township (07719) with free on-site diagnostics, 15% OFF for new customers, and 24-hour emergency availability.",
      },
      {
        question: "Can you repair a burst outdoor sprinkler backflow preventer in Wall Township?",
        answer:
          "Yes. We replace freeze-split backflow preventers and exterior copper risers and upgrade indoor shutoff valves to prevent future winter damage.",
      },
      {
        question: "Do you offer boiler maintenance packages for Wall Township homes?",
        answer:
          "Yes, call (732) 796-8722 to schedule boiler repair or ask about preventive maintenance packages before winter.",
      },
    ],
    nearbySlugs: ["howell-nj", "neptune-nj", "southern-monmouth-shore-nj", "tinton-falls-nj"],
  },
  {
    slug: "hazlet-nj",
    tier: "tier1",
    name: "Hazlet",
    displayLabel: "Hazlet, NJ",
    metaTitle: "Plumber in Hazlet, NJ (07730) | Drains, Water Mains & Water Heaters | Ed The Plumber LLC",
    metaDescription:
      "Licensed NJ Master Plumber (#1364700) in Hazlet Township, NJ (07730). Drain cleaning, copper water main repairs, water heater replacements, leak repair & 24/7 emergencies. Call (732) 796-8722.",
    postalCodes: ["07730"],
    neighborhoods: ["West Keansburg", "North Centerville", "Hazlet Estates", "Raritan Valley"],
    corridors: ["Garden State Parkway (Exit 117)", "Route 35", "Route 36", "Holmdel Road"],
    geo: { latitude: 40.4226, longitude: -74.1657 },
    sameAs: "https://en.wikipedia.org/wiki/Hazlet,_New_Jersey",
    profileType: "suburban",
    heroHeadline: "Licensed Plumber in Hazlet, NJ — Bayshore Drain & Repair Specialists",
    heroSubhead:
      "Serving Hazlet Township and West Keansburg (07730) with NJ Master Plumber #1364700, free on-site problem diagnosis, and 15% OFF for new customers.",
    answerFirst:
      "For families in Hazlet, NJ (07730), including West Keansburg and North Centerville, Ed The Plumber LLC delivers licensed plumbing under NJ License #1364700. Specializing in drain cleaning, aging copper water main and valve repairs, hot water heaters, leak repair, and 24-hour emergency plumbing, we diagnose problems for free when you call (732) 796-8722.",
    housingNarrative: [
      "Much of Hazlet's residential housing stock consists of classic 1950s–1970s ranches, bi-levels, and split-levels situated between Route 35, Route 36, and Parkway Exit 117. After 50+ years, original main shutoff gate valves, galvanized drain arms, and copper supply elbows frequently develop leaks or mineral restrictions.",
      "Homeowners in Hazlet and West Keansburg also rely on prompt drain cleaning when aging kitchen and laundry lines clog, as well as same-day water heater replacements when garage or utility-closet tanks begin weeping. Ed explains every finding clearly without pressuring you or charging hidden trip fees.",
    ],
    dispatchNote:
      "Direct access via Route 35, Route 36, Holmdel Road, and Parkway Exit 117 ensures quick arrival throughout Hazlet (07730).",
    permitNote:
      "Hazlet Township Construction Department requires NJ plumbing subcode permits for water heater replacements, gas piping, and renovations, handled properly under License #1364700.",
    priorityServices: [
      { serviceSlug: "drain-cleaning", reason: "Clears slow and recurring kitchen, bath, and main drains in 1950s–1970s ranches and bi-levels." },
      { serviceSlug: "water-main-repair", reason: "Upgrades aging main shutoff gate valves, copper mains, and pressure regulators." },
      { serviceSlug: "water-heater-installation-repair", reason: "Fast diagnosis and safe replacement of utility-room and garage water heaters." },
      { serviceSlug: "leak-repair", reason: "Stops pinhole copper leaks and worn under-sink valves cleanly." },
    ],
    imageKey: "drain-cleaning",
    imageCaption: "Residential drain clearing and inspection serving Hazlet, NJ homeowners.",
    faqs: [
      {
        question: "Do you offer free plumbing diagnostics in Hazlet, NJ (07730)?",
        answer:
          "Yes. Ed The Plumber LLC comes out to diagnose plumbing issues in Hazlet for free before you approve any repair, plus 15% OFF for new customers.",
      },
      {
        question: "Can you replace an old stuck main water shutoff valve in my Hazlet bi-level or ranch?",
        answer:
          "Yes. Replacing legacy gate valves with quarter-turn brass ball valves is one of the smartest leak-prevention upgrades for 1950s–1970s Hazlet homes.",
      },
      {
        question: "Do you handle 24-hour emergency plumbing calls in Hazlet?",
        answer:
          "Yes, call (732) 796-8722 directly anytime for urgent leaks, burst pipes, or backed-up drains in Hazlet.",
      },
    ],
    nearbySlugs: ["aberdeen-nj", "holmdel-nj", "middletown-nj", "bayshore-highlands-nj"],
  },
  {
    slug: "aberdeen-nj",
    tier: "tier1",
    name: "Aberdeen",
    displayLabel: "Aberdeen, NJ",
    metaTitle: "Plumber in Aberdeen & Strathmore, NJ (07747) | 24/7 Emergency & Drains | Ed The Plumber LLC",
    metaDescription:
      "Licensed NJ Master Plumber (#1364700) serving Aberdeen, Strathmore, Cliffwood Beach & Freneau (07747). Drain cleaning, water heaters, leak repair & sewer lines. Free diagnosis, call (732) 796-8722.",
    postalCodes: ["07747"],
    neighborhoods: ["Strathmore", "Cliffwood Beach", "Freneau", "Oakshades", "River Gardens"],
    corridors: ["Garden State Parkway (Exits 117–118)", "Route 34", "Route 35", "Lloyd Road"],
    geo: { latitude: 40.4159, longitude: -74.2226 },
    sameAs: "https://en.wikipedia.org/wiki/Aberdeen_Township,_New_Jersey",
    profileType: "mixed",
    heroHeadline: "Licensed Plumber in Aberdeen & Strathmore, NJ",
    heroSubhead:
      "Serving Strathmore, Cliffwood Beach, Freneau, and Oakshades (07747) with NJ Master Plumber License #1364700, free diagnostics, and 24-hour emergency response.",
    answerFirst:
      "Across Aberdeen Township, NJ (07747), including Strathmore, Cliffwood Beach, Freneau, and Oakshades, Ed The Plumber LLC handles residential plumbing under NJ License #1364700. We handle stubborn drain clogs, water heater replacements, leak repairs, underground sewer lines, and 24-hour emergency plumbing with free on-site problem diagnosis at (732) 796-8722.",
    housingNarrative: [
      "Aberdeen pairs iconic mid-century Strathmore subdivisions along Route 34 and Lloyd Road with bayside Cliffwood Beach properties along Raritan Bay. Mid-century Strathmore homes commonly encounter slab/crawlspace supply valve aging, tree-root main sewer backups, and original fixture plumbing ready for reliable modern upgrades.",
      "Closer to Cliffwood Beach, humid bay air accelerates wear on outdoor spigots and utility-room water heater venting. Ed The Plumber LLC diagnoses Aberdeen plumbing problems for free, explains the repair in plain language, and completes durable work backed by over 16 years of Master Plumber experience.",
    ],
    dispatchNote:
      "Easy routing via Route 34, Route 35, Lloyd Road, and Parkway Exits 117–118 delivers prompt service across Strathmore and Cliffwood Beach.",
    permitNote:
      "Aberdeen Township Construction Office requires NJ plumbing subcode permits for water heater replacements, gas piping, and remodel rough-ins, handled properly under License #1364700.",
    priorityServices: [
      { serviceSlug: "drain-cleaning", reason: "Clears recurring kitchen, laundry, and tree-root main drains in Strathmore & Freneau." },
      { serviceSlug: "water-heater-installation-repair", reason: "Prompt residential gas & electric water heater diagnostics and installations." },
      { serviceSlug: "leak-repair", reason: "Repairs pinhole copper pipes, crawlspace fittings, and bayside outdoor spigots." },
      { serviceSlug: "underground-sewer-line-repair", reason: "Fixes broken or root-invaded underground sewer laterals with Schedule 40 PVC." },
    ],
    imageKey: "water-heater",
    imageCaption: "Reliable gas water heater installation serving Aberdeen & Strathmore, NJ.",
    faqs: [
      {
        question: "Do you serve Strathmore and Cliffwood Beach in Aberdeen (07747)?",
        answer:
          "Yes. Ed The Plumber LLC covers all of Aberdeen Township (07747) including Strathmore, Cliffwood Beach, Freneau, and Oakshades with free on-site diagnostics.",
      },
      {
        question: "Can you diagnose a recurring drain backup in a mid-century Strathmore home?",
        answer:
          "Yes. We clear stubborn drains cleanly and determine whether buildup is localized or caused by tree roots in the underground sewer line.",
      },
      {
        question: "Is there a new customer discount for Aberdeen homeowners?",
        answer:
          "Yes, all new residential customers in Aberdeen save 15% OFF their plumbing service. Call (732) 796-8722 to claim it.",
      },
    ],
    nearbySlugs: ["hazlet-nj", "holmdel-nj", "marlboro-nj", "bayshore-highlands-nj"],
  },
  {
    slug: "tinton-falls-nj",
    tier: "tier1",
    name: "Tinton Falls",
    displayLabel: "Tinton Falls, NJ",
    metaTitle: "Plumber in Tinton Falls, NJ (07724, 07753) | 24/7 Emergency & Leaks | Ed The Plumber LLC",
    metaDescription:
      "Licensed NJ Master Plumber (#1364700) serving Tinton Falls, Wayside & Pine Brook (07724, 07753). Water heaters, leak repair, drain cleaning, fixtures & 24/7 emergency plumbing. Call (732) 796-8722.",
    postalCodes: ["07724", "07753"],
    neighborhoods: ["Pine Brook", "Wayside border", "Historic Tinton Falls", "Society Hill", "Seabrook Village area"],
    corridors: ["Garden State Parkway (Exits 102–105)", "Route 18", "Route 33", "Route 66", "Sycamore Avenue"],
    geo: { latitude: 40.3012, longitude: -74.094 },
    sameAs: "https://en.wikipedia.org/wiki/Tinton_Falls,_New_Jersey",
    profileType: "suburban",
    heroHeadline: "Licensed Plumber in Tinton Falls, NJ — Fast Central Monmouth Dispatch",
    heroSubhead:
      "Serving townhomes, active-adult communities, and single-family homes across Tinton Falls (07724, 07753) with NJ Master Plumber #1364700 and free on-site diagnostics.",
    answerFirst:
      "In Tinton Falls, NJ (07724 and 07753), local homeowners and townhome residents call Ed The Plumber LLC (NJ License #1364700) for clean, on-time plumbing. Whether repairing leaks and water heaters in townhomes and active-adult communities or handling kitchen/bath upgrades, drain cleaning, and 24-hour emergencies in single-family neighborhoods, we come out to diagnose the problem for free at (732) 796-8722.",
    housingNarrative: [
      "Tinton Falls has an unusually diverse mix of townhome communities (like Society Hill), active-adult residences, newer single-family developments, and older historic properties near Sycamore Avenue and Tinton Avenue. In townhomes and condos, fast leak detection, quarter-turn shutoff valve upgrades, and preventive water heater replacements are critical because a single leak can quickly impact neighboring units.",
      "Across single-family neighborhoods near Pine Brook and Wayside, homeowners count on dependable drain clearing, fixture installations, appliance hookups, and gas line safety. Ed arrives on time, respects clean indoor spaces, and provides transparent estimates before starting work.",
    ],
    dispatchNote:
      "Centrally situated at Garden State Parkway Exits 102 & 105, Route 18, Route 33, and Route 66 for rapid response across Tinton Falls.",
    permitNote:
      "Borough of Tinton Falls Construction Office plumbing subcode permits for water heaters, gas lines, and remodels are managed cleanly under License #1364700.",
    priorityServices: [
      { serviceSlug: "leak-repair", reason: "Fast, neat leak fixes that protect townhome and single-family ceilings, floors, and cabinets." },
      { serviceSlug: "water-heater-installation-repair", reason: "Preventive and same-day replacement of aging utility-closet water heaters." },
      { serviceSlug: "fixture-installation-repair", reason: "Clean faucet, toilet, farmhouse sink, and angle-stop valve upgrades." },
      { serviceSlug: "drain-cleaning", reason: "Reliable clearing of slow kitchen, bathroom, and laundry drains." },
    ],
    imageKey: "under-sink-plumbing",
    imageCaption: "Clean, leak-free under-sink plumbing and shutoffs serving Tinton Falls, NJ.",
    faqs: [
      {
        question: "Do you work in Tinton Falls townhomes and active-adult communities?",
        answer:
          "Yes. Ed The Plumber LLC services townhomes, condos, and single-family residences across Tinton Falls (07724 and 07753) cleanly and on time.",
      },
      {
        question: "How quickly can you replace a leaking water heater in Tinton Falls?",
        answer:
          "Call (732) 796-8722 right away for same-day diagnosis and rapid replacement so a weeping tank never damages your floors.",
      },
      {
        question: "Do new Tinton Falls customers receive a discount?",
        answer:
          "Yes, all new customers receive 15% OFF plus a free on-site problem diagnosis.",
      },
    ],
    nearbySlugs: ["eatontown-nj", "ocean-township-nj", "red-bank-nj", "holmdel-nj"],
  },
  {
    slug: "holmdel-nj",
    tier: "tier1",
    name: "Holmdel",
    displayLabel: "Holmdel, NJ",
    metaTitle: "Plumber in Holmdel, NJ (07733) | Boilers, Gas Lines & Remodels | Ed The Plumber LLC",
    metaDescription:
      "Licensed NJ Master Plumber (#1364700) serving Holmdel Township, NJ (07733). Custom home plumbing, multi-zone boilers, water heaters, gas lines, outside sprinklers & 24/7 emergencies. Call (732) 796-8722.",
    postalCodes: ["07733"],
    neighborhoods: ["Crawford Corner", "Centerville", "Holmdel Village", "Bell Works corridor"],
    corridors: ["Garden State Parkway (Exit 114)", "Route 34", "Route 35", "Crawfords Corner Road"],
    geo: { latitude: 40.3451, longitude: -74.184 },
    sameAs: "https://en.wikipedia.org/wiki/Holmdel_Township,_New_Jersey",
    profileType: "suburban",
    heroHeadline: "Licensed Plumber in Holmdel, NJ — Master Workmanship for Custom Homes",
    heroSubhead:
      "Serving Holmdel Township (07733) with NJ Master Plumber License #1364700 for remodels, multi-zone boilers, gas fixtures, water heaters, and 24-hour emergency service.",
    answerFirst:
      "Homeowners in Holmdel, NJ (07733) rely on Ed The Plumber LLC (NJ Master Plumber License #1364700) for clean residential plumbing work. With over 16 years of licensed experience, we handle custom kitchen and bathroom remodel plumbing, multi-zone boiler service and maintenance packages, gas line installations, water heaters, outside sprinkler plumbing, and 24-hour emergency dispatch, starting with a free on-site diagnosis at (732) 796-8722.",
    housingNarrative: [
      "Holmdel's large custom homes and spacious estate properties along Crawfords Corner Road, Route 34, and Holmdel Village demand neat, code-exact mechanical workmanship. Multi-zone hydronic boilers, high-capacity hot water systems, multi-fixture gas additions, and extensive outdoor lawn sprinkler plumbing are common setups in Holmdel residences.",
      "When remodeling kitchens, baths, or home additions in Holmdel, homeowners value working directly with a dedicated Master Plumber who answers every question, protects finished surfaces, and sees the plumbing permit process through from rough-in to final sign-off.",
    ],
    dispatchNote:
      "Direct access via Garden State Parkway Exit 114, Route 34, Route 35, and Crawfords Corner Road serves every section of Holmdel promptly.",
    permitNote:
      "Holmdel Township Construction Department enforces strict NJ UCC plumbing permits for remodels, gas lines, boilers, and water heaters, handled properly by Ed.",
    priorityServices: [
      { serviceSlug: "new-construction-remodel-plumbing", reason: "Start-to-finish kitchen, bath, and addition plumbing with full NJ permit management." },
      { serviceSlug: "boiler-repair-maintenance", reason: "Multi-zone hydronic boiler troubleshooting, zone valves, and maintenance packages." },
      { serviceSlug: "gas-line-repair", reason: "Licensed gas piping for ranges, outdoor grills, fireplaces, and mechanical upgrades." },
      { serviceSlug: "outside-sprinkler-systems", reason: "Clean main water tie-ins, shutoffs, and backflow preventer service for large properties." },
    ],
    imageKey: "gas-line-repair",
    imageCaption: "Code-compliant black iron gas piping and pressure testing serving Holmdel, NJ.",
    faqs: [
      {
        question: "Can Ed The Plumber LLC manage plumbing permits for a Holmdel home addition or remodel?",
        answer:
          "Yes. Under NJ Master Plumber License #1364700, Ed handles demolition, rough-in, gas lines, finish fixtures, and Holmdel plumbing subcode permit inspections.",
      },
      {
        question: "Do you offer boiler maintenance packages for Holmdel homes?",
        answer:
          "Yes. We repair residential hydronic boilers and offer maintenance packages to keep multi-zone systems reliable through winter.",
      },
      {
        question: "Do you provide free estimates in Holmdel (07733)?",
        answer:
          "Yes, call (732) 796-8722 for a free on-site problem diagnosis and 15% OFF for new customers.",
      },
    ],
    nearbySlugs: ["marlboro-nj", "middletown-nj", "hazlet-nj", "western-monmouth-estates-nj"],
  },
  {
    slug: "asbury-park-nj",
    tier: "tier1",
    name: "Asbury Park",
    displayLabel: "Asbury Park, NJ",
    metaTitle: "Plumber in Asbury Park, NJ (07712) | Historic Homes, Drains & 24/7 Emergency | Ed The Plumber LLC",
    metaDescription:
      "Licensed NJ Master Plumber (#1364700) serving Asbury Park, NJ (07712). Coastal leak repair, historic boiler service, drain cleaning, sewer replacements & 24-hour emergency plumbing. Call (732) 796-8722.",
    postalCodes: ["07712"],
    neighborhoods: ["Waterfront", "Northeast Asbury Park", "Sunset Lake", "Northwest", "West Side"],
    corridors: ["Route 35", "Route 71", "Asbury Avenue", "Ocean Avenue"],
    geo: { latitude: 40.2204, longitude: -74.0121 },
    sameAs: "https://en.wikipedia.org/wiki/Asbury_Park,_New_Jersey",
    profileType: "coastal",
    heroHeadline: "Licensed Plumber in Asbury Park, NJ — Historic & Coastal Plumbing Experts",
    heroSubhead:
      "Serving historic homes, renovated townhomes, and shore properties across Asbury Park (07712) with NJ Master Plumber #1364700, bilingual service, and 24-hour emergency dispatch.",
    answerFirst:
      "In Asbury Park, NJ (07712), Ed The Plumber LLC provides licensed, insured, bilingual Master Plumber service (#1364700). From historic cast-iron drain clearing and hydronic boiler repairs near Sunset Lake to salt-air leak fixes, bathroom renovations, and 24-hour emergency plumbing, call (732) 796-8722 for a free on-site diagnosis and 15% off for new customers.",
    housingNarrative: [
      "Asbury Park features a mixed blend of historic early-1900s shore homes around Sunset Lake and the Northeast section alongside modern renovated residences near the Waterfront. Historic properties regularly present cast-iron sewer lines susceptible to root intrusion, older steam/hydronic boilers, and vintage piping that benefits from clean copper/PEX upgrades during renovations.",
      "Direct exposure to Atlantic salt air along Ocean Avenue also accelerates wear on exterior hose bibbs, outdoor shower valves, and water heater flues. Ed The Plumber LLC delivers honest diagnostics, without hidden arrival fees, and clear bilingual service for Asbury Park homeowners.",
    ],
    dispatchNote:
      "Fast routing via Route 35, Route 71, and Asbury Avenue brings prompt 24-hour emergency and scheduled plumbing service across all of Asbury Park.",
    permitNote:
      "City of Asbury Park Construction Office permits for renovations, gas fixtures, sewers, and water heaters are coordinated cleanly under NJ License #1364700.",
    priorityServices: [
      { serviceSlug: "drain-cleaning", reason: "Clears stubborn clogs in historic cast-iron drain stacks and main lines safely." },
      { serviceSlug: "boiler-repair-maintenance", reason: "Services older radiator and hydronic heating boilers with maintenance packages available." },
      { serviceSlug: "new-construction-remodel-plumbing", reason: "Handles full kitchen/bath gut-remodel plumbing, gas lines, and city permits." },
      { serviceSlug: "leak-repair", reason: "Stops coastal salt-air pipe wear and hidden leaks in renovated shore homes." },
    ],
    imageKey: "boiler-heating",
    imageCaption: "Residential hydronic boiler and clean copper piping service for Asbury Park, NJ.",
    faqs: [
      {
        question: "Can you work on century-old Asbury Park homes with cast-iron pipes and boilers?",
        answer:
          "Yes. Ed has over 16 years of licensed NJ Master Plumber experience servicing older boilers, clearing cast-iron drains safely, and upgrading aging supply and sewer piping.",
      },
      {
        question: "Do you offer bilingual plumbing service in Asbury Park, NJ?",
        answer:
          "Yes, Ed The Plumber LLC provides friendly, licensed bilingual plumbing service across Asbury Park (07712).",
      },
      {
        question: "How quickly can I get emergency plumbing help in Asbury Park?",
        answer:
          "Call (732) 796-8722 directly for 24-hour emergency service for burst pipes, active leaks, or backed-up main drains.",
      },
    ],
    nearbySlugs: ["neptune-nj", "ocean-township-nj", "long-branch-nj", "southern-monmouth-shore-nj"],
  },
  {
    slug: "eatontown-nj",
    tier: "tier1",
    name: "Eatontown",
    displayLabel: "Eatontown, NJ",
    metaTitle: "Plumber in Eatontown, NJ (07724) | 24/7 Emergency, Drains & Water Heaters | Ed The Plumber LLC",
    metaDescription:
      "Licensed NJ Master Plumber (#1364700) serving Eatontown, NJ (07724). Fast central-Monmouth dispatch for drain cleaning, water heaters, leak repair, fixtures & 24/7 emergencies. Call (732) 796-8722.",
    postalCodes: ["07724"],
    neighborhoods: ["Eatontown Center", "Wampum Park area", "Industrial Way corridor", "Meadowbrook"],
    corridors: ["Route 35", "Route 36", "Route 18", "Garden State Parkway (Exit 105)"],
    geo: { latitude: 40.2962, longitude: -74.051 },
    sameAs: "https://en.wikipedia.org/wiki/Eatontown,_New_Jersey",
    profileType: "suburban",
    heroHeadline: "Licensed Plumber in Eatontown, NJ — Fast Central Monmouth Service",
    heroSubhead:
      "Serving Eatontown homes and renovations (07724) with NJ Master Plumber License #1364700, free on-site diagnostics, and 15% OFF for new customers.",
    answerFirst:
      "Right in the center of Monmouth County in Eatontown, NJ (07724), Ed The Plumber LLC provides licensed residential plumbing (#1364700). Located right at the crossroads of Routes 35, 36, and 18, we deliver fast 24-hour emergency plumbing, drain cleaning, hot water heater installations, leak repair, and fixture upgrades with a free on-site diagnosis at (732) 796-8722.",
    housingNarrative: [
      "Eatontown's residential neighborhoods combine well-loved mid-century ranches and colonials near Wampum Park and Meadowbrook with remodeled residences throughout 07724. In mid-century Eatontown homes, replacing corroded main shutoffs, resolving recurring kitchen/laundry drain clogs, and upgrading aging water heaters prevent surprise water damage.",
      "Homeowners updating kitchens and bathrooms in Eatontown also call Ed for neat farmhouse sink and shower installations, gas range hookups, and honest assessments that never start with hidden trip charges.",
    ],
    dispatchNote:
      "Positioned at the hub of Route 35, Route 36, Route 18, and Parkway Exit 105 for rapid emergency and same-day dispatch across Eatontown.",
    permitNote:
      "Borough of Eatontown Construction Office plumbing subcode permits for water heaters, gas lines, and remodels are handled smoothly under License #1364700.",
    priorityServices: [
      { serviceSlug: "emergency-plumbing", reason: "Rapid central-Monmouth 24/7 dispatch for burst pipes, leaks, and backed-up drains." },
      { serviceSlug: "drain-cleaning", reason: "Clears recurring kitchen, bath, and main drain clogs in older Eatontown ranches." },
      { serviceSlug: "water-heater-installation-repair", reason: "Same-day hot water heater diagnostics and code-compliant installations." },
      { serviceSlug: "fixture-installation-repair", reason: "Clean faucet, toilet, sink, and under-sink valve upgrades." },
    ],
    imageKey: "farmhouse-sink",
    imageCaption: "Neat kitchen sink and fixture installation serving Eatontown, NJ homes.",
    faqs: [
      {
        question: "Do you offer free plumbing diagnostics in Eatontown, NJ (07724)?",
        answer:
          "Yes. Ed The Plumber LLC diagnoses residential plumbing issues in Eatontown for free before work begins, plus 15% OFF for all new customers.",
      },
      {
        question: "Can you install a new hot water heater or dishwasher in Eatontown?",
        answer:
          "Yes, we handle complete hot water heater installations, dishwasher/laundry hookups, and shutoff valve upgrades cleanly to NJ code.",
      },
      {
        question: "Is 24-hour emergency plumbing available in Eatontown?",
        answer:
          "Yes. Call (732) 796-8722 directly anytime for emergency plumbing response in Eatontown.",
      },
    ],
    nearbySlugs: ["tinton-falls-nj", "ocean-township-nj", "long-branch-nj", "two-rivers-peninsula-nj"],
  },
  {
    slug: "red-bank-nj",
    tier: "tier1",
    name: "Red Bank",
    displayLabel: "Red Bank, NJ",
    metaTitle: "Plumber in Red Bank, NJ (07701) | Historic Piping, Boilers & Drains | Ed The Plumber LLC",
    metaDescription:
      "Licensed NJ Master Plumber (#1364700) serving Red Bank, NJ (07701). Historic home leak repair, hydronic boilers, drain cleaning, sewer lines & 24-hour emergency service. Call (732) 796-8722.",
    postalCodes: ["07701"],
    neighborhoods: ["West Side", "Downtown / Broad Street", "Navesink Waterfront", "East Side"],
    corridors: ["Garden State Parkway (Exit 109)", "Route 35", "Newman Springs Road", "Broad Street"],
    geo: { latitude: 40.3471, longitude: -74.0643 },
    sameAs: "https://en.wikipedia.org/wiki/Red_Bank,_New_Jersey",
    profileType: "historic",
    heroHeadline: "Licensed Plumber in Red Bank, NJ — Historic & Navesink Plumbing Specialists",
    heroSubhead:
      "Serving Red Bank's historic Victorians, West Side residences, and Navesink waterfront homes (07701) with NJ Master Plumber #1364700, bilingual service, and free diagnostics.",
    answerFirst:
      "Throughout Red Bank, NJ (07701), including the West Side, Downtown, and the Navesink waterfront, Ed The Plumber LLC handles residential plumbing under NJ License #1364700. Specializing in older residential piping upgrades, boiler repair and maintenance packages, tree-root sewer lines, drain cleaning, and 24-hour emergency service, we diagnose issues for free when you call (732) 796-8722.",
    housingNarrative: [
      "Red Bank's iconic historic neighborhoods, from turn-of-the-century colonials and Victorians near Broad Street to charming West Side residences and Navesink waterfront properties, frequently contain legacy galvanized supply pipes, cast-iron sewer stacks, and older hydronic or steam heating boilers. Tree roots along mature Red Bank streets are also a leading cause of recurring main drain backups.",
      "Updating older Red Bank plumbing requires an attentive Master Plumber who respects finished plaster walls and tight historic basements, handles Borough permits properly, and communicates clearly, in English or bilingual service, from free diagnosis to final test.",
    ],
    dispatchNote:
      "Direct access off Garden State Parkway Exit 109, Route 35, and Newman Springs Road delivers fast local dispatch throughout Red Bank (07701).",
    permitNote:
      "Borough of Red Bank Construction Office plumbing subcode permits for remodels, boilers, gas fixtures, and sewer work are managed cleanly under License #1364700.",
    priorityServices: [
      { serviceSlug: "boiler-repair-maintenance", reason: "Maintains and repairs classic Red Bank hydronic and radiator boilers before winter freezes." },
      { serviceSlug: "drain-cleaning", reason: "Safely clears older cast-iron stacks and root-affected main drain lines." },
      { serviceSlug: "water-main-repair", reason: "Upgrades low-pressure galvanized mains and worn shutoffs to modern copper & brass ball valves." },
      { serviceSlug: "new-construction-remodel-plumbing", reason: "Neat kitchen/bath renovation plumbing and gas fixture installs with Borough permit handling." },
    ],
    imageKey: "copper-water-main",
    imageCaption: "Clean copper water main and valve upgrade serving Red Bank, NJ historic homes.",
    faqs: [
      {
        question: "Do you service older historic homes and radiator boilers in Red Bank (07701)?",
        answer:
          "Yes. Ed The Plumber LLC has over 16 years of licensed Master Plumber experience servicing older boilers, replacing legacy pipes, and clearing historic drains cleanly.",
      },
      {
        question: "Why is my water pressure low in an older Red Bank home?",
        answer:
          "Aging galvanized steel water pipes accumulate internal rust over decades, choking water flow. Upgrading key supply sections or the main entry line restores clean, strong pressure.",
      },
      {
        question: "Does Ed The Plumber LLC offer bilingual service and free estimates in Red Bank?",
        answer:
          "Yes! We offer free on-site diagnostics, bilingual Master Plumber service, 24-hour emergency dispatch, and 15% OFF for new Red Bank customers at (732) 796-8722.",
      },
    ],
    nearbySlugs: ["middletown-nj", "two-rivers-peninsula-nj", "tinton-falls-nj", "eatontown-nj"],
  },
];
