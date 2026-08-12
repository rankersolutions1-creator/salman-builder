import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/api-auth";
import { db } from "@/db";
import { properties, propertyImages } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAdmin();
    const { id } = await params;
    const pid = Number(id);
    if (!pid) return NextResponse.json({ error: "Invalid id" }, { status: 400 });

    const form = await request.formData().catch(() => null);
    const contentType = request.headers.get("content-type") || "";

    let data: Record<string, unknown> = {};
    if (contentType.includes("application/json")) {
      const body = await request.json();
      data = { ...body };
    } else if (form) {
      form.forEach((value, key) => {
        data[key] = value;
      });
    }

    const patch: Record<string, unknown> = {};
    const keys = [
      "name", "slug", "price", "city", "area", "address", "marla", "coveredArea",
      "bedrooms", "bathrooms", "kitchen", "garage", "floors", "parking",
      "description", "featuredImage", "status",
    ];
    for (const k of keys) {
      if (data[k] !== undefined) patch[k] = data[k];
    }
    if (data.featured !== undefined) patch.featured = data.featured === true || data.featured === "true";
    if (data.electricity !== undefined) patch.electricity = data.electricity === true || data.electricity === "true";
    if (data.gas !== undefined) patch.gas = data.gas === true || data.gas === "true";
    if (data.water !== undefined) patch.water = data.water === true || data.water === "true";
    if (data.features !== undefined) {
      patch.features = Array.isArray(data.features)
        ? data.features
        : String(data.features).split("\n").map((f) => f.trim()).filter(Boolean);
    }

    if (Object.keys(patch).length) {
      await db.update(properties).set(patch).where(eq(properties.id, pid));
    }

    // If images provided as imageURLs or replace order
    if (data.reorder !== undefined || data.imageURLs !== undefined) {
      // handled by separate endpoint
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    const message = err instanceof Error && err.message === "Unauthorized" ? "Unauthorized" : "Server error";
    return NextResponse.json(
      { error: message },
      { status: message === "Unauthorized" ? 401 : 500 }
    );
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAdmin();
    const { id } = await params;
    const pid = Number(id);
    if (!pid) return NextResponse.json({ error: "Invalid id" }, { status: 400 });

    await db.delete(propertyImages).where(eq(propertyImages.propertyId, pid));
    await db.delete(properties).where(eq(properties.id, pid));
    return NextResponse.json({ ok: true });
  } catch (err) {
    const message = err instanceof Error && err.message === "Unauthorized" ? "Unauthorized" : "Server error";
    return NextResponse.json(
      { error: message },
      { status: message === "Unauthorized" ? 401 : 500 }
    );
  }
}
