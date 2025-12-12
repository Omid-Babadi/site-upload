import crypto from "crypto";
import argon2 from "argon2";
import { SignJWT } from "jose";

export function generateTokenString() {
  return crypto.randomBytes(32).toString("hex");
}

export async function hashToken(token: string) {
  return argon2.hash(token);
}

export async function verifyToken(hash: string, token: string) {
  try {
    return await argon2.verify(hash, token);
  } catch {
    return false;
  }
}

export async function createSessionJwt(payload: object) {
  const secret = new TextEncoder().encode(process.env.JWT_SECRET!);
  return new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(secret);
}
