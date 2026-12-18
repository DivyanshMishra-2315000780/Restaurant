import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
  ),
  title: "Loft Cafe & Restaurant — Pure Vegetarian Dining in Mathura",
  description:
    "Loft Cafe & Restaurant at Hotel Spiti, NH-2 near Mandi Samiti Crossing in Mathura — pure vegetarian North Indian classics, Italian favourites, and café culture.",
  keywords: [
    "Loft Cafe",
    "Loft Cafe Mathura",
    "Pure Vegetarian Restaurant Mathura",
    "North Indian Vegetarian Food Mathura",
    "Italian Cafe Mathura",
    "Specialty Coffee Mathura",
  ],
  openGraph: {
    title: "Loft Cafe — Good Food. Better Moments.",
    description:
      "Your neighbourhood pure vegetarian dining destination in Mathura. North Indian classics, Italian favourites, and café culture.",
    type: "website",
    locale: "en_IN",
    siteName: "Loft Cafe",
    images: [
      {
        url: "/images/hero-interior.webp",
        width: 1600,
        height: 1200,
        alt: "Warm contemporary dining space at Loft Cafe",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Loft Cafe — Pure Vegetarian Dining in Mathura",
    description:
      "Authentic North Indian & Italian vegetarian dining and café culture in Mathura.",
    images: ["/images/hero-interior.webp"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${manrope.variable} antialiased`}
    >
      <body className="min-h-screen bg-ivory text-charcoal selection:bg-terracotta selection:text-ivory">
        {children}
      </body>
    </html>
  );
}
