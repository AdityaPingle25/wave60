/**
 * Centralized external links & brand configuration for Wave60.
 */
export const SITE_CONFIG = {
  name: "Wave60",
  handle: "@wavesixty",
  tagline: "Vetted X creator launch distribution studio for AI and SaaS startups.",
  creatorFormUrl:
    process.env.NEXT_PUBLIC_CREATOR_FORM_URL?.trim() || "https://forms.gle",
  xProfileUrl: "https://x.com",
  contactEmail: "wave60.launch@gmail.com",
  calComUrl:
    process.env.NEXT_PUBLIC_CAL_COM_URL?.trim() || "https://cal.com/wave60/15min",
} as const;

export function hasCustomCreatorForm(): boolean {
  const url = SITE_CONFIG.creatorFormUrl.trim().replace(/\/+$/, "");
  return url !== "" && url !== "https://forms.gle";
}

export function getCalEmbedUrl(): string {
  const raw = SITE_CONFIG.calComUrl.trim();
  const separator = raw.includes("?") ? "&" : "?";
  return `${raw}${separator}embed=true&theme=dark`;
}
