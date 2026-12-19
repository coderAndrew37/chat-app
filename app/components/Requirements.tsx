"use client";

import { REQUIREMENTS, VELLOEARN_REGISTER_URL } from "@/lib/constants";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface RequirementsProps {
  onApply?: () => void;
}

export default function Requirements({ onApply }: RequirementsProps) {
  return (
    <section className="relative overflow-hidden rounded-none py-16 sm:py-20">
      <div className="absolute inset-0">
        <Image
          src="/background.jpg"
          alt="Background"
          fill
          priority
          className="object-cover"
          quality={90}
        />
        <div className="absolute inset-0 bg-background/85 backdrop-blur-[2px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-3xl px-4 sm:px-6">
        <div className="mb-10 text-center sm:mb-12">
          <span className="inline-block rounded-full border border-border-brand bg-background px-3 py-1 text-sm font-extrabold uppercase tracking-widest text-brand">
            Who qualifies
          </span>
          <h2 className="font-heading mt-3 mb-3 text-2xl font-black text-foreground sm:text-3xl md:text-4xl">
            The bar is low. The results aren&apos;t.
          </h2>
          <p className="text-sm text-foreground-muted sm:text-base">
            You don&apos;t need a degree, experience, or a laptop. Just these.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
          {REQUIREMENTS.map((req) => (
            <div
              key={req.text}
              className="flex items-center gap-4 rounded-2xl border border-border-brand bg-background/90 p-4 shadow-sm backdrop-blur-md transition-shadow hover:shadow-md sm:p-5"
            >
              <span className="shrink-0 text-2xl sm:text-xl">{req.icon}</span>
              <span className="text-sm font-medium text-foreground sm:text-base">
                {req.text}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center sm:mt-10">
          <Link
            href={VELLOEARN_REGISTER_URL}
            onClick={onApply}
            className="inline-flex items-center gap-2 rounded-full bg-cta px-8 py-4 text-base font-extrabold text-white shadow-lg shadow-cta/25 transition-all hover:scale-105 hover:bg-cta-hover active:scale-95"
          >
            I qualify — Pick a track <ArrowRight className="h-4 w-4" />
          </Link>
          <p className="mt-3 text-xs text-foreground-muted sm:text-sm">
            Start earning today · Instant M-Pesa payouts
          </p>
        </div>
      </div>
    </section>
  );
}
