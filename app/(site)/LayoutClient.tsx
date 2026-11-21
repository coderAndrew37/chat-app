"use client";

import { useEffect, useState, type ReactNode } from "react";
import { toast } from "sonner";
import { Navbar, Footer, ApplicationModal } from "../components";

interface LayoutClientProps {
  children: ReactNode;
}

export default function LayoutClient({ children }: LayoutClientProps) {
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);

  useEffect(() => {
    // PWA install event listener
    if (typeof window !== "undefined") {
      window.addEventListener("beforeinstallprompt", (e) => {
        // @ts-ignore
        window.deferredPrompt = e;
        console.log("PWA install prompt ready");
      });

      window.addEventListener("appinstalled", () => {
        console.log("PWA installed successfully");
        // @ts-ignore
        window.deferredPrompt = null;
        toast.success("VelloEarn installed successfully! 🎉");
      });
    }
  }, []);

  return (
    <>
      <Navbar />
      <main>{children}</main>
      <Footer />
    

      {isApplyModalOpen && (
        <ApplicationModal
          onClose={() => setIsApplyModalOpen(false)}
          track="General Application"
        />
      )}
    </>
  );
}