import { NextResponse } from "next/server";
import { db } from "@/db";
import { contactInquiries } from "@/db/schema";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = String(body.name || "").trim().slice(0, 120);
    const phone = String(body.phone || "").trim().slice(0, 40);
    const email = String(body.email || "").trim().slice(0, 120);
    const message = String(body.message || "").trim().slice(0, 2000);

    if (!name || !phone || !message) {
      return NextResponse.json(
        { error: "Name, phone and message are required." },
        { status: 400 }
      );
    }

    await db.insert(contactInquiries).values({
      name,
      phone,
      email,
      message,
    });

    return NextResponse.json({ message: "Thank you! We will contact you soon." });
  } catch {
    return NextResponse.json({ error: "Something went wrong." }, { status: 500 });
  }
}
