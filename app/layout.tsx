import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { BASE_URL } from "@/lib/config";
import { whatsappNumber } from "@/lib/constants";
import { Toaster } from "sonner";
import AntiScrapeShield from "./components/AntiScrapeShield";
import DevToolsDefender from "./components/DevToolsDefender";
import InstallPrompt from "./components/InstallPrompt";
import PWARegister from "./components/PWARegister";
import WhatsAppWidget from "./components/WhatsappWidget";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// ─── Minimal metadata — everything else lives in (site)/layout.tsx ────────

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: "VelloEarn",
  applicationName: "VelloEarn",
  authors: [{ name: "VelloEarn" }],
  creator: "VelloEarn",
  publisher: "VelloEarn",
  formatDetection: { telephone: true },

  // PWA — applies to whole domain, installed apps need these
  manifest: "/site.webmanifest",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "VelloEarn",
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/icon-16.png", sizes: "16x16", type: "image/png" },
      { url: "/icon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/icons/icon-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-384x384.png", sizes: "384x384", type: "image/png" },
      { url: "/icons/icon-512x512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180" },
      { url: "/icons/icon-192x192.png", sizes: "192x192" },
      { url: "/icons/icon-384x384.png", sizes: "384x384" },
      { url: "/icons/icon-512x512.png", sizes: "512x512" },
    ],
    shortcut: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  themeColor: "#f43f5e",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        <WhatsAppWidget whatsappNumber={whatsappNumber} />
              <AntiScrapeShield />
              <DevToolsDefender />
              <InstallPrompt />
              <PWARegister />
        
              {/* Sonner Toast Container */}
              <Toaster position="top-center" richColors closeButton />
      </body>
    </html>
  );
}