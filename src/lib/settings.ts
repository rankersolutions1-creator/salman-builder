import { db } from "@/db";
import { websiteSettings } from "@/db/schema";
import { eq } from "drizzle-orm";

// Default settings applied when DB has no rows (e.g., build time / SSR cold).
const DEFAULTS: Record<string, string> = {
  site_name: "Salman Builders",
  company_name: "Salman Builders",
  hero_heading: "Find Your Dream Home",
  hero_description: "Buy • Sell • Build • Invest",
  hero_banner: "",
  phone: "+92 300 0000000",
  whatsapp: "923000000000",
  email: "info@salmanbuilders.com",
  office_address:
    "Main Boulevard, Gulberg III, Lahore, Punjab, Pakistan",
  footer_text: "Building dreams, one home at a time.",
  copyright: "© {year} Salman Builders. All Rights Reserved.",
  google_map: "",
  facebook: "#",
  instagram: "#",
  tiktok: "#",
  youtube: "#",
  seo_title: "Salman Builders | Buy, Sell, Build & Invest in Real Estate",
  seo_description:
    "Salman Builders offers premium houses, plots and construction services. Buy, sell, build and invest in real estate with confidence.",
  seo_keywords:
    "Salman Builders, real estate, houses, plots, property dealer, construction, Lahore, Pakistan",
  cta_title: "Book Your Dream Home Today",
  cta_description:
    "Contact Salman Builders now to explore our premium properties and construction services.",
};

export async function getSettings(): Promise<Record<string, string>> {
  const rows = await db.select().from(websiteSettings);
  const settings: Record<string, string> = { ...DEFAULTS };
  for (const row of rows) {
    settings[row.settingKey] = row.settingValue;
  }
  return settings;
}

export async function getAllSettingRows() {
  return db.select().from(websiteSettings);
}

export async function getSetting(key: string, fallback = "") {
  const rows = await db
    .select()
    .from(websiteSettings)
    .where(eq(websiteSettings.settingKey, key));
  return rows.length ? rows[0].settingValue : fallback;
}
