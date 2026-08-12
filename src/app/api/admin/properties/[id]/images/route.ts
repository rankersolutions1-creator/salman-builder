import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/api-auth";
import { db } from "@/db";
import { propertyImages } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAdmin();
    const { id } = await params;
    const pid = Number(id);
    if (!pid) return NextResponse.json({ error: "Invalid id" }, { status: 400 });

    const body = await request.json();
    const path = String(body.path || "").trim();
    if (!path) return NextResponse.json({ error: "Image URL required" }, { status: 400 });

    const existing = await db
      .select()
      .from(propertyImages)
      .where(eq(propertyImages.propertyId, pid));
    const maxOrder = existing.reduce((m, r) => Math.max(m, r.sortOrder), -1);
    const [row] = await db
      .insert(propertyImages)
      .values({ propertyId: pid, path, sortOrder: maxOrder + 1 })
      .returning();

    return NextResponse.json({ ok: true, image: row });
  } catch (err) {
    const message = err instanceof Error && err.message === "Unauthorized" ? "Unauthorized" : "Server error";
    return NextResponse.json(
      { error: message },
      { status: message === "Unauthorized" ? 401 : 500 }
    );
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAdmin();
    const { id } = await params;
    const pid = Number(id);
    const { searchParams } = new URL(request.url);
    const imageId = Number(searchParams.get("id"));
    if (!pid || !imageId) return NextResponse.json({ error: "Invalid params" }, { status: 400 });

    await db.delete(propertyImages).where(eq(propertyImages.id, imageId));
    return NextResponse.json({ ok: true });
  } catch (err) {
    const message = err instanceof Error && err.message === "Unauthorized" ? "Unauthorized" : "Server error";
    return NextResponse.json({ error: message }, { status: message === "Unauthorized" ? 401 : 500 });
  }
}
