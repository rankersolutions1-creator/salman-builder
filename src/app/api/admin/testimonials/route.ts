import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/api-auth";
import { db } from "@/db";
import { testimonials } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function GET() {
  try {
    await requireAdmin();
    const rows = await db.select().from(testimonials);
    return NextResponse.json({ testimonials: rows });
  } catch (err) {
    const u = err instanceof Error && err.message === "Unauthorized";
    return NextResponse.json({ error: u ? "Unauthorized" : "Server error" }, { status: u ? 401 : 500 });
  }
}

export async function POST(request: Request) {
  try {
    await requireAdmin();
    const body = await request.json();
    const name = String(body.name || "").trim();
    const content = String(body.content || "").trim();
    if (!name || !content)
      return NextResponse.json({ error: "Name and content required" }, { status: 400 });
    const [row] = await db
      .insert(testimonials)
      .values({
        name,
        content,
        role: String(body.role || ""),
        rating: Math.min(5, Math.max(1, Number(body.rating) || 5)),
        image: String(body.image || ""),
        sortOrder: Number(body.sortOrder ?? 0) || 0,
      })
      .returning();
    return NextResponse.json({ ok: true, testimonial: row });
  } catch (err) {
    const u = err instanceof Error && err.message === "Unauthorized";
    return NextResponse.json({ error: u ? "Unauthorized" : "Server error" }, { status: u ? 401 : 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    await requireAdmin();
    const { searchParams } = new URL(request.url);
    const id = Number(searchParams.get("id"));
    if (!id) return NextResponse.json({ error: "Invalid id" }, { status: 400 });
    await db.delete(testimonials).where(eq(testimonials.id, id));
    return NextResponse.json({ ok: true });
  } catch (err) {
    const u = err instanceof Error && err.message === "Unauthorized";
    return NextResponse.json({ error: u ? "Unauthorized" : "Server error" }, { status: u ? 401 : 500 });
  }
}
