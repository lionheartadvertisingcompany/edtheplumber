import type { Metadata, Viewport } from "next";
import { Source_Sans_3 } from "next/font/google";
import "./globals.css";
import { BUSINESS, absoluteUrl } from "@/config/business";
import { TrackingScripts } from "@/components/TrackingScripts";

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  display: "swap",
  variable: "--font-source-sans",
});

export const viewport: Viewport = {
  themeColor: "#102340",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(BUSINESS.domain),
  title: {
    default: "Ed The Plumber LLC | Licensed Master Plumber in Monmouth County, NJ",
    template: "%s",
  },
  description:
    "Licensed and insured New Jersey Master Plumber (#1364700) serving Monmouth County, NJ. 24-hour emergency plumbing, drain cleaning, water heaters, water mains, underground sewers, boilers, gas lines, free diagnosis, and 15% OFF for new customers.",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/assets/icons/favicon-96x96.png", sizes: "96x96", type: "image/png" },
      { url: "/assets/icons/favicon-48x48.png", sizes: "48x48", type: "image/png" },
      { url: "/assets/icons/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/assets/icons/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: [{ url: "/assets/icons/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/site.webmanifest",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: BUSINESS.name,
    url: absoluteUrl("/"),
    title: "Ed The Plumber LLC | Licensed Master Plumber in Monmouth County, NJ",
    description:
      "Trusted NJ Master Plumber (Lic. #1364700) serving Monmouth County, NJ. Drain cleaning, water heaters, water mains, leak repair, 24-hour emergency service, free diagnosis & 15% OFF for new customers.",
    images: [
      {
        url: absoluteUrl(BUSINESS.brandAssets.ogImageJpg),
        width: 1200,
        height: 630,
        alt: "Ed The Plumber LLC shield emblem — Licensed Master Plumber (NJ Lic. #1364700) serving Monmouth County, New Jersey. Call (732) 796-8722.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ed The Plumber LLC | Licensed Master Plumber in Monmouth County, NJ",
    description:
      "24-hour emergency plumbing, drain cleaning, water heaters & free diagnostics in Monmouth County, NJ. NJ Lic. #1364700. Call (732) 796-8722.",
    images: [absoluteUrl(BUSINESS.brandAssets.ogImageJpg)],
  },
  other: {
    "geo.region": "US-NJ",
    "geo.placename": "Monmouth County, New Jersey",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={sourceSans.variable}>
      <body className="min-h-screen flex flex-col">
        <TrackingScripts />
        {children}
      </body>
    </html>
  );
}
