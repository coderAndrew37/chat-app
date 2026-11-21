// app/page.tsx
import type { Metadata } from "next";
import { HomePageClient } from "../components";
import { TRACKS } from "../components/tracks";


const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.velloearn.co.ke";

export const metadata: Metadata = {
  title: "VelloEarn — Earn Money Online in Kenya | 4 Remote Tracks",
  description:
    "Four ways to earn from your phone: chat with foreigners, review hotels, train AI models, or complete surveys. All pay instantly to M-Pesa. Free to join.",
  keywords: [
    "earn money online Kenya",
    "remote work Kenya",
    "side hustle Kenya",
    "paid tasks Kenya",
    "AI training jobs Kenya",
    "paid surveys Kenya",
    "hotel review jobs Kenya",
    "online chat jobs Kenya",
    "VelloEarn",
  ],
  alternates: {
    canonical: BASE_URL,
  },
  openGraph: {
    title: "VelloEarn — Four ways to earn from your phone",
    description:
      "Chat, review hotels, train AI, or complete surveys. Instant M-Pesa payouts. Free to join.",
    url: BASE_URL,
    type: "website",
    locale: "en_KE",
    siteName: "VelloEarn",
    images: [
      {
        url: `${BASE_URL}/og-cover.png`,
        width: 1200,
        height: 630,
        alt: "VelloEarn — Four remote earning tracks",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "VelloEarn — Four ways to earn from your phone",
    description:
      "Chat, review hotels, train AI, or complete surveys. Instant M-Pesa payouts.",
    images: [`${BASE_URL}/og-cover.png`],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "VelloEarn",
  url: BASE_URL,
  logo: `${BASE_URL}/logo.jpg`,
  description:
    "Kenya's remote task marketplace. Four earning tracks — chatting, hotel reviews, AI training, and surveys — paid instantly to M-Pesa.",
  offers: {
    "@type": "OfferCatalog",
    name: "Remote Earning Tracks",
    itemListElement: TRACKS.map((t) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: t.title,
        description: t.description,
        url: `${BASE_URL}${t.href}`,
      },
    })),
  },
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HomePageClient />
    </>
  );
}