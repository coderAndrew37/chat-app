"use client";

import { useEffect, useState } from "react";
import { Toaster } from "sonner";
import { Hero, HowItWorks, CTABanner } from ".";
import HotelsGrid from "./HotelsGrid";
import ChattingGrid from "./ChattingGrid";
import DiscoveryGateway from "./DiscoveryGateway";
import Features from "./Features";
import Testimonials from "./Testimonials";

type Choice = "hotels" | "chatting" | null;

export default function HomePageClient() {
  // SSR + first client render: always default to hotels so crawlers (and
  // no-JS users) get the full hotels marketing content server-rendered.
  // sessionStorage preference is applied after mount — see useEffect below.
  const [choice, setChoice] = useState<Choice>("hotels");
  const [gatewayOpen, setGatewayOpen] = useState(false);

  // Sync sessionStorage preferences after mount. Running this in an effect
  // (rather than during render) avoids SSR/hydration mismatches when a
  // returning visitor has a stored "chatting" preference.
  useEffect(() => {
    const isReturning = sessionStorage.getItem("vello_returning_to_home") === "true";
    const savedChoice = sessionStorage.getItem("vello_home_choice") as Choice | null;

    sessionStorage.removeItem("vello_returning_to_home");

    const timeout = window.setTimeout(() => {
      if (savedChoice === "chatting" || savedChoice === "hotels") {
        setChoice(savedChoice);
      }

      if (!isReturning && !savedChoice) {
        setGatewayOpen(true);
      }
    }, 0);

    return () => window.clearTimeout(timeout);
  }, []);

  const handleChoice = (newChoice: Choice) => {
    const finalChoice: "hotels" | "chatting" = newChoice || "hotels";
    setChoice(finalChoice);
    setGatewayOpen(false);
    sessionStorage.setItem("vello_home_choice", finalChoice);
  };

  return (
    <>
      <Toaster position="top-center" richColors />

      <DiscoveryGateway isOpen={gatewayOpen} onChoice={handleChoice} />

      <main>
        <Hero choice={choice} />

        {choice === "chatting" ? (
          <>
            <ChattingGrid />
            <HowItWorks choice={choice} />
            <Features choice={choice} />
            <Testimonials />
          </>
        ) : (
          <>
            <HotelsGrid />
            <HowItWorks choice={choice} />
            <Features choice={choice} />
            <Testimonials />
          </>
        )}

        <CTABanner choice={choice} />
      </main>
    </>
  );
}