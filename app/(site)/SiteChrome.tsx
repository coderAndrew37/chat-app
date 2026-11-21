// app/(site)/SiteChrome.tsx
"use client";

import { Suspense } from "react";
import MetaPixel from "@/app/components/pixels/MetaPixel";
import TikTokPixel from "@/app/components/pixels/TikTokPixel";
import { Navbar, Footer } from "../components";

export function SiteChrome({ children }: { children: React.ReactNode }) {
  return (
    <>
      {/* Pixels use usePathname/useSearchParams → need Suspense. Scoped here
          so they never suspend the visual tree. */}
      <Suspense fallback={null}>
        <MetaPixel />
        <TikTokPixel />
      </Suspense>

      <Navbar />
      <main>{children}</main>
      <Footer />
    </>
  );
}