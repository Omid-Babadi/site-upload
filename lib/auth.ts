import crypto from "crypto";
import argon2 from "argon2";
import { SignJWT } from "jose";


import { jwtVerify, JWTPayload } from 'jose';

interface AuthPayload extends JWTPayload {
  id: string;
  role: string;
  onboardingCompleted: boolean;
}

export async function verifyAuth(token: string): Promise<AuthPayload | null> {
  try {
    const { payload } = await jwtVerify(
      token,
      new TextEncoder().encode(process.env.JWT_SESSION_SECRET!)
    );
    
    return payload as AuthPayload;
  } catch (error) {
    console.error('Auth verification error:', error);
    return null;
  }
}

export function getTokenFromRequest(request: Request): string | null {
  const authHeader = request.headers.get('authorization');
  if (authHeader && authHeader.startsWith('Bearer ')) {
    return authHeader.substring(7);
  }
  return null;
}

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
