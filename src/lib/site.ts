import type { SiteSettings } from "@/sanity/types";

/** Shop details used when the matching field in Sanity (Butikkinfo) is empty. */
export const SHOP_DEFAULTS = {
  name: "Hjerterom i Bergen",
  address: "Steinestøvegen 283, 5131 Bergen",
  phone: "920 79 960",
  email: "kontakt@hjerteromibergen.org",
} as const;

/** Address for businesses that want to partner with or donate to Hjerterom. */
export const PARTNER_EMAIL = "samarbeid@hjerteromibergen.org";

/** Address for people who want to volunteer. */
export const VOLUNTEER_EMAIL = "frivillig@hjerteromibergen.org";

/** Partners named by Hjerterom (Oct 2026). */
export const PARTNERS = [
  "Meny",
  "Kiwi",
  "Prix",
  "Coop",
  "Musti",
  "Gigaboks",
  "Matsentralen",
  "Europris",
  "Sparkjøp",
  "Flügger Farge",
  "SpareBank 1 Sognefjorden",
  "Loppe",
] as const;

/** Sanity values win; empty fields fall back to SHOP_DEFAULTS. */
export function withDefaults(s: SiteSettings | null): SiteSettings {
  return {
    ...s,
    address: s?.address || SHOP_DEFAULTS.address,
    phone: s?.phone || SHOP_DEFAULTS.phone,
    email: s?.email || SHOP_DEFAULTS.email,
  };
}

export const mapsLink = (address: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
export const mapsEmbed = (address: string) =>
  `https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`;
