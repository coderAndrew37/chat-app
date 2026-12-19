import Link from "next/link";
import { ArrowRight, Check, CheckCircle2, Lock, Zap } from "lucide-react";
import TrainingChannelBanner from "@/app/components/TrainingChannelBanner";
import LiveForeignersOnline from "@/app/components/LiveForeignersOnline";
import LiveModerationQueue from "@/app/components/LiveModerationQueue";
import LiveLabellingTasks from "@/app/components/LiveLabellingTasks";
import LiveSurveys from "@/app/components/LiveSurveys";
import { TrackConfig, checkoutUrl } from "@/lib/tracks";

function LiveTeaser({ kind }: { kind: TrackConfig["teaser"] }) {
  switch (kind) {
    case "chatting":
      return <LiveForeignersOnline />;
    case "moderation":
      return <LiveModerationQueue />;
    case "labelling":
      return <LiveLabellingTasks />;
    case "surveys":
      return <LiveSurveys />;
    default:
      return null;
  }
}

export function TrackLanding({ track }: { track: TrackConfig }) {
  const buyUrl = checkoutUrl(track.slug);

  return (
    <div className="min-h-screen bg-[#f3fbf8] text-slate-900">
      {/* Top bar */}
      <div className="bg-teal-900 px-4 py-2 text-center text-xs font-semibold text-white">
        <span className="mr-2 inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
        {track.name} · KES {track.price} one-time unlock · Instant access
      </div>

      {/* Nav */}
      <header className="sticky top-0 z-40 border-b border-teal-100 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
          <Link
            href="/"
            className="flex items-center gap-2 font-heading font-black"
          >
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-teal-700 text-white">
              V
            </span>
            Vello<span className="text-emerald-500">Earn</span>
          </Link>
          <a
            href={buyUrl}
            className="rounded-full bg-[#ff5a4e] px-4 py-2 text-xs font-extrabold text-white hover:bg-[#e6483c]"
          >
            Unlock — KES {track.price}
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 lg:grid-cols-2 lg:py-16">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-200 bg-white px-3 py-1 text-[11px] font-bold text-teal-800">
            <Zap className="h-3.5 w-3.5 text-emerald-500" /> {track.badge}
          </span>

          <h1 className="font-heading mt-4 text-3xl font-black leading-[1.08] sm:text-5xl">
            {track.headline}
          </h1>

          <p className="mt-4 text-base text-slate-600">{track.subhead}</p>

          <div className="mt-6 rounded-2xl border border-teal-100 bg-white p-5">
            <div className="flex items-baseline justify-between gap-2">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  One-time unlock
                </p>
                <p className="font-heading text-4xl font-black text-slate-900">
                  KES {track.price}
                </p>
              </div>
              <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
                {track.payout}
              </span>
            </div>

            <a
              href={buyUrl}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[#ff5a4e] px-6 py-4 text-sm font-extrabold text-white shadow-lg shadow-[#ff5a4e]/25 hover:bg-[#e6483c]"
            >
              <Lock className="h-4 w-4" /> Unlock {track.name} — KES{" "}
              {track.price}
            </a>
            <p className="mt-2 text-center text-[11px] text-slate-400">
              M-Pesa · Instant access guide · No monthly fee
            </p>
          </div>

          <ul className="mt-6 space-y-2 text-sm text-slate-700">
            {track.heroBullets.map((b) => (
              <li key={b} className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                {b}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative overflow-hidden rounded-3xl border border-teal-100 shadow-xl">
          <img
            src={track.image}
            alt={track.name}
            className="h-[380px] w-full object-cover"
          />
        </div>
      </section>

      {/* Pain / objection */}
      <section className="border-y border-teal-100 bg-white py-10">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <p className="text-base font-medium text-slate-700">{track.pain}</p>
        </div>
      </section>

      {/* Steps */}
      <section className="mx-auto max-w-5xl px-4 py-14">
        <h2 className="font-heading text-center text-2xl font-black sm:text-3xl">
          How it works
        </h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {track.steps.map((s) => (
            <div
              key={s.title}
              className="rounded-2xl border border-teal-100 bg-white p-5"
            >
              <h3 className="font-heading font-bold">{s.title}</h3>
              <p className="mt-1 text-sm text-slate-600">{s.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-2xl border border-teal-100 bg-white p-6">
          <p className="font-heading font-bold text-slate-900">What you get:</p>
          <ul className="mt-3 grid gap-2 text-sm text-slate-700 sm:grid-cols-2">
            {track.included.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <Check className="h-4 w-4 text-emerald-500" /> {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Live teaser queue for this track */}
      <LiveTeaser kind={track.teaser} />

      {/* WhatsApp banner */}
      <section className="mx-auto max-w-4xl px-4 py-8">
        <TrainingChannelBanner />
      </section>

      {/* FAQ */}
      <section className="bg-white py-14">
        <div className="mx-auto max-w-2xl px-4">
          <h2 className="font-heading text-center text-2xl font-black">
            Questions before you unlock
          </h2>
          <div className="mt-6 space-y-3">
            {track.faqs.map((f) => (
              <details
                key={f.q}
                className="group rounded-xl border border-slate-200 bg-white p-4 [&_summary::-webkit-details-marker]:hidden"
              >
                <summary className="flex cursor-pointer items-center justify-between font-bold text-slate-900">
                  {f.q}
                  <span className="text-teal-700 group-open:rotate-45">+</span>
                </summary>
                <p className="mt-2 text-sm text-slate-600">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-gradient-to-br from-[#0b4f4a] to-[#0f766e] px-4 py-14 text-center text-white">
        <h2 className="font-heading text-2xl font-black sm:text-3xl">
          Unlock {track.name} today — KES {track.price}
        </h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-teal-100/85">
          One M-Pesa payment. Instant access guide. Start from your phone.
        </p>
        <a
          href={buyUrl}
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#ff5a4e] px-7 py-3.5 text-sm font-extrabold text-white shadow-lg hover:bg-[#e6483c]"
        >
          Unlock now <ArrowRight className="h-4 w-4" />
        </a>
        <p className="mt-3 text-[11px] text-teal-100/70">
          Earnings depend on your activity — no income guaranteed.
        </p>
      </section>
    </div>
  );
}
