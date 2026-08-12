import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { db } from "@/db";
import { admins } from "@/db/schema";
import { eq } from "drizzle-orm";

const SECRET = new TextEncoder().encode(
  process.env.ADMIN_JWT_SECRET || "salman-builders-dev-secret-change-me"
);
const COOKIE = "sb_admin_token";
const MAX_AGE = 60 * 60 * 24; // 1 day

export async function createSession(adminId: number, name: string, email: string) {
  const token = await new SignJWT({ adminId, name, email })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("1d")
    .sign(SECRET);
  const store = await cookies();
  store.set(COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: MAX_AGE,
  });
}

export async function destroySession() {
  const store = await cookies();
  store.delete(COOKIE);
}

export async function getSession(): Promise<{ adminId: number; name: string; email: string } | null> {
  const store = await cookies();
  const token = store.get(COOKIE)?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, SECRET);
    return {
      adminId: payload.adminId as number,
      name: payload.name as string,
      email: payload.email as string,
    };
  } catch {
    return null;
  }
}

export async function isAdmin(): Promise<boolean> {
  return (await getSession()) !== null;
}

export async function getAdminByEmail(email: string) {
  const rows = await db.select().from(admins).where(eq(admins.email, email));
  return rows[0] || null;
}
