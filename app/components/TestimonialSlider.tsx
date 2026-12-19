"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import SmartImage from "./SmartImage";

export interface TestimonialItem {
  id: number;
  initials: string;
  name: string;
  location: string;
  quote: string;
  lifestyle: string;
  earned: string;
  image: string;
  unsplashFallback: string;
}

interface TestimonialSliderProps {
  testimonials: TestimonialItem[];
}

export default function TestimonialSlider({
  testimonials,
}: TestimonialSliderProps) {
  const [current, setCurrent] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startTimer = useCallback(() => {
    timerRef.current = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);
  }, [testimonials.length]);

  useEffect(() => {
    startTimer();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [startTimer]);

  const goTo = (index: number) => {
    setCurrent(index);
    if (timerRef.current) clearInterval(timerRef.current);
    startTimer();
  };

  const t = testimonials[current];

  return (
    <div>
      <div className="min-h-[200px] rounded-2xl border border-border-brand bg-background p-6 shadow-sm transition-all duration-500 sm:p-8">
        <div className="mb-5 flex items-start gap-4">
          <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full bg-brand-light">
            <SmartImage
              src={t.image}
              fallback={t.unsplashFallback}
              alt={t.name}
              fill
              className="object-cover"
              sizes="44px"
            />
          </div>
          <div className="min-w-0 flex-1">
            <div className="text-sm font-semibold text-foreground">
              {t.name}
            </div>
            <div className="text-xs text-foreground-subtle">{t.location}</div>
          </div>
          <div className="shrink-0 text-right">
            <div className="font-heading text-base font-bold text-accent">
              {t.earned}
            </div>
            <div className="mt-0.5 rounded-full bg-accent-light px-2 py-0.5 text-xs font-medium text-accent">
              {t.lifestyle}
            </div>
          </div>
        </div>
        <p className="text-sm italic leading-relaxed text-foreground-muted sm:text-base">
          &ldquo;{t.quote}&rdquo;
        </p>
      </div>
      <div className="mt-5 flex justify-center gap-2">
        {testimonials.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className={`rounded-full transition-all duration-300 ${
              i === current
                ? "h-2 w-6 bg-brand"
                : "h-2 w-2 bg-border hover:bg-brand/30"
            }`}
            aria-label={`Testimonial ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
