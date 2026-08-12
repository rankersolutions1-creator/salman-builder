import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/api-auth";
import { db } from "@/db";
import { services } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function GET() {
  try {
    await requireAdmin();
    const rows = await db.select().from(services);
    return NextResponse.json({ services: rows });
  } catch (err) {
    const u = err instanceof Error && err.message === "Unauthorized";
    return NextResponse.json({ error: u ? "Unauthorized" : "Server error" }, { status: u ? 401 : 500 });
  }
}

export async function POST(request: Request) {
  try {
    await requireAdmin();
    const body = await request.json();
    const title = String(body.title || "").trim();
    if (!title) return NextResponse.json({ error: "Title required" }, { status: 400 });
    const [row] = await db
      .insert(services)
      .values({
        title,
        description: String(body.description || ""),
        icon: String(body.icon || "fa-handshake"),
        sortOrder: Number(body.sortOrder ?? 0) || 0,
      })
      .returning();
    return NextResponse.json({ ok: true, service: row });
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
    await db.delete(services).where(eq(services.id, id));
    return NextResponse.json({ ok: true });
  } catch (err) {
    const u = err instanceof Error && err.message === "Unauthorized";
    return NextResponse.json({ error: u ? "Unauthorized" : "Server error" }, { status: u ? 401 : 500 });
  }
}
