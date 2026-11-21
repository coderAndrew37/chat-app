"use client";

import { ArrowRight, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

type Choice = "hotels" | "chatting" | null;

interface DiscoveryGatewayProps {
  onChoice: (choice: Choice) => void;
  isOpen: boolean;
}

interface TrackCardProps {
  href: string;
  image: string;
  imageAlt: string;
  emoji: string;
  title: string;
  description: string;
  cta: string;
}

function TrackCard({
  href,
  image,
  imageAlt,
  emoji,
  title,
  description,
  cta,
}: TrackCardProps) {
  return (
    <Link
      href={href}
      className="group relative flex flex-col overflow-hidden rounded-xl border border-white/10 bg-[#1a1a1a] transition-all duration-300 hover:border-amber-500/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#111] sm:rounded-2xl"
    >
      <div className="relative h-28 overflow-hidden sm:h-40">
        <Image
          src={image}
          alt={imageAlt}
          width={800}
          height={500}
          className="h-full w-full object-cover opacity-60 transition-all duration-500 group-hover:scale-105 group-hover:opacity-80"
          sizes="(max-width: 640px) 92vw, 360px"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a] via-[#1a1a1a]/40 to-transparent" />
      </div>

      <div className="relative -mt-6 flex flex-1 flex-col p-4 sm:p-5">
        <div className="mb-1.5 text-2xl sm:mb-2 sm:text-3xl">{emoji}</div>
        <h2 className="mb-1 font-serif text-base leading-snug text-white sm:mb-2 sm:text-xl">
          {title}
        </h2>
        <p className="mb-3 flex-1 text-xs leading-relaxed text-gray-400 sm:mb-4 sm:text-sm">
          {description}
        </p>
        <div className="flex w-full items-center justify-center gap-2 rounded-lg bg-amber-500 py-2.5 text-[11px] font-bold uppercase tracking-wide text-black transition-colors group-hover:bg-amber-400 sm:py-3 sm:text-xs">
          {cta}
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
        </div>
      </div>
    </Link>
  );
}

export default function DiscoveryGateway({
  onChoice,
  isOpen,
}: DiscoveryGatewayProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-[#111111]/95 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="gateway-title"
    >
      <button
        onClick={() => onChoice(null)}
        className="fixed right-3 top-3 z-10 rounded-full bg-white/10 p-2 text-white/60 transition-all hover:bg-white/20 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 sm:right-6 sm:top-6"
        aria-label="Close gateway"
      >
        <X className="h-5 w-5" />
      </button>

      <div className="flex min-h-full items-center justify-center p-3 sm:p-6">
        <div className="w-full max-w-3xl py-6 sm:py-4">
          <div className="mb-5 px-2 text-center sm:mb-8">
            <p className="mb-2 text-[10px] font-bold uppercase tracking-widest text-amber-500 sm:text-xs">
              VelloEarn • Choose Your Opportunity
            </p>
            <h1
              id="gateway-title"
              className="mb-2 font-serif text-2xl leading-tight text-white sm:mb-3 sm:text-3xl md:text-4xl"
            >
              Discover{" "}
              <span className="whitespace-nowrap text-amber-500">
                Chat Foreigners
              </span>{" "}
              &<br />
              Review Hotels
            </h1>
            <p className="mx-auto max-w-md text-xs text-gray-400 sm:text-sm">
              Pick a track and start earning — both take under 2 minutes to begin.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-5">
            <TrackCard
              href="/dashboard/chatting"
              image="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=800&h=500&fit=crop&q=80"
              imageAlt="Chat with foreigners"
              emoji="🌍"
              title="Chat with Foreigners"
              description="Chat lonely foreigners from around the globe who need someone to talk to and keep them company."
              cta="Start Chatting Now"
            />
            <TrackCard
              href="/dashboard/hotels"
              image="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=500&fit=crop&q=80"
              imageAlt="Review hotels"
              emoji="🏨"
              title="Review Hotels"
              description="Explore hotel rooms, interior designs and food choices. Rate and review hotels and discover the hotel-review opportunity."
              cta="Start Reviewing Now"
            />
          </div>
        </div>
      </div>
    </div>
  );
}