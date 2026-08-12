import { db } from "@/db";
import { properties, propertyImages, propertyInquiries } from "@/db/schema";
import { eq, desc, asc, and, or, like, ilike, sql } from "drizzle-orm";

export async function getPropertyBySlug(slug: string) {
  const props = await db.select().from(properties).where(eq(properties.slug, slug));
  if (!props.length) return null;
  const property = props[0];
  const images = await db
    .select()
    .from(propertyImages)
    .where(eq(propertyImages.propertyId, property.id))
    .orderBy(asc(propertyImages.sortOrder));
  return { ...property, images };
}

export async function getPropertyById(id: number) {
  const props = await db.select().from(properties).where(eq(properties.id, id));
  return props[0] || null;
}

export async function getAllProperties() {
  return db.select().from(properties).orderBy(desc(properties.createdAt));
}

export async function getRelatedProperties(currentId: number, city?: string | null, limit = 4) {
  if (city) {
    return db
      .select()
      .from(properties)
      .where(and(eq(properties.city, city), sql`${properties.id} != ${currentId}`))
      .limit(limit);
  }
  return db
    .select()
    .from(properties)
    .where(sql`${properties.id} != ${currentId}`)
    .limit(limit);
}

export async function getFeaturedProperties(limit = 8) {
  return db
    .select()
    .from(properties)
    .where(eq(properties.featured, true))
    .orderBy(desc(properties.createdAt))
    .limit(limit);
}

export async function getLatestProperties(limit = 6) {
  return db.select().from(properties).orderBy(desc(properties.createdAt)).limit(limit);
}

export async function getDistinctCities() {
  const rows = await db
    .selectDistinct({ city: properties.city })
    .from(properties);
  return rows.map((r) => r.city).filter(Boolean).sort();
}

export async function getDistinctPetcities() {
  return getDistinctCities();
}

export async function getStats() {
  const all = (await db.select().from(properties)).length;
  const avail = (await db
    .select()
    .from(properties)
    .where(eq(properties.status, "available"))).length;
  const sold = (await db
    .select()
    .from(properties)
    .where(eq(properties.status, "sold"))).length;
  const featured = (await db
    .select()
    .from(properties)
    .where(eq(properties.featured, true))).length;
  const inquiries = (await db.select().from(propertyInquiries)).length;
  return { total: all, available: avail, sold, featured, inquiries };
}
