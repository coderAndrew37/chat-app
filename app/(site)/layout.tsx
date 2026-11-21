// app/(site)/layout.tsx
import type { Metadata } from "next";
import { Suspense } from "react";
import Script from "next/script";
import MetaPixel from "@/app/components/pixels/MetaPixel";
import TikTokPixel from "@/app/components/pixels/TikTokPixel";
import { BASE_URL } from "@/lib/config";

// ─── Full SEO — site group only ───────────────────────────────────────────

export const metadata: Metadata = {
  title: {
    default:
      "VelloEarn — Chat with Foreigners & Earn M-Pesa Instantly in Kenya",
    template: "%s | VelloEarn",
  },
  description:
    "Chat with lonely foreigners and earn M-Pesa instantly. Free to join. No fees. 61,000+ active chatters. Start earning today from your phone.",
  keywords: [
    "chat and earn Kenya",
    "earn money chatting",
    "chat with foreigners",
    "mpesa earnings Kenya",
    "online chat jobs Kenya",
    "paid chat platforms Kenya",
    "remote chat jobs",
    "VelloEarn",
  ],
  openGraph: {
    type: "website",
    locale: "en_KE",
    url: BASE_URL,
    siteName: "VelloEarn",
    title: "VelloEarn — Chat with Foreigners & Earn M-Pesa",
    description:
      "Chat with lonely foreigners and earn M-Pesa instantly. Free to join. No fees. Start today.",
    images: [
      {
        url: "/og-cover.png",
        width: 1200,
        height: 630,
        alt: "VelloEarn — Chat & Earn in Kenya",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "VelloEarn — Chat with Foreigners & Earn M-Pesa",
    description:
      "Chat with lonely foreigners and earn M-Pesa instantly. Free to join. No fees.",
    images: ["/og-cover.png"],
    site: "@VelloEarnke",
    creator: "@VelloEarnke",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
  },
};

const GOOGLE_ADS_ID = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID;

const corporateJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${BASE_URL}/#website`,
      url: BASE_URL,
      name: "VelloEarn",
      description: "Chat with lonely foreigners and earn M-Pesa instantly.",
      publisher: { "@id": `${BASE_URL}/#organization` },
    },
    {
      "@type": "Organization",
      "@id": `${BASE_URL}/#organization`,
      name: "VelloEarn",
      url: BASE_URL,
      logo: { "@type": "ImageObject", url: `${BASE_URL}/logo.jpg` },
      sameAs: ["https://twitter.com/VelloEarnke"],
    },
  ],
};

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(corporateJsonLd) }}
      />

      {GOOGLE_ADS_ID && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ADS_ID}`}
            strategy="afterInteractive"
          />
          <Script id="google-ads-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${GOOGLE_ADS_ID}');
            `}
          </Script>
        </>
      )}

      <Suspense fallback={null}>
        <MetaPixel />
        <TikTokPixel />
      </Suspense>

      <Script
        src="https://analytics.ahrefs.com/analytics.js"
        data-key="oxt3DkRIHEroFVEUnKGCVQ"
        strategy="afterInteractive"
        async
      />

      {children}
    </>
  );
}