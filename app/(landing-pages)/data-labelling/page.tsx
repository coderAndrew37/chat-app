import type { Metadata } from "next";
import { TrackLanding } from "@/app/components/TrackLanding";
import { TRACKS } from "@/lib/tracks";

export const metadata: Metadata = {
  title: "Data Labelling — VelloEarn",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <TrackLanding track={TRACKS.labelling} />;
}
