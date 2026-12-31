import { MonmouthLocation } from "@/data/locations-tier1";

/**
 * 5 deeply localized Tier-2 Regional Monmouth County Hubs covering ALL 21 Tier-2 municipalities
 * with >= 65% unique coastal, bayshore, and western-estate content (zero thin doorway pages).
 */
export const TIER2_CLUSTER_LOCATIONS: MonmouthLocation[] = [
  {
    slug: "two-rivers-peninsula-nj",
    tier: "tier2-cluster",
    name: "Rumson, Fair Haven, Little Silver, Shrewsbury, Oceanport & Monmouth Beach",
    displayLabel: "Two Rivers Peninsula, NJ",
    metaTitle: "Plumber in Rumson, Fair Haven, Little Silver, Shrewsbury, Oceanport & Monmouth Beach, NJ | Ed The Plumber LLC",
    metaDescription:
      "Licensed NJ Master Plumber (#1364700) serving Rumson (07760), Fair Haven (07704), Little Silver (07739), Shrewsbury (07702), Oceanport (07757) & Monmouth Beach (07750). Call (732) 796-8722.",
    postalCodes: ["07760", "07704", "07739", "07702", "07757", "07750"],
    neighborhoods: [
      "Rumson",
      "Fair Haven",
      "Little Silver",
      "Shrewsbury",
      "Oceanport",
      "Monmouth Beach",
      "Sea Bright border",
    ],
    corridors: ["River Road (CR 520)", "Sycamore Avenue", "Ocean Avenue (Rt 36)", "Route 35"],
    geo: { latitude: 40.3654, longitude: -74.0112 },
    sameAs: "https://en.wikipedia.org/wiki/Rumson,_New_Jersey",
    coveredCities: [
      { name: "Rumson", postalCodes: ["07760"], sameAs: "https://en.wikipedia.org/wiki/Rumson,_New_Jersey" },
      { name: "Fair Haven", postalCodes: ["07704"], sameAs: "https://en.wikipedia.org/wiki/Fair_Haven,_New_Jersey" },
      { name: "Little Silver", postalCodes: ["07739"], sameAs: "https://en.wikipedia.org/wiki/Little_Silver,_New_Jersey" },
      { name: "Shrewsbury", postalCodes: ["07702"], sameAs: "https://en.wikipedia.org/wiki/Shrewsbury,_New_Jersey" },
      { name: "Oceanport", postalCodes: ["07757"], sameAs: "https://en.wikipedia.org/wiki/Oceanport,_New_Jersey" },
      { name: "Monmouth Beach", postalCodes: ["07750"], sameAs: "https://en.wikipedia.org/wiki/Monmouth_Beach,_New_Jersey" },
    ],
    profileType: "coastal",
    heroHeadline: "Licensed Plumber Serving Rumson, Fair Haven, Little Silver, Shrewsbury, Oceanport & Monmouth Beach",
    heroSubhead:
      "Dedicated Master Plumber (#1364700) for Navesink and Shrewsbury River peninsula homes, from luxury coastal remodels and boilers to salt-air leak protection and 24/7 emergencies.",
    answerFirst:
      "Ed The Plumber LLC serves the entire Two Rivers peninsula in Monmouth County, NJ, including Rumson (07760), Fair Haven (07704), Little Silver (07739), Shrewsbury (07702), Oceanport (07757), and Monmouth Beach (07750), under NJ Master Plumber License #1364700. Call (732) 796-8722 for free on-site diagnostics, 15% off for new customers, and 24-hour emergency plumbing.",
    housingNarrative: [
      "Framed by the Navesink and Shrewsbury Rivers and the Atlantic Ocean, homes in Rumson, Fair Haven, Little Silver, Oceanport, and Monmouth Beach experience high coastal water tables, salt-air corrosion on outdoor showers and sprinkler manifolds, and elevated seasonal moisture in crawlspaces and mechanical rooms.",
      "Meanwhile, classic historic homes in Shrewsbury and Fair Haven alongside custom waterfront renovations in Rumson and Little Silver demand neat, detail-conscious Master Plumber workmanship for multi-zone hydronic boilers, custom kitchen/bath fixture installs, gas line runs, and municipal permit inspections.",
    ],
    dispatchNote:
      "Fast local routing along River Road, Ridge Road, Sycamore Avenue, Route 35, and Route 36 reaches all six Two Rivers boroughs promptly.",
    permitNote:
      "Each Two Rivers borough maintains strict NJ UCC plumbing subcode inspection schedules; Ed manages permit paperwork and inspections cleanly from start to finish.",
    priorityServices: [
      { serviceSlug: "new-construction-remodel-plumbing", reason: "Clean kitchen, bath, and waterfront addition plumbing with full borough permit coordination." },
      { serviceSlug: "boiler-repair-maintenance", reason: "Multi-zone hydronic boiler repairs and maintenance packages for peninsula homes." },
      { serviceSlug: "leak-repair", reason: "Stops salt-air corrosion on outdoor spigots, crawlspace piping, and coastal shutoffs." },
      { serviceSlug: "outside-sprinkler-systems", reason: "Licensed water tie-ins, indoor shutoffs, and backflow preventer repairs." },
    ],
    imageKey: "shower-tub",
    imageCaption: "Custom residential bathroom shower and tub plumbing for Two Rivers Monmouth County homes.",
    faqs: [
      {
        question: "Do you serve all six Two Rivers towns (Rumson, Fair Haven, Little Silver, Shrewsbury, Oceanport, Monmouth Beach)?",
        answer:
          "Yes. Ed The Plumber LLC serves every town across the Two Rivers peninsula with free on-site diagnostics, 15% OFF for new customers, and 24-hour emergency service.",
      },
      {
        question: "Why do waterfront homes in Monmouth Beach, Oceanport, and Rumson see faster outdoor valve wear?",
        answer:
          "Salt air from the Atlantic and the Navesink/Shrewsbury Rivers corrodes outdoor brass spigots, shower connections, and sprinkler backflow preventers faster than inland, requiring durable materials and regular checks.",
      },
      {
        question: "Can Ed handle full kitchen/bath remodel plumbing and borough permits in Fair Haven or Little Silver?",
        answer:
          "Yes. Ed The Plumber LLC (NJ Lic. #1364700) manages demolition, rough-in, gas lines, finish fixtures, and municipal plumbing inspections cleanly.",
      },
    ],
    nearbySlugs: ["red-bank-nj", "middletown-nj", "long-branch-nj", "eatontown-nj"],
  },
  {
    slug: "southern-monmouth-shore-nj",
    tier: "tier2-cluster",
    name: "Manasquan, Belmar, Brielle, Spring Lake, Sea Girt, Avon-by-the-Sea & Bradley Beach",
    displayLabel: "Southern Monmouth Shore, NJ",
    metaTitle: "Plumber in Manasquan, Belmar, Brielle, Spring Lake, Sea Girt, Avon & Bradley Beach, NJ | Ed The Plumber LLC",
    metaDescription:
      "Licensed NJ Master Plumber (#1364700) serving Manasquan (08736), Belmar (07719), Brielle (08730), Spring Lake & Spring Lake Heights (07762), Sea Girt (08750), Avon (07717) & Bradley Beach (07720). Call (732) 796-8722.",
    postalCodes: ["08736", "07719", "08730", "07762", "08750", "07717", "07720"],
    neighborhoods: [
      "Manasquan",
      "Belmar",
      "Brielle",
      "Spring Lake",
      "Spring Lake Heights",
      "Sea Girt",
      "Avon-by-the-Sea",
      "Bradley Beach",
    ],
    corridors: ["Route 71", "Route 35", "Ocean Avenue", "Garden State Parkway (Exit 98)"],
    geo: { latitude: 40.1537, longitude: -74.0282 },
    sameAs: "https://en.wikipedia.org/wiki/Spring_Lake,_New_Jersey",
    coveredCities: [
      { name: "Manasquan", postalCodes: ["08736"], sameAs: "https://en.wikipedia.org/wiki/Manasquan,_New_Jersey" },
      { name: "Belmar", postalCodes: ["07719"], sameAs: "https://en.wikipedia.org/wiki/Belmar,_New_Jersey" },
      { name: "Brielle", postalCodes: ["08730"], sameAs: "https://en.wikipedia.org/wiki/Brielle,_New_Jersey" },
      { name: "Spring Lake", postalCodes: ["07762"], sameAs: "https://en.wikipedia.org/wiki/Spring_Lake,_New_Jersey" },
      { name: "Spring Lake Heights", postalCodes: ["07762"], sameAs: "https://en.wikipedia.org/wiki/Spring_Lake_Heights,_New_Jersey" },
      { name: "Sea Girt", postalCodes: ["08750"], sameAs: "https://en.wikipedia.org/wiki/Sea_Girt,_New_Jersey" },
      { name: "Avon-by-the-Sea", postalCodes: ["07717"], sameAs: "https://en.wikipedia.org/wiki/Avon-by-the-Sea,_New_Jersey" },
      { name: "Bradley Beach", postalCodes: ["07720"], sameAs: "https://en.wikipedia.org/wiki/Bradley_Beach,_New_Jersey" },
    ],
    profileType: "coastal",
    heroHeadline: "Licensed Coastal Plumber for Manasquan, Belmar, Spring Lake, Sea Girt, Brielle, Avon & Bradley Beach",
    heroSubhead:
      "Year-round and seasonal Jersey Shore plumbing under NJ Master Plumber License #1364700, salt-air leak fixes, drain clearing, outdoor showers, boilers, and 24-hour emergency service.",
    answerFirst:
      "Ed The Plumber LLC serves southern Monmouth County's shore boroughs, including Manasquan (08736), Belmar (07719), Brielle (08730), Spring Lake & Spring Lake Heights (07762), Sea Girt (08750), Avon-by-the-Sea (07717), and Bradley Beach (07720), under NJ Master Plumber License #1364700. Call (732) 796-8722 for free diagnostics, 15% off for new customers, and 24-hour emergency shore dispatch.",
    housingNarrative: [
      "Southern Monmouth's oceanfront boroughs, spanning stately Victorian homes in Spring Lake, Sea Girt, and Avon-by-the-Sea to lively beach cottages and elevated shore builds in Belmar, Manasquan, Bradley Beach, and Brielle, face intense salt air, high coastal water tables, and heavy summer guest loads on drains and hot water heaters.",
      "Unoccupied seasonal shore homes are especially vulnerable to winter freeze bursts if main shutoffs drip or crawlspace lines lack proper drainage, while year-round residents depend on reliable boilers, corrosion-resistant exterior valves, and fast drain clearing. Ed The Plumber LLC arrives on time with clear, fair pricing and zero hidden arrival fees.",
    ],
    dispatchNote:
      "Direct coastal access via Route 71, Route 35, Ocean Avenue, and Parkway Exit 98 reaches Bradley Beach down through Brielle and Manasquan quickly.",
    permitNote:
      "Southern Monmouth shore boroughs enforce strict NJ UCC plumbing and coastal elevation code rules; Ed handles permits cleanly under License #1364700.",
    priorityServices: [
      { serviceSlug: "emergency-plumbing", reason: "24/7 response for shore-home freeze bursts, summer rental drain backups, and sudden leaks." },
      { serviceSlug: "leak-repair", reason: "Repairs salt-air corroded outdoor showers, hose bibbs, and exposed under-house lines." },
      { serviceSlug: "water-heater-installation-repair", reason: "Keeps hot water flowing reliably for packed summer beach houses and year-round families." },
      { serviceSlug: "drain-cleaning", reason: "Clears sand- and grease-clogged kitchen, outdoor shower, and main drain lines." },
    ],
    imageKey: "farmhouse-sink",
    imageCaption: "Kitchen fixture and finish plumbing for Southern Monmouth Jersey Shore homes.",
    faqs: [
      {
        question: "Do you serve seasonal and year-round homes from Bradley Beach down to Manasquan and Brielle?",
        answer:
          "Yes. Ed The Plumber LLC serves Bradley Beach, Avon-by-the-Sea, Belmar, Spring Lake, Spring Lake Heights, Sea Girt, Manasquan, and Brielle year-round with 24-hour emergency service.",
      },
      {
        question: "Can you repair freeze-damaged crawlspace pipes or outdoor showers before summer season?",
        answer:
          "Yes. We diagnose split lines and leaking shutoffs for free and complete clean, corrosion-resistant repairs built for ocean air.",
      },
      {
        question: "Does the 15% new customer discount apply to Jersey Shore service calls?",
        answer:
          "Yes, all new residential customers in Monmouth County receive 15% OFF plus a free on-site problem diagnosis at (732) 796-8722.",
      },
    ],
    nearbySlugs: ["wall-township-nj", "neptune-nj", "asbury-park-nj"],
  },
  {
    slug: "bayshore-highlands-nj",
    tier: "tier2-cluster",
    name: "Keyport, Matawan, Atlantic Highlands & Highlands",
    displayLabel: "Bayshore & Highlands, NJ",
    metaTitle: "Plumber in Keyport, Matawan, Atlantic Highlands & Highlands, NJ | Ed The Plumber LLC",
    metaDescription:
      "Licensed NJ Master Plumber (#1364700) serving Keyport (07735), Matawan (07747), Atlantic Highlands (07716) & Highlands (07732). Older piping, boilers, drains, water mains & 24/7 emergencies.",
    postalCodes: ["07735", "07747", "07716", "07732"],
    neighborhoods: ["Keyport", "Matawan", "Atlantic Highlands", "Highlands", "Water Witch", "Navesink Highlands"],
    corridors: ["Route 36", "Route 35", "Route 34", "Route 79", "Garden State Parkway (Exit 117)"],
    geo: { latitude: 40.4176, longitude: -74.0846 },
    sameAs: "https://en.wikipedia.org/wiki/Atlantic_Highlands,_New_Jersey",
    coveredCities: [
      { name: "Keyport", postalCodes: ["07735"], sameAs: "https://en.wikipedia.org/wiki/Keyport,_New_Jersey" },
      { name: "Matawan", postalCodes: ["07747"], sameAs: "https://en.wikipedia.org/wiki/Matawan,_New_Jersey" },
      { name: "Atlantic Highlands", postalCodes: ["07716"], sameAs: "https://en.wikipedia.org/wiki/Atlantic_Highlands,_New_Jersey" },
      { name: "Highlands", postalCodes: ["07732"], sameAs: "https://en.wikipedia.org/wiki/Highlands,_New_Jersey" },
    ],
    profileType: "historic",
    heroHeadline: "Licensed Plumber in Keyport, Matawan, Atlantic Highlands & Highlands, NJ",
    heroSubhead:
      "Bayshore and hillside historic home specialists under NJ Master Plumber #1364700, boiler repairs, aging supply/sewer upgrades, drain clearing, and 24-hour emergencies.",
    answerFirst:
      "Ed The Plumber LLC serves northern Monmouth County's Bayshore communities, Keyport (07735), Matawan (07747), Atlantic Highlands (07716), and Highlands (07732), under NJ Master Plumber License #1364700. From historic boilers, galvanized pipe replacements, and salt-air leak fixes to persistent drain clogs and 24-hour emergencies, call (732) 796-8722 for a free on-site diagnosis.",
    housingNarrative: [
      "Keyport, Matawan, Atlantic Highlands, and Highlands showcase some of Monmouth County's richest historic housing stock, including Victorian cottages, hillside homes overlooking Sandy Hook Bay, and elevated waterfront residences rebuilt after coastal storms. Historic downtown homes in Keyport and Matawan often retain older hydronic boilers, legacy galvanized/cast-iron lines, and tree-lined sewer laterals.",
      "Along the Bayshore waterfront in Highlands and Atlantic Highlands, salt air and hillside drainage pressures require reliable water main shutoffs, properly pitched PVC sewer lines, and corrosion-resistant fixtures. Ed brings 16+ years of patient, experienced Master Plumber troubleshooting to every Bayshore call.",
    ],
    dispatchNote:
      "Fast routing along Route 36, Route 35, Route 34, and Parkway Exit 117 connects all four Bayshore boroughs for prompt service.",
    permitNote:
      "Municipal plumbing subcode permits in Keyport, Matawan, Atlantic Highlands, and Highlands are handled cleanly under NJ Master Plumber License #1364700.",
    priorityServices: [
      { serviceSlug: "boiler-repair-maintenance", reason: "Services historic radiator and hydronic heating boilers across Keyport, Matawan & Atlantic Highlands." },
      { serviceSlug: "water-main-repair", reason: "Replaces aging low-pressure supply mains, pressure valves, and corroded shutoffs." },
      { serviceSlug: "underground-sewer-line-repair", reason: "Repairs root-damaged and hillside-shifted underground residential sewer lines." },
      { serviceSlug: "drain-cleaning", reason: "Clears older cast-iron drain lines cleanly without harsh pipe-eating chemicals." },
    ],
    imageKey: "underground-sewer",
    imageCaption: "Underground PVC sewer line and drain installation serving Bayshore Monmouth County.",
    faqs: [
      {
        question: "Do you serve Keyport, Matawan, Atlantic Highlands, and Highlands?",
        answer:
          "Yes. Ed The Plumber LLC serves all four Bayshore boroughs (07735, 07747, 07716, 07732) with free on-site diagnostics, 15% OFF for new customers, and 24-hour emergency service.",
      },
      {
        question: "Can you upgrade old galvanized pipes or cast-iron drains in historic Matawan or Keyport homes?",
        answer:
          "Yes. We diagnose low water pressure and recurring drain issues for free and install durable, code-compliant copper and PVC replacements.",
      },
      {
        question: "Do you handle elevated waterfront home plumbing in Highlands, NJ?",
        answer:
          "Yes, we service exposed crawlspace/utility lines, outdoor spigots, water heaters, and freeze-vulnerable risers built for Bayshore coastal weather.",
      },
    ],
    nearbySlugs: ["middletown-nj", "hazlet-nj", "aberdeen-nj", "two-rivers-peninsula-nj"],
  },
  {
    slug: "western-monmouth-estates-nj",
    tier: "tier2-cluster",
    name: "Colts Neck, Millstone & Englishtown",
    displayLabel: "Colts Neck, Millstone & Englishtown, NJ",
    metaTitle: "Plumber in Colts Neck (07722), Millstone (08535) & Englishtown (07726), NJ | Ed The Plumber LLC",
    metaDescription:
      "Licensed NJ Master Plumber (#1364700) serving Colts Neck (07722), Millstone Township (08535) & Englishtown (07726). High-demand water heaters, boilers, gas lines, remodels & 24/7 emergencies.",
    postalCodes: ["07722", "08535", "07726"],
    neighborhoods: ["Colts Neck", "Millstone Township", "Clarksburg", "Perrineville", "Englishtown"],
    corridors: ["Route 34", "Route 537", "Route 33", "Route 527", "I-195"],
    geo: { latitude: 40.2856, longitude: -74.1704 },
    sameAs: "https://en.wikipedia.org/wiki/Colts_Neck_Township,_New_Jersey",
    coveredCities: [
      { name: "Colts Neck", postalCodes: ["07722"], sameAs: "https://en.wikipedia.org/wiki/Colts_Neck_Township,_New_Jersey" },
      { name: "Millstone Township", postalCodes: ["08535"], sameAs: "https://en.wikipedia.org/wiki/Millstone_Township,_New_Jersey" },
      { name: "Englishtown", postalCodes: ["07726"], sameAs: "https://en.wikipedia.org/wiki/Englishtown,_New_Jersey" },
    ],
    profileType: "suburban",
    heroHeadline: "Licensed Plumber in Colts Neck, Millstone Township & Englishtown, NJ",
    heroSubhead:
      "Serving custom estates, rural western Monmouth homes, and classic Englishtown residences with NJ Master Plumber #1364700, free diagnostics, and 15% OFF for new customers.",
    answerFirst:
      "Ed The Plumber LLC serves Colts Neck (07722), Millstone Township (08535), and Englishtown (07726) in western Monmouth County, NJ under NJ Master Plumber License #1364700. From large-home water heaters, multi-zone boilers, and gas line installations to outside sprinkler plumbing, remodels, and 24-hour emergencies, call (732) 796-8722 for a free on-site diagnosis.",
    housingNarrative: [
      "Colts Neck and Millstone Township (including Clarksburg and Perrineville) are characterized by expansive multi-acre custom estates, equestrian properties, and large single-family homes, while neighboring Englishtown preserves charming older village residences. Large rural-suburban homes routinely operate high-capacity hot water systems, multi-zone hydronic boilers, multiple gas appliances, and extensive outdoor irrigation tie-ins.",
      "Inland western Monmouth winter lows also put outbuildings, garage lines, and exterior irrigation manifolds at elevated freeze risk, while mineral-rich local groundwater wears down water heater elements and valves faster. Ed The Plumber LLC brings clean, reliable Master Plumber workmanship directly to your door with zero upfront diagnostic fees.",
    ],
    dispatchNote:
      "Direct travel via Route 34, Route 537, Route 33, Route 527, and I-195 provides reliable scheduled and 24-hour emergency coverage across Colts Neck, Millstone, and Englishtown.",
    permitNote:
      "NJ UCC plumbing subcode permits in Colts Neck, Millstone Township, and Englishtown are managed properly from rough-in to final inspection under License #1364700.",
    priorityServices: [
      { serviceSlug: "water-heater-installation-repair", reason: "High-capacity hot water solutions built for large multi-bath estates and mineral water conditions." },
      { serviceSlug: "boiler-repair-maintenance", reason: "Multi-zone hydronic boiler repairs and preventive seasonal maintenance packages." },
      { serviceSlug: "gas-line-repair", reason: "Safe gas piping for gourmet kitchens, home additions, pool heaters, and mechanical rooms." },
      { serviceSlug: "new-construction-remodel-plumbing", reason: "Complete plumbing rough-in, fixtures, and permits for custom builds and renovations." },
    ],
    imageKey: "gas-line-repair",
    imageCaption: "Precision residential gas piping and mechanical installation serving Colts Neck & Millstone, NJ.",
    faqs: [
      {
        question: "Do you travel out to Millstone Township (08535), Colts Neck (07722), and Englishtown (07726)?",
        answer:
          "Yes. Ed The Plumber LLC serves all of western Monmouth County, including Colts Neck, Millstone Township, Clarksburg, Perrineville, and Englishtown, with free on-site diagnostics.",
      },
      {
        question: "Can you handle multi-fixture gas additions and kitchen/bath remodels in Colts Neck or Millstone?",
        answer:
          "Yes. Ed sizes gas supply lines properly, completes neat rough-in and finish plumbing, and handles municipal plumbing permits start to finish.",
      },
      {
        question: "Are 24-hour emergency plumbing services available in western Monmouth County?",
        answer:
          "Yes, call (732) 796-8722 directly for urgent winter freeze bursts, active leaks, or backed-up drains.",
      },
    ],
    nearbySlugs: ["freehold-nj", "marlboro-nj", "manalapan-nj", "howell-nj", "holmdel-nj"],
  },
  {
    slug: "west-long-branch-nj",
    tier: "tier2-cluster",
    name: "West Long Branch",
    displayLabel: "West Long Branch, NJ",
    metaTitle: "Plumber in West Long Branch, NJ (07764) | 24/7 Emergency, Drains & Water Heaters | Ed The Plumber LLC",
    metaDescription:
      "Licensed NJ Master Plumber (#1364700) serving West Long Branch, NJ (07764) near Monmouth University. Drain cleaning, water heaters, leak repair, fixtures & 24/7 emergencies. Call (732) 796-8722.",
    postalCodes: ["07764"],
    neighborhoods: ["West Long Branch", "Monmouth University corridor", "Cedar Avenue", "Locust Avenue"],
    corridors: ["Route 36", "Route 71 (Monmouth Road)", "Cedar Avenue", "Broadway"],
    geo: { latitude: 40.2896, longitude: -74.0176 },
    sameAs: "https://en.wikipedia.org/wiki/West_Long_Branch,_New_Jersey",
    coveredCities: [
      { name: "West Long Branch", postalCodes: ["07764"], sameAs: "https://en.wikipedia.org/wiki/West_Long_Branch,_New_Jersey" },
    ],
    profileType: "mixed",
    heroHeadline: "Licensed Plumber in West Long Branch, NJ (07764)",
    heroSubhead:
      "Serving residential neighborhoods throughout West Long Branch with NJ Master Plumber License #1364700, free on-site diagnostics, and 15% OFF for new customers.",
    answerFirst:
      "Ed The Plumber LLC serves homeowners across West Long Branch, NJ (07764) under NJ Master Plumber License #1364700. Located minutes from Route 36, Route 71, and Cedar Avenue, we handle drain cleaning, water heater installations, leak repairs, kitchen and bathroom fixtures, boilers, and 24-hour emergencies with a free on-site diagnosis at (732) 796-8722.",
    housingNarrative: [
      "West Long Branch combines quiet, tree-lined suburban residential streets near Monmouth University with proximity to the coastal air of Long Branch and Oceanport. Many established colonials and ranches along Locust Avenue and Monmouth Road feature original mid-century supply valves, tree-root-prone sewer lines, and busy family kitchens and bathrooms.",
      "Whether clearing a backed-up main drain, upgrading a kitchen sink and dishwasher, repairing a leaking copper pipe, or replacing an aging water heater before it floods a basement, Ed The Plumber LLC arrives promptly, explains everything clearly, and completes neat, lasting work.",
    ],
    dispatchNote:
      "Minutes from Route 36, Route 71 (Monmouth Road), and Cedar Avenue for rapid same-day and 24-hour emergency service across 07764.",
    permitNote:
      "Borough of West Long Branch Construction Office plumbing permits for water heaters, gas lines, and renovations are coordinated cleanly under License #1364700.",
    priorityServices: [
      { serviceSlug: "drain-cleaning", reason: "Clears slow drains and root-affected main sewer lines on tree-lined West Long Branch streets." },
      { serviceSlug: "water-heater-installation-repair", reason: "Fast diagnostics and code-compliant residential water heater installations." },
      { serviceSlug: "fixture-installation-repair", reason: "Clean kitchen sink, faucet, toilet, and bathroom vanity upgrades." },
      { serviceSlug: "leak-repair", reason: "Prompt copper pipe, shutoff valve, and ceiling/under-sink leak fixes." },
    ],
    imageKey: "kitchen-remodel",
    imageCaption: "Kitchen plumbing and fixture installation serving West Long Branch, NJ homes.",
    faqs: [
      {
        question: "Do you offer free plumbing diagnostics in West Long Branch (07764)?",
        answer:
          "Yes. Ed The Plumber LLC diagnoses residential plumbing issues in West Long Branch for free before you commit to a repair, plus 15% OFF for new customers.",
      },
      {
        question: "Can you clear stubborn drains or replace a water heater in West Long Branch quickly?",
        answer:
          "Yes, call (732) 796-8722 for same-day scheduling or 24-hour emergency dispatch across 07764.",
      },
      {
        question: "Are you a licensed New Jersey Master Plumber?",
        answer:
          "Yes. Ed The Plumber LLC operates under NJ Master Plumber License #1364700, fully licensed and insured with over 16 years of experience.",
      },
    ],
    nearbySlugs: ["long-branch-nj", "ocean-township-nj", "eatontown-nj", "two-rivers-peninsula-nj"],
  },
];
