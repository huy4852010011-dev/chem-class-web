import crypto from "crypto";
import type { NextResponse } from "next/server";

export const SESSION_COOKIE_NAME = "lophoa_session";
export const SESSION_TTL_SHORT_SECONDS = 60 * 60 * 24; // 1 day
export const SESSION_TTL_REMEMBER_SECONDS = 60 * 60 * 24 * 90; // 90 days (1 học kỳ)
export const SESSION_TTL_SECONDS = SESSION_TTL_REMEMBER_SECONDS;

export type ServerRole = "teacher" | "student";

export interface PublicAccountRecord {
  id: string;
  name: string;
  email: string;
  role: ServerRole;
  assignedGrade: 10 | 11 | 12;
  createdAt: string;
  passwordChangedByStudent?: boolean;
}

export interface RawAccountRow {
  id: string;
  name: string;
  email: string;
  password?: string;
  role: ServerRole;
  assigned_grade: number;
  created_at: string;
  password_changed_by_student?: boolean;
}

export interface SessionTokenPayload {
  id: string;
  email: string;
  role: ServerRole;
  exp: number; // unix seconds
}

function getSessionSecret(): string {
  if (process.env.SESSION_SECRET && process.env.SESSION_SECRET.length >= 16) {
    return process.env.SESSION_SECRET;
  }
  const fallbackSeed =
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    "lophoa-dev-local-only-secret";
  return crypto
    .createHash("sha256")
    .update(`lophoa:${fallbackSeed}`)
    .digest("hex");
}

function safeEqualHexOrUtf8(a: string, b: string): boolean {
  const bufA = Buffer.from(a, "utf8");
  const bufB = Buffer.from(b, "utf8");
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

/**
 * Hash a plaintext password with random 16-byte salt using Node's built-in scrypt.
 * Format: scrypt$<saltHex>$<hashHex>
 */
export function hashPassword(plain: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(plain, salt, 64).toString("hex");
  return `scrypt$${salt}$${derived}`;
}

/**
 * Verify a password against stored value.
 * Supports:
 * 1) Modern scrypt$<salt>$<hash>
 * 2) Legacy plaintext (sets needsRehash=true so caller upgrades immediately on login)
 */
export function verifyPassword(
  plain: string,
  stored: string
): { valid: boolean; needsRehash: boolean } {
  if (!stored) return { valid: false, needsRehash: false };

  if (stored.startsWith("scrypt$")) {
    const parts = stored.split("$");
    if (parts.length !== 3) return { valid: false, needsRehash: false };
    const [, salt, expectedHex] = parts;
    if (!salt || !expectedHex) return { valid: false, needsRehash: false };
    try {
      const derived = crypto.scryptSync(plain, salt, 64);
      const expected = Buffer.from(expectedHex, "hex");
      if (derived.length !== expected.length) {
        return { valid: false, needsRehash: false };
      }
      return {
        valid: crypto.timingSafeEqual(derived, expected),
        needsRehash: false,
      };
    } catch {
      return { valid: false, needsRehash: false };
    }
  }

  // Legacy plaintext check via constant-time sha256 comparison
  const hPlain = crypto.createHash("sha256").update(plain).digest("hex");
  const hStored = crypto.createHash("sha256").update(stored).digest("hex");
  const valid = safeEqualHexOrUtf8(hPlain, hStored);
  return { valid, needsRehash: valid };
}

function base64UrlEncode(input: string): string {
  return Buffer.from(input, "utf8").toString("base64url");
}

function base64UrlDecode(input: string): string {
  return Buffer.from(input, "base64url").toString("utf8");
}

function signHmac(data: string): string {
  return crypto
    .createHmac("sha256", getSessionSecret())
    .update(data)
    .digest("base64url");
}

export function signSessionToken(
  input: {
    id: string;
    email: string;
    role: ServerRole;
  },
  ttlSeconds = SESSION_TTL_REMEMBER_SECONDS
): string {
  const payload: SessionTokenPayload = {
    id: input.id,
    email: input.email.trim().toLowerCase(),
    role: input.role,
    exp: Math.floor(Date.now() / 1000) + ttlSeconds,
  };
  const encoded = base64UrlEncode(JSON.stringify(payload));
  const sig = signHmac(encoded);
  return `${encoded}.${sig}`;
}

export function verifySessionToken(
  token: string | undefined | null
): SessionTokenPayload | null {
  if (!token || typeof token !== "string") return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [encoded, sig] = parts;
  if (!encoded || !sig) return null;

  const expectedSig = signHmac(encoded);
  if (!safeEqualHexOrUtf8(sig, expectedSig)) return null;

  try {
    const payload = JSON.parse(base64UrlDecode(encoded)) as SessionTokenPayload;
    if (
      !payload ||
      typeof payload.email !== "string" ||
      typeof payload.id !== "string" ||
      (payload.role !== "teacher" && payload.role !== "student") ||
      typeof payload.exp !== "number"
    ) {
      return null;
    }
    if (payload.exp <= Math.floor(Date.now() / 1000)) {
      return null;
    }
    return payload;
  } catch {
    return null;
  }
}

export function setSessionCookie(
  res: NextResponse,
  input: { id: string; email: string; role: ServerRole },
  rememberMe = true
) {
  const ttl = rememberMe
    ? SESSION_TTL_REMEMBER_SECONDS
    : SESSION_TTL_SHORT_SECONDS;
  const token = signSessionToken(input, ttl);
  res.cookies.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: ttl,
  });
}

export function clearSessionCookie(res: NextResponse) {
  res.cookies.set(SESSION_COOKIE_NAME, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
}

export function sanitizePublicAccount(row: RawAccountRow): PublicAccountRecord {
  const grade: 10 | 11 | 12 =
    row.assigned_grade === 11 ? 11 : row.assigned_grade === 12 ? 12 : 10;
  return {
    id: row.id,
    name: row.name,
    email: row.email.trim().toLowerCase(),
    role: row.role === "teacher" ? "teacher" : "student",
    assignedGrade: grade,
    createdAt: row.created_at || new Date().toISOString().slice(0, 10),
    passwordChangedByStudent: Boolean(row.password_changed_by_student),
  };
}

// Lightweight in-memory login rate limiter (max 15 failures per 10 min per ip:email)
interface RateBucket {
  count: number;
  resetAt: number;
}
const loginAttempts = new Map<string, RateBucket>();
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_FAILURES = 15;

export function checkLoginRateLimit(key: string): {
  allowed: boolean;
  retryAfterSeconds: number;
} {
  const now = Date.now();
  const bucket = loginAttempts.get(key);
  if (!bucket || bucket.resetAt <= now) {
    return { allowed: true, retryAfterSeconds: 0 };
  }
  if (bucket.count >= RATE_MAX_FAILURES) {
    return {
      allowed: false,
      retryAfterSeconds: Math.max(1, Math.ceil((bucket.resetAt - now) / 1000)),
    };
  }
  return { allowed: true, retryAfterSeconds: 0 };
}

export function recordLoginFailure(key: string) {
  const now = Date.now();
  const bucket = loginAttempts.get(key);
  if (!bucket || bucket.resetAt <= now) {
    loginAttempts.set(key, { count: 1, resetAt: now + RATE_WINDOW_MS });
  } else {
    bucket.count += 1;
    loginAttempts.set(key, bucket);
  }
}

export function clearLoginFailures(key: string) {
  loginAttempts.delete(key);
}
