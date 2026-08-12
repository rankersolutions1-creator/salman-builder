import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/api-auth";
import { db } from "@/db";
import { about } from "@/db/schema";
import { eq } from "drizzle-orm";

function toArray(raw: unknown): string[] {
  if (Array.isArray(raw)) return raw.map((r) => String(r).trim()).filter(Boolean);
  if (typeof raw === "string")
    return raw.split("\n").map((r) => r.trim()).filter(Boolean);
  return [];
}

export async function POST(request: Request) {
  try {
    await requireAdmin();
    const body = await request.json();
    const rows = await db.select().from(about).limit(1);

    const values = {
      intro: String(body.intro || ""),
      mission: String(body.mission || ""),
      vision: String(body.vision || ""),
      experience: String(body.experience || ""),
      services: toArray(body.services),
      whyChooseUs: toArray(body.whyChooseUs),
      image: String(body.image || ""),
      updatedAt: new Date(),
    };

    if (rows.length) {
      await db.update(about).set(values).where(eq(about.id, rows[0].id));
    } else {
      await db.insert(about).values(values);
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    const u = err instanceof Error && err.message === "Unauthorized";
    return NextResponse.json(
      { error: u ? "Unauthorized" : "Server error" },
      { status: u ? 401 : 500 }
    );
  }
}
