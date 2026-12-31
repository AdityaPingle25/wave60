import type { Metadata } from "next";
import { GuidesPageClient } from "@/components/guides-page";

export const metadata: Metadata = {
  title: "Guides — Wave60 Launch Playbooks for AI & SaaS",
  description:
    "Practical field guides on staggered X launch timing, creator vetting, launch pricing, and disclosure standards.",
};

export default function GuidesPage() {
  return <GuidesPageClient />;
}
