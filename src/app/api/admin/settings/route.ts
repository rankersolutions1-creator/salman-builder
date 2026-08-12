import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/api-auth";
import { db } from "@/db";
import { websiteSettings } from "@/db/schema";
import { eq } from "drizzle-orm";

const ALLOWED = [
  "site_name", "company_name", "logo", "favicon", "hero_banner",
  "hero_heading", "hero_description", "phone", "whatsapp", "email",
  "office_address", "footer_text", "copyright", "google_map",
  "facebook", "instagram", "tiktok", "youtube",
  "seo_title", "seo_description", "seo_keywords",
  "cta_title", "cta_description",
];

export async function POST(request: Request) {
  try {
    await requireAdmin();
    const body = await request.json();
    let updated = 0;
    for (const key of ALLOWED) {
      if (body[key] === undefined) continue;
      const value = String(body[key]).trim();
      const existing = await db
        .select()
        .from(websiteSettings)
        .where(eq(websiteSettings.settingKey, key));
      if (existing.length) {
        await db
          .update(websiteSettings)
          .set({ settingValue: value })
          .where(eq(websiteSettings.settingKey, key));
      } else {
        await db.insert(websiteSettings).values({ settingKey: key, settingValue: value });
      }
      updated++;
    }
    return NextResponse.json({ ok: true, updated });
  } catch (err) {
    const u = err instanceof Error && err.message === "Unauthorized";
    return NextResponse.json(
      { error: u ? "Unauthorized" : "Server error" },
      { status: u ? 401 : 500 }
    );
  }
}
