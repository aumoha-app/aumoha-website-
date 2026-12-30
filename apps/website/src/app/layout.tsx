import type { Metadata, Viewport } from "next";
import { Newsreader } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-editorial",
  display: "swap",
});

const isProductionSite = process.env.NEXT_PUBLIC_SITE_ENV === "production";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://aumoha.com";

export const viewport: Viewport = {
  themeColor: "#F7F5F0",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "AuMoha — Rescue · Protect · Care",
    template: "%s · AuMoha",
  },
  description:
    "Care for them. Better, together. AuMoha connects emergency rescue coordination, verified veterinary guidance, everyday pet care, and neighbourhood animal circles.",
  applicationName: "AuMoha",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [{ url: "/assets/aumoha-logo.png", type: "image/png" }],
    apple: [{ url: "/assets/aumoha-logo.png", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "AuMoha",
    title: "AuMoha — Rescue · Protect · Care",
    description:
      "From emergency rescue to everyday animal care — connecting citizens, veterinarians, caregivers, and local communities.",
    url: "/",
    images: [
      {
        url: "/assets/hero-care.jpg",
        width: 768,
        height: 1024,
        alt: "Compassionate human and golden dog greeting nose-to-nose in warm sunlight",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AuMoha — Rescue · Protect · Care",
    description:
      "From emergency rescue to everyday animal care — connecting citizens, veterinarians, caregivers, and communities.",
    images: ["/assets/hero-care.jpg"],
  },
  robots: isProductionSite
    ? { index: true, follow: true }
    : { index: false, follow: false },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" className={newsreader.variable}>
      <body className="bg-[#F7F5F0] text-[#201E1B] antialiased selection:bg-[#F0D6A5] selection:text-[#201E1B]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-xl focus:bg-[#FCFBF8] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-[#201E1B] focus:shadow-lg focus:ring-2 focus:ring-[#343C32]"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
