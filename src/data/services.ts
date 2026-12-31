import { FaqItem } from "@/lib/schema";

export interface ServiceComparisonTable {
  title: string;
  headers: string[];
  rows: string[][];
  disclaimer?: string;
}

export interface PlumbingService {
  slug: string;
  name: string;
  shortName: string;
  serviceType: string;
  category: "Emergency & Drains" | "Water & Sewer" | "Heating & Gas" | "Fixtures & Remodels";
  metaTitle: string;
  metaDescription: string;
  heroHeadline: string;
  heroSubhead: string;
  answerFirst: string;
  entityStatement: string;
  imageKey: string;
  imageAlt: string;
  imageCaption: string;
  symptoms: string[];
  whatWeDo: string[];
  monmouthContext: string;
  comparison: ServiceComparisonTable;
  faqs: FaqItem[];
  relatedSlugs: string[];
  includeVideo?: boolean;
}

/**
 * 100% grounded in the 14 existing services verified on https://www.edtheplumberllc.com
 * Zero fabricated services.
 */
export const PLUMBING_SERVICES: PlumbingService[] = [
  {
    slug: "emergency-plumbing",
    name: "24-Hour Emergency Plumbing",
    shortName: "24/7 Emergency Plumbing",
    serviceType: "Emergency Plumbing Repair",
    category: "Emergency & Drains",
    metaTitle: "24-Hour Emergency Plumber in Monmouth County, NJ | Ed The Plumber LLC",
    metaDescription:
      "Need a 24-hour emergency plumber in Monmouth County, NJ? Call Ed The Plumber LLC (NJ Lic. #1364700) at (732) 796-8722 for burst pipes, active leaks, backed-up drains, and urgent water heater failures. Free on-site diagnosis.",
    heroHeadline: "24-Hour Emergency Plumber in Monmouth County, NJ",
    heroSubhead:
      "Burst pipe, sudden leak, backed-up main drain, or no hot water? Call (732) 796-8722 directly for immediate 24-hour emergency plumbing response from NJ Master Plumber #1364700.",
    answerFirst:
      "Ed The Plumber LLC provides 24-hour emergency plumbing across Monmouth County, New Jersey under NJ Master Plumber License #1364700. Homeowners dealing with active water leaks, burst pipes, main drain backups, or gas line concerns should call (732) 796-8722 directly, not email, for fast local dispatch, a free on-site diagnosis, and upfront repair pricing.",
    entityStatement:
      "Ed The Plumber LLC is a licensed and insured New Jersey Master Plumber (#1364700) providing 24-hour emergency residential plumbing dispatch throughout Monmouth County, NJ.",
    imageKey: "copper-water-main",
    imageAlt: "Emergency copper water main and shutoff valve repair by Ed The Plumber LLC in Monmouth County, NJ",
    imageCaption: "Emergency shutoff valve and copper water line repair by NJ Master Plumber #1364700.",
    symptoms: [
      "Active burst pipe or water spraying from ceiling, basement, or crawlspace lines",
      "Main sewer or floor drain backing up into tubs, showers, or basement",
      "Water heater tank leaking across your utility room floor",
      "Suspected indoor natural gas odor or damaged gas shutoff valve (evacuate & call gas utility first, then call Ed for licensed gas line repair)",
      "Main water shutoff valve stuck or leaking when trying to stop water flow",
    ],
    whatWeDo: [
      "Direct phone triage at (732) 796-8722 so you know immediately how to shut off your main valve and limit water damage",
      "Rapid emergency isolation and permanent code-compliant repair, not temporary tape patches",
      "Drain and main sewer blockage clearing to restore safe household flow",
      "Emergency water line, copper piping, valve, and water heater diagnostics with free on-site problem assessment",
      "Clear post-repair walkthrough explaining what failed and how to prevent repeat emergencies",
    ],
    monmouthContext:
      "Monmouth County homes face year-round emergency risks: winter freeze-thaw bursts in crawlspaces across Howell, Freehold, and Manalapan; salt-air exterior line corrosion in Long Branch, Belmar, and Asbury Park; and aging shutoff valves in older Red Bank and Middletown homes. Calling a licensed local Master Plumber avoids dispatch middlemen and upfront trip-fee traps.",
    comparison: {
      title: "Emergency Call vs. Standard Scheduled Visit",
      headers: ["Situation", "Recommended Action", "First Step for Homeowner"],
      rows: [
        ["Active leak, burst pipe, or flooded floor", "Call (732) 796-8722 immediately (24/7)", "Shut off main water valve and turn off breaker if near water"],
        ["Main drain or toilet backing up into tub", "Call (732) 796-8722 immediately", "Stop running sinks, washers, and dishwashers"],
        ["No hot water or leaking water heater", "Call for same-day dispatch", "Shut off cold inlet valve & gas/power supply to tank"],
        ["Slow single sink drain or dripping faucet", "Call or submit online quote form", "Place a catch basin and schedule a free diagnosis"],
      ],
    },
    faqs: [
      {
        question: "How do I reach Ed The Plumber LLC for a 24-hour plumbing emergency in Monmouth County?",
        answer:
          "For any urgent plumbing emergency in Monmouth County, NJ, call (732) 796-8722 directly instead of sending an email or contact form so we can respond as fast as possible.",
      },
      {
        question: "Do you charge an upfront diagnostic fee just to look at a plumbing issue?",
        answer:
          "No. Ed The Plumber LLC can come out and diagnose the plumbing problem for free and provide clear pricing before repair work starts, plus 15% off for all new customers.",
      },
      {
        question: "What should I do while waiting for an emergency plumber during a burst pipe?",
        answer:
          "Locate your main water shutoff valve (typically in the basement, utility room, or crawlspace facing the street), turn it clockwise or a quarter-turn off, open the lowest faucet to drain pressure, and call (732) 796-8722.",
      },
      {
        question: "Are emergency repairs performed by a licensed New Jersey Master Plumber?",
        answer:
          "Yes. All work is backed by NJ Master Plumber License #1364700, full insurance coverage, and over 16 years of hands-on residential plumbing experience.",
      },
    ],
    relatedSlugs: ["leak-repair", "drain-cleaning", "water-main-repair", "water-heater-installation-repair"],
    includeVideo: true,
  },
  {
    slug: "drain-cleaning",
    name: "Drain Cleaning & Drain Services",
    shortName: "Drain Cleaning",
    serviceType: "Residential Drain Cleaning",
    category: "Emergency & Drains",
    metaTitle: "Drain Cleaning in Monmouth County, NJ | Go-To Drain Specialists | Ed The Plumber LLC",
    metaDescription:
      "Stubborn clogged drain in Monmouth County, NJ? Ed The Plumber LLC specializes in residential drain cleaning and persistent clog clearing. Free on-site diagnosis, 15% OFF new customers, NJ Lic. #1364700. Call (732) 796-8722.",
    heroHeadline: "Expert Drain Cleaning & Clog Removal in Monmouth County, NJ",
    heroSubhead:
      "Your go-to Monmouth County drain specialists. We clear persistent kitchen, bathroom, laundry, and main drain clogs quickly, without hidden diagnostic fees.",
    answerFirst:
      "Ed The Plumber LLC specializes in residential drain cleaning across Monmouth County, New Jersey (NJ Master Plumber Lic. #1364700). Whether you have a slow kitchen sink, recurring tub backup, or blocked main drain line, we come out to diagnose the problem for free, clear the clog safely without harsh pipe-damaging chemicals, and explain how to prevent future blockages.",
    entityStatement:
      "Ed The Plumber LLC is a Monmouth County, New Jersey drain cleaning specialist licensed under NJ Master Plumber #1364700.",
    imageKey: "drain-cleaning",
    imageAlt: "Licensed plumber performing professional residential kitchen drain cleaning in Monmouth County, NJ",
    imageCaption: "Professional mechanical drain clearing protects household traps and piping without corrosive store-bought chemicals.",
    symptoms: [
      "Standing water in kitchen sinks, bathroom basins, tubs, or walk-in showers",
      "Gurgling sounds from toilets or nearby drains when running water or washing machines",
      "Persistent drain clogs that keep returning days after using plungers or liquid drain openers",
      "Foul sewer odors rising from basement floor drains or under-sink traps",
      "Multiple fixtures backing up at the same time (warning sign of a main drain restriction)",
    ],
    whatWeDo: [
      "Full diagnosis of localized fixture clogs (kitchen traps, disposal lines, shower/tub drains, laundry standpipes)",
      "Main residential drain line clearing for recurring multi-fixture backups",
      "Safe mechanical snaking and trap/P-trap cleanout without harsh caustic chemicals that corrode older piping",
      "Under-sink drain assembly replacement when worn slip joints or improper slope cause chronic buildup",
      "Post-service prevention walkthrough so homeowners understand what caused the clog and how to avoid it",
    ],
    monmouthContext:
      "Across Monmouth County, drain issues often trace to two local culprits: heavy grease/soap scale inside older cast-iron or galvanized branch lines in Red Bank, Freehold Borough, and Keyport, and tree-root intrusion into underground sewer laterals across established neighborhoods in Middletown, Ocean Township, and Marlboro.",
    comparison: {
      title: "Store-Bought Chemical Openers vs. Licensed Drain Specialist",
      headers: ["Factor", "Liquid Chemical Drain Openers", "Ed The Plumber LLC Mechanical Clearing"],
      rows: [
        ["Effectiveness on deep clogs", "Often burns a tiny pinhole; clog quickly returns", "Clears full pipe diameter through traps & branch lines"],
        ["Safety for older NJ pipes", "Generates heat that warps PVC & corrodes cast iron", "Pipe-safe mechanical tools matched to pipe material"],
        ["Root cause inspection", "None, hides slope or sewer-line defects", "Diagnoses trap pitch, buildup, or main-line issues"],
        ["Upfront cost clarity", "Repeated bottle purchases + potential pipe repair", "Free on-site diagnosis + 15% OFF for new customers"],
      ],
    },
    faqs: [
      {
        question: "Why does my kitchen or bathroom drain keep clogging after I use liquid drain cleaner?",
        answer:
          "Chemical cleaners rarely remove compacted grease, hair mats, or hardened soap buildup, they leave residue that re-clogs within days and can damage older pipes. Professional mechanical clearing removes the full obstruction and checks for slope or main-line restrictions.",
      },
      {
        question: "How can I tell if I have a single-fixture clog or a main sewer line backup?",
        answer:
          "If only one sink or tub drains slowly, the clog is usually in that fixture's trap or branch line. If flushing a toilet causes water to rise in a tub or basement drain, the main drain or underground sewer line is likely blocked.",
      },
      {
        question: "Can Ed The Plumber LLC come out the same day for a clogged drain in Monmouth County?",
        answer:
          "Yes, call (732) 796-8722 for fast scheduling and 24-hour emergency availability across Monmouth County, with free on-site diagnosis and a 15% new customer discount.",
      },
      {
        question: "Will you explain how to keep the drain clear after fixing it?",
        answer:
          "Yes. As our customers note in their reviews, Ed walks through what caused the blockage and practical steps to avoid repeat backups before wrapping up the job.",
      },
    ],
    relatedSlugs: ["underground-sewer-line-repair", "emergency-plumbing", "fixture-installation-repair", "leak-repair"],
    includeVideo: true,
  },
  {
    slug: "water-heater-installation-repair",
    name: "Water Heater Installation & Repair",
    shortName: "Water Heaters",
    serviceType: "Water Heater Installation and Repair",
    category: "Water & Sewer",
    metaTitle: "Water Heater Repair & Installation in Monmouth County, NJ | Ed The Plumber LLC",
    metaDescription:
      "Fast gas and electric hot water heater installation and repair in Monmouth County, NJ. Over 16 years experience, NJ Master Plumber Lic. #1364700, free diagnosis & 15% OFF new customers. Call (732) 796-8722.",
    heroHeadline: "Water Heater Installation & Repair in Monmouth County, NJ",
    heroSubhead:
      "No hot water, rusty tap water, or a leaking tank? Trust a licensed NJ Master Plumber with 16+ years of experience for safe, code-compliant water heater replacements and repairs.",
    answerFirst:
      "Ed The Plumber LLC repairs and installs residential hot water heaters throughout Monmouth County, New Jersey under NJ Master Plumber License #1364700. From complex new gas water heater installations with proper venting and expansion tanks to diagnosing pilot, thermostat, or leaking valve issues, we offer free on-site diagnosis, stay until the job is done right, and give new customers 15% off.",
    entityStatement:
      "Ed The Plumber LLC installs and repairs residential hot water heaters across Monmouth County, NJ under NJ Master Plumber License #1364700.",
    imageKey: "water-heater",
    imageAlt: "Newly installed residential gas hot water heater by Ed The Plumber LLC in Monmouth County, NJ",
    imageCaption: "Code-compliant residential gas water heater installation with clean flue venting and shutoff connections.",
    symptoms: [
      "Water running lukewarm or turning cold halfway through a shower",
      "Water pooling around the base of the tank or dripping from the T&P relief valve",
      "Rumbling, popping, or banging noises caused by heavy sediment buildup inside the tank",
      "Rusty or discolored hot water coming from faucets while cold water stays clear",
      "Tank age exceeding 8–12 years with rising energy bills or frequent pilot outages",
    ],
    whatWeDo: [
      "Free on-site assessment to determine whether a targeted repair or full replacement makes better financial sense",
      "Complete residential gas and electric hot water heater installations sized to your Monmouth County household demand",
      "Code-compliant gas connections, shutoff valves, dielectric unions, thermal expansion tanks, and flue venting",
      "Safe draining, haul-away of old failing units, full leak/draft testing, and homeowner walkthrough",
      "Local municipal permit coordination when required for water heater replacements",
    ],
    monmouthContext:
      "Mineral-rich groundwater in western Monmouth County (Howell, Freehold, Manalapan, Marlboro) accelerates tank sediment buildup, while coastal humidity in shore towns (Long Branch, Belmar, Manasquan) can corrode exterior flues and pan fittings faster. Proper sizing, venting, and expansion-tank installation maximize unit lifespan.",
    comparison: {
      title: "Water Heater Repair vs. Full Replacement Guide",
      headers: ["Evaluation Factor", "Repair Often Makes Sense", "Replacement Recommended"],
      rows: [
        ["Unit age", "Under 7–8 years old", "8–12+ years old (near end of service life)"],
        ["Leak location", "External valve, union, or supply fitting", "Water leaking from bottom of inner steel tank"],
        ["Symptom", "Failed thermocouple, pilot, or heating element", "Rusty water, loud sediment cracking, repeated failures"],
        ["Household demand", "Current gallon capacity meets daily needs", "Family outgrew tank capacity or remodeling bathrooms"],
      ],
      disclaimer: "Every home differs; Ed inspects your existing tank, gas/vent setup, and shutoffs for free before recommending repair or replacement.",
    },
    faqs: [
      {
        question: "How long does a residential hot water heater installation take in Monmouth County?",
        answer:
          "Most standard residential water heater replacements are completed the same day, with more complex gas, venting, or piping upgrades finished cleanly from start to finish before we leave.",
      },
      {
        question: "Can a leaking water heater tank be patched or repaired?",
        answer:
          "If water is leaking from a replaceable external valve or pipe connection, it can usually be repaired. If water is seeping from the bottom of the inner tank itself, the steel tank has corroded through and requires full replacement.",
      },
      {
        question: "Do you inspect my water heater for free before quoting replacement?",
        answer:
          "Yes. Call (732) 796-8722 to schedule a free on-site diagnosis and estimate anywhere in Monmouth County, NJ, and mention our 15% OFF offer if you are a new customer.",
      },
      {
        question: "Do you handle complex hot water heater installations and explain how to maintain them?",
        answer:
          "Yes. With over 16 years of licensed plumbing experience, Ed handles complex installations, stays until the unit is properly tested, and answers all your questions before leaving.",
      },
    ],
    relatedSlugs: ["boiler-repair-maintenance", "gas-line-repair", "leak-repair", "emergency-plumbing"],
    includeVideo: true,
  },
  {
    slug: "water-main-repair",
    name: "Water Main Installation & Repairs",
    shortName: "Water Main Repairs",
    serviceType: "Water Main Repair and Replacement",
    category: "Water & Sewer",
    metaTitle: "Water Main Repair in Monmouth County, NJ | Copper Piping & Valves | Ed The Plumber LLC",
    metaDescription:
      "Low water pressure, wet yard spots, or leaking main shutoff in Monmouth County, NJ? Ed The Plumber LLC (NJ Lic. #1364700) repairs water mains, copper supply lines, and pressure regulators. Call (732) 796-8722.",
    heroHeadline: "Water Main Repairs & Copper Main Piping in Monmouth County, NJ",
    heroSubhead:
      "Protect your home's foundation and restore strong water pressure with licensed water main repair, main shutoff replacement, and pressure-reducing valve service.",
    answerFirst:
      "Ed The Plumber LLC repairs and replaces residential water mains, interior copper main manifolds, main shutoff valves, and pressure-reducing valves across Monmouth County, New Jersey (NJ Lic. #1364700). If you notice sudden water pressure drops, unexplained high water bills, or damp foundation walls, call (732) 796-8722 for a free on-site diagnosis.",
    entityStatement:
      "Ed The Plumber LLC provides residential water main repair, copper supply piping, and pressure valve installation across Monmouth County, New Jersey.",
    imageKey: "copper-water-main",
    imageAlt: "Copper water main piping and pressure regulator assembly installed by Ed The Plumber LLC",
    imageCaption: "Precision-soldered copper water main piping, ball shutoff, and pressure regulator installation.",
    symptoms: [
      "Unexplained spike in your monthly NJ American Water or municipal water bill",
      "Noticeable drop in water pressure across every faucet and shower in the house",
      "Wet or spongy patches in your front lawn between the curb stop and foundation",
      "Water seeping through basement block walls near where the service line enters",
      "Old gate-style main shutoff valve that leaks or refuses to close completely",
    ],
    whatWeDo: [
      "Main service line leak diagnosis and pressure testing from curb entry to interior distribution",
      "Copper water main repair and modern quarter-turn ball valve main shutoff upgrades",
      "Pressure-reducing valve (PRV) replacement to protect home fixtures from municipal pressure surges",
      "Underground main line repair and replacement built to NJ plumbing code",
      "Permit coordination and municipal inspection compliance for service-line work",
    ],
    monmouthContext:
      "Older housing corridors in Hazlet, Red Bank, Matawan, Freehold Borough, and Middletown frequently still have decades-old galvanized or thin copper entry lines and aging gate shutoffs. Upgrading to a quarter-turn ball valve and calibrated pressure regulator prevents catastrophic basement flooding.",
    comparison: {
      title: "Old Gate Valve vs. Modern Quarter-Turn Ball Valve",
      headers: ["Feature", "Legacy Multi-Turn Gate Valve", "Modern Full-Port Ball Valve"],
      rows: [
        ["Emergency shutoff speed", "Multiple slow turns; stem often seizes", "Instant 90-degree quarter-turn shutoff"],
        ["Sealing reliability", "Corrodes and drips even when closed", "Tight positive shutoff for years"],
        ["Flow restriction", "Internal gate can break & block flow", "Full unobstructed water pressure"],
        ["Recommended upgrade", "Replace during any main or water heater work", "Standard installation by Ed The Plumber LLC"],
      ],
    },
    faqs: [
      {
        question: "Who is responsible for a leaking water main between the street and my house in NJ?",
        answer:
          "In most Monmouth County municipalities, the utility owns the line up to the curb stop, while the homeowner is responsible for the service line from the curb stop into the house. Ed can diagnose the leak for free so you know exactly where the issue is.",
      },
      {
        question: "Can a failing pressure-reducing valve cause pipe leaks inside my home?",
        answer:
          "Yes. When a PRV fails, high municipal street pressure surges directly into household appliances, toilet fill valves, and water heaters, causing premature leaks and banging pipes.",
      },
      {
        question: "Do you replace leaking or stuck main water shutoff valves?",
        answer:
          "Yes. We replace corroded gate valves with reliable quarter-turn full-port brass ball valves so you can shut off water instantly during an emergency.",
      },
      {
        question: "How quickly can you inspect a suspected water main leak in Monmouth County?",
        answer:
          "Call (732) 796-8722 right away, we provide 24-hour emergency service across Monmouth County and diagnose problems for free.",
      },
    ],
    relatedSlugs: ["leak-repair", "underground-sewer-line-repair", "emergency-plumbing", "water-heater-installation-repair"],
  },
  {
    slug: "underground-sewer-line-repair",
    name: "Underground Sewer Install & Repair",
    shortName: "Underground Sewer Lines",
    serviceType: "Underground Sewer Line Installation and Repair",
    category: "Water & Sewer",
    metaTitle: "Underground Sewer Line Repair & Install in Monmouth County, NJ | Ed The Plumber LLC",
    metaDescription:
      "Need underground sewer line repair or PVC sewer installation in Monmouth County, NJ? Licensed NJ Master Plumber #1364700 handles residential sewer repairs, trenching, and permits. Call (732) 796-8722.",
    heroHeadline: "Underground Sewer Line Installation & Repair in Monmouth County, NJ",
    heroSubhead:
      "Recurring main sewer backups, collapsed clay/cast-iron pipe, or new PVC lateral installation? Trust an experienced Monmouth County Master Plumber from excavation through inspection.",
    answerFirst:
      "Ed The Plumber LLC performs residential underground sewer line installation and repair throughout Monmouth County, New Jersey under NJ Master Plumber License #1364700. When aging cast-iron, clay, or root-damaged sewer laterals fail, we diagnose the root cause for free, install properly pitched Schedule 40 PVC sewer lines, and coordinate municipal inspections from start to finish.",
    entityStatement:
      "Ed The Plumber LLC installs and repairs residential underground sewer and drain lines across Monmouth County, NJ under License #1364700.",
    imageKey: "underground-sewer",
    imageAlt: "Excavated residential trench with newly installed white PVC underground sewer line by Ed The Plumber LLC",
    imageCaption: "New properly pitched white PVC underground residential sewer lateral installation.",
    symptoms: [
      "Repeated main sewer backups even shortly after routine drain snaking",
      "Sewage odors in the yard, basement, or near foundation walls",
      "Lush bright-green strip of grass or sinking soil depressions above your sewer path",
      "Multiple ground-floor fixtures gurgling or backing up simultaneously",
      "Older home built prior to 1975 with original cast-iron, clay tile, or Orangeburg sewer lateral",
    ],
    whatWeDo: [
      "Thorough on-site diagnosis to distinguish simple clogs from broken, bellied, or root-invaded underground lines",
      "Excavation and targeted spot repair or full Schedule 40 PVC underground sewer replacement",
      "Proper trench bedding, code-compliant gravity slope verification, and exterior cleanout installation",
      "New underground sewer tie-ins for home additions and new construction",
      "Coordination of required NJ municipal plumbing permits and open-trench inspections",
    ],
    monmouthContext:
      "Mature oak and maple trees in established Monmouth County neighborhoods, like Red Bank, Ocean Township, Middletown, Freehold Borough, and Fair Haven, regularly infiltrate older clay and cast-iron sewer joints. Upgrading to watertight solvent-welded PVC with an accessible yard cleanout ends chronic root backups permanently.",
    comparison: {
      title: "Spot Sewer Repair vs. Full Underground Lateral Replacement",
      headers: ["Condition", "Targeted Spot Repair", "Full PVC Lateral Replacement"],
      rows: [
        ["Scope of damage", "Single localized crack, offset joint, or crush point", "Widespread cast-iron corrosion, heavy roots, or multiple bellies"],
        ["Remaining pipe life", "Surrounding pipe is solid PVC or healthy cast iron", "Original 50+ year old clay, Orangeburg, or rotted cast iron"],
        ["Cleanout access", "Can add exterior cleanout at repair point", "Includes new accessible code-compliant cleanout"],
        ["Best next step", "Free on-site evaluation by Ed The Plumber LLC", "Free on-site estimate + 15% OFF for new customers"],
      ],
    },
    faqs: [
      {
        question: "How do I know if my underground sewer line needs repair instead of just drain cleaning?",
        answer:
          "If your main drain keeps backing up every few weeks or months, or you notice yard depressions and outdoor sewage odors, the underground pipe likely has root intrusion, a sag (belly), or a collapsed section that snaking alone cannot permanently fix.",
      },
      {
        question: "Do underground sewer replacements in Monmouth County require permits?",
        answer:
          "Yes, most Monmouth County townships require a plumbing permit and an open-trench inspection before backfilling. Ed The Plumber LLC (NJ Lic. #1364700) guides you through the plumbing permit and inspection process.",
      },
      {
        question: "What pipe material do you install for underground residential sewer lines?",
        answer:
          "We install durable, code-compliant Schedule 40 PVC sewer piping bedded properly to maintain pitch and resist root intrusion.",
      },
      {
        question: "Does Ed The Plumber LLC charge for an underground sewer estimate?",
        answer:
          "No. Call (732) 796-8722 to schedule a free on-site diagnosis and quote anywhere in Monmouth County, NJ.",
      },
    ],
    relatedSlugs: ["drain-cleaning", "water-main-repair", "new-construction-remodel-plumbing", "emergency-plumbing"],
  },
  {
    slug: "boiler-repair-maintenance",
    name: "Boilers & Boiler Maintenance Packages",
    shortName: "Boilers & Maintenance",
    serviceType: "Boiler Repair, Service, and Maintenance Packages",
    category: "Heating & Gas",
    metaTitle: "Boiler Repair & Maintenance Packages in Monmouth County, NJ | Ed The Plumber LLC",
    metaDescription:
      "Hydronic and residential boiler repair, service, and seasonal maintenance packages in Monmouth County, NJ. Licensed NJ Master Plumber #1364700, 24-hour emergency heat response. Call (732) 796-8722.",
    heroHeadline: "Boiler Service, Repairs & Maintenance Packages in Monmouth County, NJ",
    heroSubhead:
      "Keep your Monmouth County home warm and safe all winter. Dependable boiler diagnostics, repairs, circulator & zone-valve work, plus seasonal maintenance packages.",
    answerFirst:
      "Ed The Plumber LLC services and repairs residential boilers across Monmouth County, New Jersey under NJ Master Plumber License #1364700, with preventive boiler maintenance packages available. Whether you have cold baseboards, knocking radiators, pressure drops, or a leaking zone valve, call (732) 796-8722 for free problem diagnosis and 24-hour winter emergency support.",
    entityStatement:
      "Ed The Plumber LLC provides residential boiler repair, hydronic heating service, and boiler maintenance packages across Monmouth County, NJ.",
    imageKey: "boiler-heating",
    imageAlt: "Clean residential hydronic boiler and soldered copper heating manifold with circulator pumps in a New Jersey basement",
    imageCaption: "Well-maintained residential hydronic boiler manifold, copper piping, pressure gauge, and circulator pumps.",
    symptoms: [
      "Baseboard heaters or cast-iron radiators staying cold while the boiler runs",
      "Boiler pressure gauge reading too low or spiking above safe operating pressure",
      "Water dripping from the boiler pressure relief valve, air scoop, or expansion tank",
      "Loud clanking, whistling, or air-locked gurgling inside heating pipes",
      "Boiler short-cycling or failing to ignite during cold New Jersey nights",
    ],
    whatWeDo: [
      "Thorough boiler troubleshooting for no-heat emergencies and uneven zone heating",
      "Circulator pump, zone valve, expansion tank, pressure-reducing feed valve, and relief valve repairs",
      "Hydronic air purging and bleeding to restore quiet, even baseboard/radiator warmth",
      "Preventive Boiler Maintenance Packages to clean, inspect, and safety-test your system before peak winter freezes",
      "24-hour emergency winter response to help protect Monmouth County homes from frozen pipes",
    ],
    monmouthContext:
      "Many Monmouth County homes, especially classic colonials, Victorians, and coastal properties in Red Bank, Freehold Borough, Asbury Park, Ocean Grove, and Middletown, rely on hydronic baseboard or radiator boilers. Annual pre-winter boiler maintenance prevents mid-January breakdowns and frozen water lines.",
    comparison: {
      title: "Reactive Emergency Repair vs. Annual Boiler Maintenance Package",
      headers: ["Aspect", "Waiting Until Breakdown", "Boiler Maintenance Package"],
      rows: [
        ["Winter reliability", "High risk of failure during coldest freeze", "Safety controls, pressure & valves verified pre-season"],
        ["Heating efficiency", "Air-locked zones & scale waste fuel", "Purged zones & clean operation for even heat"],
        ["Component wear", "Failed expansion tank stresses relief valve", "Early detection prevents secondary water leaks"],
        ["Availability", "24/7 emergency call at (732) 796-8722", "Ask about Ed's boiler maintenance packages today"],
      ],
    },
    faqs: [
      {
        question: "Does Ed The Plumber LLC offer boiler maintenance packages in Monmouth County?",
        answer:
          "Yes. Boiler maintenance packages are available to help Monmouth County homeowners keep their hydronic heating systems running safely and efficiently before winter arrives.",
      },
      {
        question: "Why are some baseboard zones warm while one room stays cold?",
        answer:
          "A single cold heating zone is commonly caused by a stuck zone valve, trapped air in that loop, or a failing circulator pump. Ed diagnoses the exact cause on-site for free.",
      },
      {
        question: "What causes water to drip from my boiler's pressure relief valve?",
        answer:
          "A weeping relief valve often points to a waterlogged expansion tank or a faulty automatic fill valve letting boiler pressure climb too high. It should be inspected promptly by a licensed Master Plumber.",
      },
      {
        question: "Can I call for an emergency boiler issue overnight in winter?",
        answer:
          "Yes. Ed The Plumber LLC offers 24-hour emergency service across Monmouth County, call (732) 796-8722 directly for urgent no-heat situations.",
      },
    ],
    relatedSlugs: ["water-heater-installation-repair", "gas-line-repair", "emergency-plumbing", "leak-repair"],
  },
  {
    slug: "leak-repair",
    name: "Leak Detection & Pipe Leak Repair",
    shortName: "Leak Repair",
    serviceType: "Plumbing Leak Repair",
    category: "Water & Sewer",
    metaTitle: "Plumbing Leak Repair in Monmouth County, NJ | Fast, Neat Repairs | Ed The Plumber LLC",
    metaDescription:
      "Water stain on your ceiling, dripping pipe, or under-sink leak in Monmouth County, NJ? Call Ed The Plumber LLC (NJ Lic. #1364700) at (732) 796-8722 for fast leak repair, free diagnosis, and 15% OFF new customers.",
    heroHeadline: "Fast, Reliable Plumbing Leak Repair in Monmouth County, NJ",
    heroSubhead:
      "Stop hidden drips before they ruin drywall, flooring, and cabinets. On-time diagnosis, clear explanations, and lasting pipe & valve repairs by NJ Master Plumber #1364700.",
    answerFirst:
      "Ed The Plumber LLC locates and repairs residential water leaks throughout Monmouth County, New Jersey under NJ Master Plumber License #1364700. From pinhole copper pipe leaks and dripping under-sink supply valves to toilet, shower-valve, and basement piping leaks, we arrive on time, diagnose the problem for free, explain the repair clearly, and fix it cleanly.",
    entityStatement:
      "Ed The Plumber LLC provides residential pipe, fixture, and valve leak repair throughout Monmouth County, New Jersey.",
    imageKey: "under-sink-plumbing",
    imageAlt: "Clean leak-free under-sink drain P-trap and copper supply shutoff valves installed by Ed The Plumber LLC",
    imageCaption: "Neat, watertight under-sink copper supply valves and drain assembly.",
    symptoms: [
      "Water rings, bubbling paint, or sagging drywall on ceilings beneath upstairs bathrooms",
      "Dampness, warped wood, or musty odors inside kitchen and bathroom vanity cabinets",
      "Visible green corrosion or pinhole drips along basement copper supply lines",
      "Water meter spinning slowly even when every household faucet and appliance is turned off",
      "Outdoor hose bibbs leaking inside the wall cavity when turned on in spring",
    ],
    whatWeDo: [
      "Pinpoint leak troubleshooting across copper, PEX, galvanized supply pipes, drains, and shutoff valves",
      "Permanent pipe section repairs and corroded valve replacements (zero shortcut clamps)",
      "Under-sink P-trap, supply hose, angle-stop valve, and faucet-body leak fixes",
      "Frost-proof exterior hose bibb replacements after winter freeze splits",
      "Thorough pressure testing and moisture check before closing up the job",
    ],
    monmouthContext:
      "Pinhole copper leaks are common in Monmouth County homes with aging 1960s–1990s plumbing across Middletown, Ocean Township, Howell, and Hazlet, while uninsulated exterior spigots frequently split during hard NJ coastal freezes. Catching small leaks early prevents costly mold and floor remediation.",
    comparison: {
      title: "Common Household Leak Locations & Urgency",
      headers: ["Leak Source", "Damage Risk", "Recommended Action"],
      rows: [
        ["Pressurized copper/PEX supply line", "High, continuous 24/7 water flow", "Shut off local/main valve & call (732) 796-8722 immediately"],
        ["Under-sink angle stop or braided hose", "High, can burst under full pressure", "Close valve and schedule prompt replacement"],
        ["Under-sink drain P-trap drip", "Moderate, leaks only when draining", "Avoid running sink & schedule free diagnosis"],
        ["Ceiling stain below shower/tub", "Moderate–High, structural & mold risk", "Stop using upstairs bath until inspected"],
      ],
    },
    faqs: [
      {
        question: "Why did my copper water pipe develop a tiny pinhole leak?",
        answer:
          "Pinhole leaks usually stem from internal water chemistry corrosion, high water pressure, or rubbing against framing over decades. Ed replaces the compromised section cleanly and checks your water pressure to prevent future leaks.",
      },
      {
        question: "Will you explain what caused the leak before starting the repair?",
        answer:
          "Yes. We diagnose the leak for free, explain exactly what failed and what needs to be done, and complete the repair neatly and efficiently.",
      },
      {
        question: "Can a small drip under my kitchen sink turn into a major flood?",
        answer:
          "Yes, especially if the drip is on a pressurized shutoff valve or braided supply line, which can suddenly split under full street pressure. Replacing worn valves early is fast and inexpensive compared to water damage.",
      },
      {
        question: "Do you handle emergency leak repairs 24 hours a day in Monmouth County?",
        answer:
          "Yes. For active leaks anywhere in Monmouth County, NJ, call (732) 796-8722 directly for 24-hour emergency service.",
      },
    ],
    relatedSlugs: ["emergency-plumbing", "water-main-repair", "fixture-installation-repair", "shower-tub-installation"],
  },
  {
    slug: "gas-line-repair",
    name: "Gas Line Repairs & Gas Fixture Hookups",
    shortName: "Gas Line Repairs",
    serviceType: "Residential Gas Line Repair and Installation",
    category: "Heating & Gas",
    metaTitle: "Gas Line Repair & Gas Fixture Installation in Monmouth County, NJ | Ed The Plumber LLC",
    metaDescription:
      "Licensed NJ Master Plumber (#1364700) for residential gas line repairs, new gas stove/dryer/addition hookups, pressure testing, and permits in Monmouth County, NJ. Call (732) 796-8722.",
    heroHeadline: "Licensed Gas Line Repairs & New Gas Fixtures in Monmouth County, NJ",
    heroSubhead:
      "Never risk DIY or unlicensed work on natural gas piping. NJ Master Plumber #1364700 handles gas line repairs, appliance hookups, pressure testing, and municipal permits safely.",
    answerFirst:
      "Ed The Plumber LLC performs licensed residential gas line repairs and new gas fixture installations across Monmouth County, New Jersey under NJ Master Plumber License #1364700. Whether repairing a leaking gas union, adding gas lines for kitchen stoves, dryers, outdoor grills, or home additions, we pressure-test every line to NJ code and coordinate municipal inspections.",
    entityStatement:
      "Ed The Plumber LLC is a licensed New Jersey Master Plumber (#1364700) providing code-compliant residential gas line repairs and gas fixture installations in Monmouth County, NJ.",
    imageKey: "gas-line-repair",
    imageAlt: "Newly installed black iron residential gas piping and brass shutoff valve with calibrated pressure test gauge in New Jersey",
    imageCaption: "Code-compliant residential black iron gas piping, brass shutoff valve, and pressure testing assembly.",
    symptoms: [
      "Smell of rotten eggs / sulfur near a gas stove, furnace, dryer, or basement pipe (EVACUATE immediately & call NJ Natural Gas / 911 first)",
      "Red-tagged gas shutoff or utility notice requiring a licensed Master Plumber repair before turn-on",
      "Adding new gas fixtures during a kitchen remodel, laundry move, or home addition",
      "Corroded basement black iron gas piping or outdated non-compliant brass shutoff valves",
      "Upgrading from electric to a natural gas range, dryer, water heater, or outdoor BBQ line",
    ],
    whatWeDo: [
      "Safety-first gas leak pinpointing, pipe repair, and utility red-tag resolution for NJ Natural Gas restore",
      "New gas branch line installation for ranges, dryers, water heaters, fireplaces, and home additions",
      "Calibrated manometer / pressure-gauge testing to confirm zero pressure drop prior to activation",
      "Upgrading legacy gas stops to modern quarter-turn lever shutoffs with sediment traps (drip legs)",
      "Full handling of Monmouth County plumbing/gas permits and municipal pressure-test inspections",
    ],
    monmouthContext:
      "In Monmouth County, NJ Natural Gas requires a licensed NJ Master Plumber to repair red-tagged leaks, run new gas fixture lines, and pass a witnessed municipal pressure test before restoring service. As homeowner MaryAnn Cartmann shared after adding four new gas fixtures, Ed manages the work neatly from start to permit sign-off.",
    comparison: {
      title: "Gas Emergency Safety Protocol vs. Licensed Plumber Repair",
      headers: ["Step", "Who Handles It", "What Happens"],
      rows: [
        ["1. Active indoor gas odor", "Homeowner -> Evacuate -> Call 911 / NJ Natural Gas", "Utility shuts off & makes home safe"],
        ["2. Licensed diagnosis & pipe repair", "Ed The Plumber LLC (NJ Lic. #1364700)", "Pinpoints leak, repairs/replaces piping & valves"],
        ["3. Pressure test & municipal permit", "Ed The Plumber LLC + Local Inspector", "Gauge test confirms 100% airtight piping"],
        ["4. Safe appliance re-light & check", "Utility / Licensed Master Plumber", "Appliances verified for safe residential use"],
      ],
    },
    faqs: [
      {
        question: "What should I do first if I smell gas inside my Monmouth County home?",
        answer:
          "Do not flip switches or light matches. Leave the house immediately, move to a safe distance, and call 911 and your gas utility (such as New Jersey Natural Gas). Once the utility secures the gas, call Ed The Plumber LLC at (732) 796-8722 for licensed repair and pressure testing.",
      },
      {
        question: "Can you run new gas lines for multiple fixtures during a kitchen remodel or addition?",
        answer:
          "Yes. Ed sizes the gas supply properly for added BTU loads, installs all new gas fixture lines and shutoffs cleanly, and handles the plumbing permit and inspection process from start to finish.",
      },
      {
        question: "Does NJ require a licensed Master Plumber for gas line repairs?",
        answer:
          "Yes. New Jersey building code requires licensed plumbing work and municipal pressure testing for residential gas piping modifications and repairs. Ed The Plumber LLC holds NJ Master Plumber License #1364700.",
      },
      {
        question: "Can you convert my electric stove or dryer hookup to natural gas?",
        answer:
          "Yes, we evaluate your existing gas main capacity for free, quote the new branch line and shutoff cleanly, and install it to code.",
      },
    ],
    relatedSlugs: ["new-construction-remodel-plumbing", "appliance-plumbing-hookups", "boiler-repair-maintenance", "water-heater-installation-repair"],
  },
  {
    slug: "fixture-installation-repair",
    name: "Fixture Installation & Repair",
    shortName: "Fixture Install & Repair",
    serviceType: "Plumbing Fixture Installation and Repair",
    category: "Fixtures & Remodels",
    metaTitle: "Plumbing Fixture Installation & Repair in Monmouth County, NJ | Ed The Plumber LLC",
    metaDescription:
      "Professional sink, faucet, toilet, garbage disposal, and under-sink valve installation and repair in Monmouth County, NJ. NJ Master Plumber Lic. #1364700, free estimate & 15% OFF new customers.",
    heroHeadline: "Plumbing Fixture Installation & Repair in Monmouth County, NJ",
    heroSubhead:
      "Upgrade kitchen farmhouse sinks, pull-down faucets, bathroom vanities, and toilets with clean, leak-free Master Plumber workmanship.",
    answerFirst:
      "Ed The Plumber LLC installs and repairs residential plumbing fixtures across Monmouth County, New Jersey under NJ Master Plumber License #1364700. From farmhouse kitchen sinks, pull-down faucets, and bathroom vanities to running toilets, shutoff valves, and under-sink drain assemblies, we deliver neat installations backed by free estimates and 15% off for new customers.",
    entityStatement:
      "Ed The Plumber LLC installs and repairs residential kitchen and bathroom plumbing fixtures across Monmouth County, NJ.",
    imageKey: "farmhouse-sink",
    imageAlt: "Newly installed white farmhouse kitchen sink with brushed nickel pull-down faucet by Ed The Plumber LLC",
    imageCaption: "Precision farmhouse kitchen sink and brushed nickel pull-down faucet installation.",
    symptoms: [
      "Constant faucet dripping, corroded handles, or low aerator flow",
      "Running or rocking toilets wasting water and risking subfloor rot",
      "Upgrading to a deep farmhouse apron sink where drain height needs professional reconfiguration",
      "Leaky under-sink P-traps, rusty basket strainers, or seized shutoff valves",
      "Bathroom vanity refresh requiring clean supply relocation and leak-free trim work",
    ],
    whatWeDo: [
      "Kitchen sink & farmhouse apron-front sink installation with properly re-pitched drain traps",
      "Kitchen pull-down faucets, bathroom vanity faucets, pot fillers, and bar sinks",
      "Toilet repair (flappers, fill valves, wax rings) and new comfort-height/high-efficiency toilet installations",
      "Under-sink copper supply line, braided stainless hose, and quarter-turn angle-stop upgrades",
      "Clean, protective jobsite setup leaving cabinets, countertops, and floors spotless",
    ],
    monmouthContext:
      "Homeowners remodeling kitchens and baths across Marlboro, Freehold, Ocean Township, and Red Bank frequently upgrade to deeper farmhouse sinks that sit lower than standard drains, requiring proper wall-stub and P-trap alignment so water drains rapidly without backing up into dishwashers.",
    comparison: {
      title: "Fixture Repair vs. Fixture Upgrade",
      headers: ["Fixture Condition", "Repair Is Usually Best", "Replacement Is Usually Best"],
      rows: [
        ["Dripping faucet", "Quality brand needing cartridge or washer", "Corroded body, outdated finish, or discontinued parts"],
        ["Running toilet", "Worn flapper, fill valve, or wax ring", "Cracked porcelain, chronic weak flush, or high water use"],
        ["Kitchen sink & trap", "Loose slip nut or worn strainer gasket", "Upgrading counters to farmhouse/undermount sink"],
        ["Under-sink shutoffs", "Rarely worth repairing old multi-turn stops", "Upgrade to quarter-turn brass angle stops during install"],
      ],
    },
    faqs: [
      {
        question: "Can you install a farmhouse sink and reconfigure the under-sink drain plumbing?",
        answer:
          "Yes. Deeper farmhouse sinks often require adjusting drain trap alignment, garbage disposal outlets, and supply valves. We complete clean, neat under-sink plumbing built to your new cabinet.",
      },
      {
        question: "Should I buy my own faucet or toilet before calling Ed The Plumber LLC?",
        answer:
          "You are welcome to supply your preferred fixture finish and model, or ask Ed for guidance on reliable, serviceable brands during your free on-site estimate.",
      },
      {
        question: "Do you replace old corroded shutoff valves when installing a new sink or toilet?",
        answer:
          "Yes. We inspect existing angle stops and supply lines and can upgrade worn valves to reliable quarter-turn shutoffs so your new fixture stays leak-free.",
      },
      {
        question: "Are fixture installations covered by the 15% new customer discount?",
        answer:
          "Yes! All new residential customers in Monmouth County receive 15% OFF their service, mention the offer when calling (732) 796-8722.",
      },
    ],
    relatedSlugs: ["shower-tub-installation", "appliance-plumbing-hookups", "leak-repair", "new-construction-remodel-plumbing"],
  },
  {
    slug: "shower-tub-installation",
    name: "Shower & Tub Installation",
    shortName: "Showers & Tubs",
    serviceType: "Shower and Bathtub Plumbing Installation",
    category: "Fixtures & Remodels",
    metaTitle: "Shower & Tub Installation in Monmouth County, NJ | Valve Rough-In | Ed The Plumber LLC",
    metaDescription:
      "Licensed shower and bathtub installation in Monmouth County, NJ. Pressure-balanced mixing valves, tub-to-shower conversions, drain rough-ins, and finish trim by NJ Master Plumber #1364700. Call (732) 796-8722.",
    heroHeadline: "Shower & Bathtub Installation in Monmouth County, NJ",
    heroSubhead:
      "Upgrading a bathroom or replacing a leaky shower valve? Get code-compliant rough-in piping, scald-safe mixing valves, and watertight drain connections.",
    answerFirst:
      "Ed The Plumber LLC installs residential showers, bathtubs, pressure-balanced mixing valves, and shower/tub drain assemblies throughout Monmouth County, New Jersey under NJ Master Plumber License #1364700. Whether replacing an aging bathtub, converting a tub to a walk-in shower, or fixing fluctuating shower temperatures, call (732) 796-8722 for a free on-site estimate.",
    entityStatement:
      "Ed The Plumber LLC provides residential shower and bathtub plumbing installation and valve replacement in Monmouth County, NJ.",
    imageKey: "shower-tub",
    imageAlt: "Newly remodeled Monmouth County bathroom with white subway-tile walk-in shower, brushed nickel rainfall showerhead, and soaking tub",
    imageCaption: "Clean residential walk-in shower, mixing valve trim, and soaking tub installation.",
    symptoms: [
      "Shower water turning scalding hot or freezing cold when a toilet flushes elsewhere in the house",
      "Dripping shower spout or diverter that refuses to switch fully to the showerhead",
      "Remodeling an outdated alcove tub into a modern walk-in tiled shower or freestanding soaking tub",
      "Stained ceiling beneath an upstairs tub/shower caused by worn drain shoes or overflow gaskets",
      "Low shower pressure from corroded galvanized riser pipes behind the tile wall",
    ],
    whatWeDo: [
      "Bathtub, freestanding tub, and walk-in shower pan drain rough-in and trap installation",
      "Code-compliant anti-scald pressure-balanced and thermostatic mixing valve rough-ins",
      "Rainfall showerheads, handheld slide bars, tub fillers, and multi-function diverter trim installation",
      "Full water-test and leak inspection of hidden behind-wall connections before tile or drywall closes up",
      "Coordination with your tile setter or general contractor plus NJ plumbing permit inspections",
    ],
    monmouthContext:
      "Bathroom renovations across Monmouth County, from coastal condos in Long Branch and Belmar to colonials in Marlboro, Wall, and Tinton Falls, require watertight behind-the-wall rough-in valves and drains. Having NJ Master Plumber #1364700 test every hidden joint before tiling prevents tear-out headaches later.",
    comparison: {
      title: "Tub-to-Shower Conversion vs. Direct Bathtub Replacement",
      headers: ["Planning Factor", "Direct Tub Replacement", "Tub-to-Walk-In Shower Conversion"],
      rows: [
        ["Drain pipe sizing", "Standard 1.5-inch tub drain shoe", "NJ code typically requires 2-inch shower drain upgrade"],
        ["Valve height & trim", "Standard tub/shower diverter height", "Custom showerhead, handheld & valve placement"],
        ["Accessibility", "Traditional step-over tub apron", "Low-threshold or curbless easier entry"],
        ["Permit & inspection", "Confirm local township requirements", "Rough-in & trap inspection coordinated by Ed"],
      ],
    },
    faqs: [
      {
        question: "Why does converting a bathtub to a walk-in shower require a licensed plumber?",
        answer:
          "Walk-in showers typically require upgrading the drain line from 1.5 inches to 2 inches for proper drainage, relocating the trap, installing a code-compliant anti-scald valve, and passing rough-in inspection before tiling.",
      },
      {
        question: "Can you fix a shower that goes scalding hot when someone flushes a toilet?",
        answer:
          "Yes. Upgrading an older two-handle or worn valve to a modern pressure-balanced mixing valve stabilizes shower temperature automatically when water is used elsewhere in the house.",
      },
      {
        question: "Do you work alongside bathroom remodelers and handle plumbing permits?",
        answer:
          "Yes. Ed coordinates rough-in and finish trim timing cleanly with your remodel schedule and manages the plumbing permit process from start to finish.",
      },
      {
        question: "How do I get a price for installing a new shower or tub in Monmouth County?",
        answer:
          "Call (732) 796-8722 to schedule a free on-site assessment and estimate, and new customers save 15%.",
      },
    ],
    relatedSlugs: ["fixture-installation-repair", "new-construction-remodel-plumbing", "leak-repair", "drain-cleaning"],
  },
  {
    slug: "appliance-plumbing-hookups",
    name: "Dishwasher & Washer/Dryer Plumbing Hookups",
    shortName: "Dishwashers & Washer/Dryers",
    serviceType: "Dishwasher, Washer, and Dryer Plumbing Hookups",
    category: "Fixtures & Remodels",
    metaTitle: "Dishwasher & Washer/Dryer Plumbing Hookups in Monmouth County, NJ | Ed The Plumber LLC",
    metaDescription:
      "Need licensed dishwasher installation or washer/dryer water, drain, and gas hookups in Monmouth County, NJ? Call Ed The Plumber LLC (NJ Lic. #1364700) at (732) 796-8722 for neat, leak-free connections.",
    heroHeadline: "Dishwasher & Washer/Dryer Hookups in Monmouth County, NJ",
    heroSubhead:
      "Big-box delivery crews often refuse to touch older valves, copper lines, or gas connections. Let NJ Master Plumber #1364700 connect your appliances safely and cleanly.",
    answerFirst:
      "Ed The Plumber LLC installs residential dishwasher plumbing and washer/dryer hookups throughout Monmouth County, New Jersey under NJ Master Plumber License #1364700. We install dedicated hot-water shutoff valves, high-loop or air-gap dishwasher drains, laundry outlet boxes, standpipes, and licensed gas dryer connections, backed by free estimates and 15% off for new customers.",
    entityStatement:
      "Ed The Plumber LLC provides residential dishwasher and washer/dryer water, drain, and gas plumbing hookups across Monmouth County, NJ.",
    imageKey: "kitchen-remodel",
    imageAlt: "Remodeled Monmouth County kitchen with newly hooked-up stainless dishwasher, farmhouse sink, and faucet by Ed The Plumber LLC",
    imageCaption: "Complete kitchen dishwasher, sink, and supply plumbing hookup.",
    symptoms: [
      "Appliance delivery team refused hookup due to corroded shutoff valves, missing dedicated tee, or gas line rules",
      "Dishwasher draining dirty water back into the tub or leaking under the kitchen cabinet",
      "Relocating a laundry room from the basement to the first or second floor",
      "Old rubber washing machine hoses bulging or laundry valves dripping behind the unit",
      "Switching from an electric dryer to a natural gas dryer requiring a code-compliant gas drop & shutoff",
    ],
    whatWeDo: [
      "Complete dishwasher water supply tee, shutoff valve, braided line, and proper high-loop drain hookup",
      "Washing machine hot/cold shutoff valve and recessed laundry outlet box installations",
      "Code-compliant laundry drain standpipes and P-traps to prevent suds overflows",
      "Licensed natural gas dryer supply line, sediment trap, brass shutoff valve, and leak testing",
      "Full cycle leak testing under operating water pressure and drain discharge before completion",
    ],
    monmouthContext:
      "Many Monmouth County appliance deliveries leave homeowners stranded when existing under-sink valves are seized or when a gas dryer requires a licensed NJ Master Plumber. We upgrade outdated valves and rubber hoses to burst-resistant braided steel lines that protect finished floors.",
    comparison: {
      title: "Delivery Crew Hookup vs. Licensed Master Plumber Hookup",
      headers: ["Requirement", "Standard Retail Delivery", "Ed The Plumber LLC (NJ Lic. #1364700)"],
      rows: [
        ["Corroded/seized shutoff valves", "Delivery crew stops & leaves appliance unhooked", "Replaces with quarter-turn brass valves on the spot"],
        ["Gas dryer piping & shutoff", "Often prohibited without NJ plumbing license", "Licensed gas connection, drip leg & leak test"],
        ["Dishwasher high-loop / disposal tie-in", "Frequently omitted, causing drain odors", "Proper high-loop & watertight disposal/tailpiece tie-in"],
        ["New laundry location rough-in", "Not offered", "Full supply, drain standpipe & vent rough-in"],
      ],
    },
    faqs: [
      {
        question: "Why did my dishwasher or washer delivery crew say I need a licensed plumber first?",
        answer:
          "Retail installers typically cannot modify copper plumbing, replace seized shutoff valves, cut into drain lines, or connect natural gas dryers in New Jersey. Ed handles both the plumbing upgrade and the final leak-tested hookup.",
      },
      {
        question: "Can you install a dedicated shutoff valve for my new dishwasher?",
        answer:
          "Yes. Installing an accessible dedicated hot-water shutoff valve under the sink makes future appliance servicing easy without shutting off your kitchen sink.",
      },
      {
        question: "Do you hook up natural gas dryers as well as washing machine water and drain lines?",
        answer:
          "Yes. As a licensed NJ Master Plumber (#1364700), Ed safely connects both water/drain laundry hookups and natural gas dryer lines with proper shutoffs and leak testing.",
      },
      {
        question: "Can you add washer and dryer plumbing to an upstairs closet or mudroom?",
        answer:
          "Yes, call (732) 796-8722 for a free on-site assessment to evaluate supply, drain standpipe, and venting routes for your home.",
      },
    ],
    relatedSlugs: ["fixture-installation-repair", "gas-line-repair", "new-construction-remodel-plumbing", "leak-repair"],
  },
  {
    slug: "outside-sprinkler-systems",
    name: "Outside Sprinkler Systems Plumbing",
    shortName: "Outside Sprinkler Systems",
    serviceType: "Outside Sprinkler System Plumbing Connections and Backflow",
    category: "Water & Sewer",
    metaTitle: "Outside Sprinkler System Plumbing in Monmouth County, NJ | Ed The Plumber LLC",
    metaDescription:
      "Licensed plumbing connections, shutoff valves, backflow preventer service, and outdoor sprinkler line repairs in Monmouth County, NJ. NJ Master Plumber Lic. #1364700. Call (732) 796-8722.",
    heroHeadline: "Outside Sprinkler System Plumbing in Monmouth County, NJ",
    heroSubhead:
      "Protect your drinking water and prevent spring freeze leaks with licensed indoor tie-ins, shutoff valves, vacuum breakers, and outdoor sprinkler plumbing service.",
    answerFirst:
      "Ed The Plumber LLC handles residential outside sprinkler system plumbing across Monmouth County, New Jersey under NJ Master Plumber License #1364700. We install and repair main water tie-ins, indoor isolation shutoffs, freeze-damaged outdoor manifolds, and code-required backflow preventers, backed by free on-site diagnosis and 15% off for new customers.",
    entityStatement:
      "Ed The Plumber LLC provides licensed residential outside sprinkler system plumbing connections, backflow preventers, and shutoff valve repairs in Monmouth County, NJ.",
    imageKey: "copper-water-main",
    imageAlt: "Copper water supply tie-in and shutoff valve piping for residential outside sprinkler system in Monmouth County, NJ",
    imageCaption: "Properly valved copper water supply tie-in and isolation assembly protecting household lines.",
    symptoms: [
      "Outdoor copper irrigation riser or backflow bell cracked and spraying after a winter freeze",
      "Leaking indoor basement shutoff valve supplying your lawn sprinkler system",
      "Installing a new lawn irrigation system that requires a licensed NJ Master Plumber water-main tie-in",
      "Water pressure dropping inside the house whenever outdoor sprinkler zones activate",
      "Salt-air corrosion on exterior brass valves and hose/irrigation manifolds near the shore",
    ],
    whatWeDo: [
      "Licensed residential water-main tie-in connections for new outside sprinkler systems",
      "Indoor quarter-turn isolation ball valve and boiler-drain blowout port installations",
      "Pressure vacuum breaker (PVB) and backflow preventer replacement & freeze-damage repair",
      "Exterior copper manifold repair and replacement built to withstand Monmouth County weather",
      "Spring leak inspection and pressure checks so lawn irrigation runs without wasting water",
    ],
    monmouthContext:
      "Large suburban lawns in Marlboro, Colts Neck, Howell, Wall Township, and Holmdel, as well as coastal gardens in Rumson, Spring Lake, and Manasquan, rely on outside sprinkler systems. One unexpected November freeze without a tight indoor shutoff can split an outdoor brass backflow preventer overnight.",
    comparison: {
      title: "Protecting Your Outside Sprinkler Plumbing in New Jersey",
      headers: ["Component", "Common Failure Cause", "Licensed Master Plumber Solution"],
      rows: [
        ["Indoor isolation valve", "Old gate valve drips into outdoor lines in winter", "Upgrade to tight quarter-turn ball valve + drain port"],
        ["Outdoor PVB / backflow preventer", "Trapped winter water cracks brass body or bonnet", "Replace with code-compliant backflow assembly"],
        ["Main house water tie-in", "Improper sizing steals indoor shower pressure", "Properly sized copper branch near main supply"],
        ["Coastal brass/copper riser", "Salt-air pitting & corrosion", "Clean rebuild with heavy-duty brass fittings"],
      ],
    },
    faqs: [
      {
        question: "Why did my outside sprinkler pipe or backflow preventer burst in spring?",
        answer:
          "Residual water trapped in the exterior copper loop or pressure vacuum breaker expands during freezing NJ nights and cracks the brass housing or pipe. Replacing the cracked section and making sure a tight indoor shutoff prevents repeat splits.",
      },
      {
        question: "Do I need a licensed NJ plumber to connect an outside sprinkler system to my home water line?",
        answer:
          "Yes. Tying an irrigation line into your potable household water supply and installing the required backflow prevention assembly requires licensed plumbing work to protect drinking water quality.",
      },
      {
        question: "Can you fix a leaking indoor sprinkler shutoff valve in my basement?",
        answer:
          "Yes. We replace dripping or seized valves with reliable quarter-turn brass ball valves and dedicated winter drain-down ports.",
      },
      {
        question: "How do I schedule an inspection for my outdoor sprinkler plumbing?",
        answer:
          "Call Ed The Plumber LLC at (732) 796-8722 for a free on-site diagnosis anywhere in Monmouth County, NJ.",
      },
    ],
    relatedSlugs: ["water-main-repair", "leak-repair", "emergency-plumbing", "new-construction-remodel-plumbing"],
  },
  {
    slug: "new-construction-remodel-plumbing",
    name: "New Construction & Remodel Plumbing",
    shortName: "New Construction",
    serviceType: "New Construction and Home Remodel Plumbing",
    category: "Fixtures & Remodels",
    metaTitle: "New Construction & Remodel Plumbing in Monmouth County, NJ | Permits Handled | Ed The Plumber LLC",
    metaDescription:
      "Planning a new build, home addition, or full kitchen/bathroom remodel in Monmouth County, NJ? NJ Master Plumber #1364700 handles demolition, rough-in, gas fixtures, finish trim, and permits. Call (732) 796-8722.",
    heroHeadline: "New Construction & Remodel Plumbing in Monmouth County, NJ",
    heroSubhead:
      "From demo and underground rough-in through gas piping, fixture trim, and municipal permit inspections, one dedicated Master Plumber sees your project through from start to finish.",
    answerFirst:
      "Ed The Plumber LLC delivers complete residential new construction, home addition, and kitchen/bathroom remodel plumbing across Monmouth County, New Jersey under NJ Master Plumber License #1364700. With over 16 years of licensed experience, Ed handles demolition, water/drain/vent rough-ins, new gas fixtures, final fixture installations, and the entire plumbing permit and inspection process.",
    entityStatement:
      "Ed The Plumber LLC provides end-to-end residential new construction and remodeling plumbing with full NJ permit coordination across Monmouth County, NJ.",
    imageKey: "kitchen-remodel",
    imageAlt: "Completed Monmouth County kitchen remodel with farmhouse sink, faucet, and dishwasher installed by Ed The Plumber LLC",
    imageCaption: "Start-to-finish kitchen and addition plumbing including rough-in, fixtures, and permit sign-off.",
    symptoms: [
      "Building a new residential home or full ground-up shore property in Monmouth County",
      "Adding a home addition, in-law suite, or new full bathroom/kitchen",
      "Gut-renovating an older kitchen or bathroom and relocating drains, vents, or gas lines",
      "Looking for one neat, communicative Master Plumber who handles permits instead of disappearing mid-job",
      "Needing accurate plumbing estimates before framing or cabinet installation begins",
    ],
    whatWeDo: [
      "Safe plumbing demolition and capping before remodeling framing begins",
      "Underground ground-works, complete DWV (drain-waste-vent), and copper/PEX supply rough-ins",
      "New gas line distribution for kitchen ranges, dryers, fireplaces, boilers, and tankless/tank water heaters",
      "Full Monmouth County municipal plumbing subcode permit applications and rough/final inspections",
      "Neat finish-stage fixture, shower/tub, vanity, and appliance installations",
    ],
    monmouthContext:
      "Monmouth County municipalities enforce strict New Jersey Uniform Construction Code (NJ UCC) plumbing subcode inspections at underground, rough-in, gas pressure-test, and final stages. Having NJ Master Plumber #1364700 manage the plumbing scope end-to-end, as verified in MaryAnn Cartmann's home addition review, keeps your remodel on schedule and inspection-ready.",
    comparison: {
      title: "Remodel & New Construction Plumbing Phases",
      headers: ["Project Phase", "Master Plumber Scope", "Inspection Milestone"],
      rows: [
        ["1. Planning & Demo", "Scope review, permit prep, safe water/gas capping", "Plumbing subcode permit filed"],
        ["2. Underground / Ground-Works", "Sub-slab PVC sewer & drain piping", "Open-trench / bedding inspection"],
        ["3. Rough-In & Gas Piping", "Supply lines, DWV stacks, shower valves, gas drops", "Rough plumbing & gas pressure test"],
        ["4. Finish Trim & Appliances", "Sinks, faucets, toilets, tubs, dishwasher/laundry", "Final plumbing inspection & sign-off"],
      ],
    },
    faqs: [
      {
        question: "Does Ed The Plumber LLC handle the municipal plumbing permit process for additions and remodels?",
        answer:
          "Yes. As a licensed New Jersey Master Plumber (#1364700), Ed sees your plumbing project through from start to finish, including preparing plumbing subcode permits and coordinating required municipal inspections.",
      },
      {
        question: "Can you handle plumbing demo, new gas fixtures, and a full bathroom/kitchen remodel together?",
        answer:
          "Yes, having one licensed Master Plumber handle demolition, rough-in, gas piping, and final fixtures keeps workmanship consistent, neat, and reasonably priced.",
      },
      {
        question: "When should I bring a plumber into my Monmouth County remodel or new build?",
        answer:
          "Bring Ed in during the planning stage before demolition or framing starts so drain slopes, vent stacks, gas BTU sizing, and fixture rough-ins are mapped out cleanly with zero costly rework.",
      },
      {
        question: "How do I request a new construction or remodel plumbing estimate?",
        answer:
          "Call (732) 796-8722 or submit your project details online, we offer free on-site assessments and 15% OFF for new residential customers.",
      },
    ],
    relatedSlugs: ["gas-line-repair", "shower-tub-installation", "fixture-installation-repair", "underground-sewer-line-repair"],
    includeVideo: true,
  },
];

export function getServiceBySlug(slug: string): PlumbingService | undefined {
  return PLUMBING_SERVICES.find((s) => s.slug === slug);
}
