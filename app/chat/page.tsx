import type { Metadata } from "next";
import { TRACKS } from "@/lib/tracks";
import { TrackLanding } from "@/app/components/TrackLanding";

export const metadata: Metadata = {
  title: "Chatting with Foreigners — VelloEarn",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <TrackLanding track={TRACKS.chatting} />;
}
