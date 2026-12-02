"use client";

import Image from "next/image";
import { useState } from "react";
import { Play, X } from "lucide-react";

type VideoTestimonial = {
  id: string;
  name: string;
  city: string;
  earned: string;
  quote: string;
  poster: string;
  videoUrl?: string; // Optional — swap in when you have real videos
};

// Sample data — replace `poster` with real screenshots and add
// `videoUrl` once testimonial videos are recorded and hosted.
const TESTIMONIALS: VideoTestimonial[] = [
  {
    id: "1",
    name: "Wanjiru M.",
    city: "Nairobi",
    earned: "KES 18,400 / mo",
    quote: "I paid my kids' school fees from this. My husband doesn't know yet.",
    poster:
      "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=500&h=700&fit=crop&crop=face&auto=format",
  },
  {
    id: "2",
    name: "Brian K.",
    city: "Mombasa",
    earned: "KES 24,000 / mo",
    quote: "I booked a Diani trip last month and didn't stress about the cost.",
    poster:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=700&fit=crop&crop=face&auto=format",
  },
  {
    id: "3",
    name: "Akinyi O.",
    city: "Kisumu",
    earned: "KES 11,200 / mo",
    quote: "My campus friends keep asking how I'm always sorted.",
    poster:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=500&h=700&fit=crop&crop=face&auto=format",
  },
  {
    id: "4",
    name: "Fatuma A.",
    city: "Eldoret",
    earned: "KES 15,000 / mo",
    quote: "I upgraded my phone, restocked my business, still had money left.",
    poster:
      "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=500&h=700&fit=crop&crop=face&auto=format",
  },
];

export default function VideoTestimonials() {
  const [active, setActive] = useState<VideoTestimonial | null>(null);

  return (
    <section className="py-16 sm:py-20 bg-gray-50 border-t border-gray-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10">
          <span className="text-rose-500 font-semibold text-sm uppercase tracking-wider">
            In their own words
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mt-2 mb-3">
            Hear from real earners
          </h2>
          <p className="text-gray-500 max-w-lg mx-auto">
            Short clips from members who cashed out this month.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          {TESTIMONIALS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setActive(t)}
              className="group relative aspect-[3/4] overflow-hidden rounded-2xl bg-gray-900 shadow-sm hover:shadow-xl transition-all focus:outline-none focus:ring-2 focus:ring-rose-500 focus:ring-offset-2"
            >
              <Image
                src={t.poster}
                alt={`${t.name} from ${t.city}`}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 640px) 50vw, 25vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

              {/* Play button */}
              <div className="absolute inset-0 grid place-items-center">
                <div className="grid h-14 w-14 place-items-center rounded-full bg-white/90 shadow-lg transition-transform group-hover:scale-110">
                  <Play className="h-6 w-6 fill-rose-500 text-rose-500 translate-x-0.5" />
                </div>
              </div>

              {/* Info */}
              <div className="absolute inset-x-0 bottom-0 p-3 text-left">
                <p className="text-white text-sm font-bold leading-tight">
                  {t.name}
                </p>
                <p className="text-white/70 text-[11px] leading-tight">
                  {t.city}
                </p>
                <p className="mt-1 inline-block rounded-full bg-emerald-500/90 px-2 py-0.5 text-[10px] font-bold text-white">
                  {t.earned}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {active && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4 animate-in fade-in duration-200"
          onClick={() => setActive(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="video-testimonial-title"
        >
          <button
            onClick={() => setActive(null)}
            className="fixed top-4 right-4 rounded-full bg-white/10 p-2 text-white/80 hover:bg-white/20 hover:text-white transition-colors"
            aria-label="Close"
          >
            <X className="h-6 w-6" />
          </button>

          <div
            className="relative w-full max-w-md"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-black">
              {active.videoUrl ? (
                <video
                  src={active.videoUrl}
                  poster={active.poster}
                  controls
                  autoPlay
                  playsInline
                  className="h-full w-full object-cover"
                />
              ) : (
                <>
                  <Image
                    src={active.poster}
                    alt={active.name}
                    fill
                    className="object-cover opacity-50"
                  />
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                    <p
                      id="video-testimonial-title"
                      className="text-white text-lg font-extrabold mb-2"
                    >
                      {active.name}
                    </p>
                    <p className="text-white/80 text-sm italic leading-relaxed mb-4">
                      &ldquo;{active.quote}&rdquo;
                    </p>
                    <span className="rounded-full bg-rose-500 px-3 py-1 text-[11px] font-bold text-white">
                      Video coming soon
                    </span>
                  </div>
                </>
              )}
            </div>

            {active.videoUrl && (
              <div className="mt-3 rounded-xl bg-white p-4">
                <p className="text-sm font-bold text-gray-900">{active.name}</p>
                <p className="text-xs text-gray-500">
                  {active.city} · {active.earned}
                </p>
                <p className="mt-2 text-sm italic text-gray-600">
                  &ldquo;{active.quote}&rdquo;
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}