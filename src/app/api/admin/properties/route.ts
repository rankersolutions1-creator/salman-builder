import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/api-auth";
import { db } from "@/db";
import { properties, propertyImages } from "@/db/schema";
import { slugify } from "@/lib/utils";
import { eq } from "drizzle-orm";

function boolVal(v: unknown): boolean {
  return v === true || v === "true" || v === "on" || v === 1;
}

function num(s: unknown, def = 0): number {
  const n = Number(s ?? def);
  return isNaN(n) ? def : n;
}

function str(s: unknown, def = ""): string {
  return String(s ?? def).trim();
}

function cleanFeatures(raw: unknown): string[] {
  if (Array.isArray(raw)) {
    return raw
      .map((f) => String(f).trim())
      .filter(Boolean)
      .slice(0, 100);
  }
  if (typeof raw === "string") {
    return raw
      .split("\n")
      .map((f) => f.trim())
      .filter(Boolean)
      .slice(0, 100);
  }
  return [];
}

export async function POST(request: Request) {
  try {
    await requireAdmin();
    const form = await request.formData();

    const name = str(form.get("name"), "New Property");
    let slug = str(form.get("slug"));
    if (!slug) slug = slugify(name);
    if (!slug) slug = `property-${Date.now()}`;

    // ensure slug unique
    const existing = await db.select().from(properties).where(eq(properties.slug, slug));
    if (existing.length) {
      slug = `${slug}-${Date.now().toString().slice(-6)}`;
    }

    const featuredImage = str(form.get("featuredImage"));
    const city = str(form.get("city"));
    const area = str(form.get("area"));
    const address = str(form.get("address"));
    // imageURLs: comma separated additional images (URLs)
    const imageURLs = str(form.get("imageURLs"))
      .split(",")
      .map((u) => u.trim())
      .filter(Boolean);

    const [prop] = await db
      .insert(properties)
      .values({
        name,
        slug,
        price: str(form.get("price"), "0"),
        city,
        area,
        address,
        marla: str(form.get("marla"), "0"),
        coveredArea: str(form.get("coveredArea"), "0"),
        bedrooms: num(form.get("bedrooms")),
        bathrooms: num(form.get("bathrooms")),
        kitchen: num(form.get("kitchen")),
        garage: num(form.get("garage")),
        floors: num(form.get("floors"), 1),
        parking: num(form.get("parking")),
        electricity: boolVal(form.get("electricity")),
        gas: boolVal(form.get("gas")),
        water: boolVal(form.get("water")),
        description: str(form.get("description")),
        featuredImage,
        features: cleanFeatures(form.get("features")),
        featured: boolVal(form.get("featured")),
        status: form.get("status") === "sold" ? "sold" : "available",
      })
      .returning();

    // save images
    const allImages = [featuredImage].filter(Boolean).concat(imageURLs);
    await db.insert(propertyImages).values(
      allImages.map((path, i) => ({ propertyId: prop.id, path, sortOrder: i }))
    );

    return NextResponse.json({ ok: true, id: prop.id, slug: prop.slug });
  } catch (err) {
    const message = err instanceof Error && err.message === "Unauthorized" ? "Unauthorized" : "Server error";
    const status = message === "Unauthorized" ? 401 : 500;
    return NextResponse.json({ error: message }, { status });
  }
}
