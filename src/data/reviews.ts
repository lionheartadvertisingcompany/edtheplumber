export interface VerifiedReview {
  id: string;
  author: string;
  quote: string;
  serviceTags: string[];
  highlight: string;
}

/**
 * 100% verbatim customer testimonials extracted directly from https://www.edtheplumberllc.com
 * Zero fabricated quotes or invented ratings.
 */
export const VERIFIED_REVIEWS: VerifiedReview[] = [
  {
    id: "martin-thompson",
    author: "Martin Thompson",
    highlight: "Persistent Drain Solved • Free Estimate • Same-Day Visit • 15% New Customer Discount",
    serviceTags: ["drain-cleaning", "emergency-plumbing", "underground-sewer-line-repair"],
    quote:
      "I had a persistent drain issue that no one could fix, but Ed the Plumber LLC solved it quickly and professionally. I called several companies in the area that wanted to charge all types of fees prior to even trying to fix my issue. I reached out to Ed, told him my issue and he said he could come out and take a look. I received a free estimate, and a new customer discount. I was also able to be seen the same day to get the price. Ed returned once the parts were ordered and explained everything after to avoid this from happening again. Highly recommend their service. I couldn't have asked for a better professional!",
  },
  {
    id: "stephen-kruft",
    author: "Stephen Kruft",
    highlight: "Complex Hot Water Heater Installation • 16+ Years Experience • Bilingual",
    serviceTags: ["water-heater-installation-repair", "boiler-repair-maintenance"],
    quote:
      "Ed the Plumber is a licensed plumber of over 16 years' experience, and bilingual. He did a fairly complex new hot water heater installation for me, stayed until it was done, and answered all my questions. I recommend him highly.",
  },
  {
    id: "maryann-cartmann",
    author: "MaryAnn Cartmann",
    highlight: "Home Addition • 4 New Gas Fixtures • Full Kitchen/Bath & Permit Process",
    serviceTags: [
      "gas-line-repair",
      "new-construction-remodel-plumbing",
      "fixture-installation-repair",
      "shower-tub-installation",
      "appliance-plumbing-hookups",
    ],
    quote:
      "Ed came to demo my addition. I added four new gas fixtures and a completely new bathroom/kitchen. While completing this project, it could have NOT been done any better. Very reasonably priced in today's economy, consistency while being professional and neat. All my questions were answered, and he saw the project out for the plumbing part from start to finish, including the permit process! I couldn't have trusted a better person to do this than Ed. He is definitely my plumber for now on.",
  },
  {
    id: "oliver-hartman",
    author: "Oliver Hartman",
    highlight: "Knowledgeable Professionals • Fair Pricing • Exceeded Expectations",
    serviceTags: [
      "water-main-repair",
      "underground-sewer-line-repair",
      "outside-sprinkler-systems",
      "boiler-repair-maintenance",
    ],
    quote:
      "I can't say enough about the outstanding service I received from your company. Their team went above and beyond to meet our needs and exceeded our expectations. It is HARD to find knowledgeable professionals at a decent price.",
  },
  {
    id: "john-chambers",
    author: "John Chambers",
    highlight: "On-Time Leak Repair • Clear Explanations • Efficient & Professional",
    serviceTags: ["leak-repair", "emergency-plumbing", "fixture-installation-repair"],
    quote:
      "Ed came this morning to repair a leak. He was on time, explained what he had to do, was efficient and professional and a really nice guy. Highly recommend!!!",
  },
];

export function getReviewsForService(serviceSlug: string, count = 2): VerifiedReview[] {
  const matched = VERIFIED_REVIEWS.filter((r) => r.serviceTags.includes(serviceSlug));
  const fallback = VERIFIED_REVIEWS.filter((r) => !r.serviceTags.includes(serviceSlug));
  return [...matched, ...fallback].slice(0, count);
}
