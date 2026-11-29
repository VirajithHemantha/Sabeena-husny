import type { Metadata, Viewport } from "next";
import { Amiri, Cinzel, EB_Garamond, Great_Vibes, Marcellus, Cormorant_Garamond } from "next/font/google";
import { coupleNames, ogImage, wedding } from "@/lib/wedding";
import "./globals.css";

// Intro screen fonts
const body = EB_Garamond({ subsets: ["latin"], weight: ["400", "500", "600"], style: ["normal", "italic"], variable: "--font-body" });
const head = Marcellus({ subsets: ["latin"], weight: "400", variable: "--font-head" });
// Arabic blessing on the invitation card
const arabic = Amiri({ subsets: ["arabic"], weight: "400", variable: "--font-arabic" });
// Invitation fonts: royal capitals and a flowing script
const royal = Cinzel({ subsets: ["latin"], weight: ["400", "600", "700"], variable: "--font-royal" });
// Names on the invitation card
const names = Cormorant_Garamond({ subsets: ["latin"], weight: ["500", "600"], style: ["italic"], variable: "--font-names" });
const vibes = Great_Vibes({ subsets: ["latin"], weight: "400", variable: "--font-vibes" });

export const metadata: Metadata = {
  ...(wedding.baseUrl ? { metadataBase: new URL(wedding.baseUrl) } : {}),
  title: coupleNames,
  description: `${coupleNames} · ${wedding.eventName} · ${wedding.dateLong}`,
  openGraph: {
    title: `${coupleNames} · ${wedding.eventName}`,
    description: `${wedding.dateLong} · ${wedding.venue.name}, ${wedding.venue.area}`,
    type: "website",
    images: [ogImage],
  },
  twitter: { card: "summary_large_image", images: [ogImage.url] },
};

export const viewport: Viewport = {
  themeColor: "#0B0A24",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${body.variable} ${head.variable} ${arabic.variable} ${royal.variable} ${vibes.variable} ${names.variable}`}>
      <body>{children}</body>
    </html>
  );
}
