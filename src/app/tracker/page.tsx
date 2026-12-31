import type { Metadata } from "next";
import { TrackerPageClient } from "@/components/tracker-page";

export const metadata: Metadata = {
  title: "Launch Tracker — Wave60 X Product Launch Benchmarks",
  description:
    "Searchable benchmark index of notable and breakout small-account product launches on X (CC BY 4.0 dataset).",
};

export default function TrackerPage() {
  return <TrackerPageClient />;
}
