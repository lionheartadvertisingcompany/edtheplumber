export interface VideoClip {
  name: string;
  startOffset: number;
  endOffset: number;
}

export interface SiteVideo {
  id: string;
  youtubeId: string;
  embedUrl: string;
  watchUrl: string;
  title: string;
  description: string;
  thumbnailPath: string;
  thumbnailAlt: string;
  uploadDate: string;
  durationIso: string;
  durationDisplay: string;
  captionTrackPath: string;
  keyMoments: VideoClip[];
  transcript: string;
}

export const PRIMARY_PROJECT_VIDEO: SiteVideo = {
  id: "ed-the-plumber-project-showcase",
  youtubeId: "mfjuHvQfwOs",
  embedUrl: "https://www.youtube-nocookie.com/embed/mfjuHvQfwOs?rel=0&modestbranding=1&autoplay=1",
  watchUrl: "https://www.youtube.com/watch?v=mfjuHvQfwOs",
  title: "Ed The Plumber LLC — Residential Plumbing Craftsmanship in Monmouth County, NJ",
  description:
    "Watch NJ Master Plumber Ed (License #1364700) demonstrate residential plumbing workmanship, clean piping layout, and quality testing for Monmouth County, New Jersey homeowners.",
  thumbnailPath: "/assets/images/kitchen-remodel.jpg",
  thumbnailAlt:
    "Ed The Plumber LLC residential plumbing project video thumbnail — licensed master plumber in Monmouth County, NJ",
  uploadDate: "2024-06-01T09:00:00-04:00",
  durationIso: "PT1M00S",
  durationDisplay: "1:00",
  captionTrackPath: "/captions/ed-the-plumber-project-overview.vtt",
  keyMoments: [
    { name: "On-Site Plumbing Inspection & Project Walkthrough", startOffset: 0, endOffset: 20 },
    { name: "Clean Master Plumber Piping & Fixture Installation", startOffset: 20, endOffset: 42 },
    { name: "System Flow Test & Monmouth County Dispatch Info", startOffset: 42, endOffset: 60 },
  ],
  transcript:
    "Ed The Plumber LLC (NJ Master Plumber License #1364700) showcases clean residential plumbing workmanship in Monmouth County, New Jersey. From diagnosing persistent drain issues and water leaks to installing gas water heaters, copper water mains, underground sewer lines, boilers, and full kitchen and bathroom remodel plumbing—including handling local permit inspections—Ed explains every step clearly before and after the repair. Homeowners across Monmouth County and surrounding NJ areas can request a free on-site problem diagnosis and receive 15% off as a new customer, with 24-hour emergency dispatch available by calling (732) 796-8722.",
};
