import type { NextRequest } from "next/server";
import {
  PublicAccountRecord,
  RawAccountRow,
  sanitizePublicAccount,
  SESSION_COOKIE_NAME,
  verifySessionToken,
} from "./server-security";

function getSupabaseUrl(): string {
  return (
    process.env.SUPABASE_URL ||
    process.env.NEXT_PUBLIC_SUPABASE_URL ||
    ""
  ).replace(/\/+$/, "");
}

function getSupabaseKey(): string {
  return (
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    ""
  );
}

export function isServiceRoleConfigured(): boolean {
  return Boolean(getSupabaseUrl() && process.env.SUPABASE_SERVICE_ROLE_KEY);
}

export function getSecurityMode(): "hardened" | "transition" {
  return isServiceRoleConfigured() ? "hardened" : "transition";
}

export function isServerSupabaseConfigured(): boolean {
  return Boolean(getSupabaseUrl() && getSupabaseKey());
}

function dbHeaders(extra?: Record<string, string>): HeadersInit {
  const key = getSupabaseKey();
  return {
    apikey: key,
    Authorization: `Bearer ${key}`,
    "Content-Type": "application/json",
    ...(extra || {}),
  };
}

export async function dbFindAccountByEmail(
  email: string
): Promise<RawAccountRow | null> {
  if (!isServerSupabaseConfigured()) return null;
  const clean = email.trim().toLowerCase();
  const res = await fetch(
    `${getSupabaseUrl()}/rest/v1/class_accounts?email=eq.${encodeURIComponent(clean)}&select=id,name,email,password,role,assigned_grade,created_at,password_changed_by_student&limit=1`,
    { headers: dbHeaders(), cache: "no-store" }
  );
  if (!res.ok) {
    throw new Error(`Supabase query failed (${res.status})`);
  }
  const rows = (await res.json()) as RawAccountRow[];
  return Array.isArray(rows) && rows.length > 0 ? rows[0] : null;
}

export async function dbFindAccountById(
  id: string
): Promise<RawAccountRow | null> {
  if (!isServerSupabaseConfigured()) return null;
  const res = await fetch(
    `${getSupabaseUrl()}/rest/v1/class_accounts?id=eq.${encodeURIComponent(id)}&select=id,name,email,password,role,assigned_grade,created_at,password_changed_by_student&limit=1`,
    { headers: dbHeaders(), cache: "no-store" }
  );
  if (!res.ok) {
    throw new Error(`Supabase query failed (${res.status})`);
  }
  const rows = (await res.json()) as RawAccountRow[];
  return Array.isArray(rows) && rows.length > 0 ? rows[0] : null;
}

export async function dbListPublicAccounts(): Promise<PublicAccountRecord[]> {
  if (!isServerSupabaseConfigured()) return [];
  const res = await fetch(
    `${getSupabaseUrl()}/rest/v1/class_accounts?select=id,name,email,role,assigned_grade,created_at,password_changed_by_student&order=created_at.asc`,
    { headers: dbHeaders(), cache: "no-store" }
  );
  if (!res.ok) {
    throw new Error(`Supabase list accounts failed (${res.status})`);
  }
  const rows = (await res.json()) as RawAccountRow[];
  if (!Array.isArray(rows)) return [];
  return rows.map(sanitizePublicAccount);
}

export async function dbInsertAccount(
  row: RawAccountRow & { password: string }
): Promise<PublicAccountRecord> {
  const res = await fetch(`${getSupabaseUrl()}/rest/v1/class_accounts`, {
    method: "POST",
    headers: dbHeaders({ Prefer: "return=representation" }),
    body: JSON.stringify({
      id: row.id,
      name: row.name,
      email: row.email.trim().toLowerCase(),
      password: row.password,
      role: row.role,
      assigned_grade: row.assigned_grade,
      created_at: row.created_at,
      password_changed_by_student: Boolean(row.password_changed_by_student),
    }),
    cache: "no-store",
  });
  if (!res.ok) {
    const errText = await res.text().catch(() => "");
    throw new Error(
      `Supabase insert account failed (${res.status}): ${errText}`
    );
  }
  const data = (await res.json()) as RawAccountRow[];
  return sanitizePublicAccount(data[0] || row);
}

export async function dbUpdateAccountById(
  id: string,
  patch: Partial<{
    name: string;
    password: string;
    assigned_grade: number;
    password_changed_by_student: boolean;
  }>
): Promise<PublicAccountRecord | null> {
  const res = await fetch(
    `${getSupabaseUrl()}/rest/v1/class_accounts?id=eq.${encodeURIComponent(id)}`,
    {
      method: "PATCH",
      headers: dbHeaders({ Prefer: "return=representation" }),
      body: JSON.stringify(patch),
      cache: "no-store",
    }
  );
  if (!res.ok) {
    const errText = await res.text().catch(() => "");
    throw new Error(
      `Supabase update account failed (${res.status}): ${errText}`
    );
  }
  const data = (await res.json()) as RawAccountRow[];
  return Array.isArray(data) && data.length > 0
    ? sanitizePublicAccount(data[0])
    : null;
}

export async function dbDeleteAccount(
  id: string,
  email?: string | null
): Promise<number> {
  let deleted = 0;
  if (id) {
    const resById = await fetch(
      `${getSupabaseUrl()}/rest/v1/class_accounts?id=eq.${encodeURIComponent(id)}`,
      {
        method: "DELETE",
        headers: dbHeaders({ Prefer: "return=representation" }),
        cache: "no-store",
      }
    );
    if (!resById.ok) {
      throw new Error(`Supabase delete account failed (${resById.status})`);
    }
    const rows = (await resById.json()) as RawAccountRow[];
    if (Array.isArray(rows)) deleted += rows.length;
  }

  if (email && email.trim()) {
    const cleanEmail = email.trim().toLowerCase();
    const resByEmail = await fetch(
      `${getSupabaseUrl()}/rest/v1/class_accounts?email=eq.${encodeURIComponent(cleanEmail)}`,
      {
        method: "DELETE",
        headers: dbHeaders({ Prefer: "return=representation" }),
        cache: "no-store",
      }
    );
    if (!resByEmail.ok) {
      throw new Error(
        `Supabase delete account by email failed (${resByEmail.status})`
      );
    }
    const rows = (await resByEmail.json()) as RawAccountRow[];
    if (Array.isArray(rows)) deleted += rows.length;
  }
  return deleted;
}

export async function dbGetProgress<T = Record<string, unknown>>(
  email: string
): Promise<T | null> {
  if (!isServerSupabaseConfigured()) return null;
  const clean = email.trim().toLowerCase();
  const res = await fetch(
    `${getSupabaseUrl()}/rest/v1/student_progress?email=eq.${encodeURIComponent(clean)}&select=state&limit=1`,
    { headers: dbHeaders(), cache: "no-store" }
  );
  if (!res.ok) return null;
  const rows = (await res.json()) as { state?: T }[];
  if (!Array.isArray(rows) || rows.length === 0 || !rows[0]?.state) return null;
  return rows[0].state;
}

export async function dbSaveProgress<T = Record<string, unknown>>(
  email: string,
  state: T
): Promise<void> {
  if (!isServerSupabaseConfigured()) return;
  const clean = email.trim().toLowerCase();
  const res = await fetch(
    `${getSupabaseUrl()}/rest/v1/student_progress?on_conflict=email`,
    {
      method: "POST",
      headers: dbHeaders({
        Prefer: "resolution=merge-duplicates,return=minimal",
      }),
      body: JSON.stringify({
        email: clean,
        state,
        updated_at: new Date().toISOString(),
      }),
      cache: "no-store",
    }
  );
  if (!res.ok) {
    throw new Error(`Supabase save progress failed (${res.status})`);
  }
}

export async function dbListAllProgress(): Promise<
  Record<string, Record<string, unknown>>
> {
  if (!isServerSupabaseConfigured()) return {};
  const res = await fetch(
    `${getSupabaseUrl()}/rest/v1/student_progress?select=email,state`,
    { headers: dbHeaders(), cache: "no-store" }
  );
  if (!res.ok) return {};
  const rows = (await res.json()) as {
    email: string;
    state?: Record<string, unknown>;
  }[];
  if (!Array.isArray(rows)) return {};
  const map: Record<string, Record<string, unknown>> = {};
  for (const r of rows) {
    if (r.email && r.state) {
      map[r.email.trim().toLowerCase()] = r.state;
    }
  }
  return map;
}

export async function dbGetSharedState<T = unknown>(
  key: string
): Promise<T | null> {
  if (!isServerSupabaseConfigured()) return null;
  const res = await fetch(
    `${getSupabaseUrl()}/rest/v1/class_shared_state?key=eq.${encodeURIComponent(key)}&select=payload&limit=1`,
    { headers: dbHeaders(), cache: "no-store" }
  );
  if (!res.ok) return null;
  const rows = (await res.json()) as { payload?: T }[];
  if (!Array.isArray(rows) || rows.length === 0) return null;
  return (rows[0]?.payload as T) ?? null;
}

export async function dbSaveSharedState<T = unknown>(
  key: string,
  payload: T
): Promise<void> {
  if (!isServerSupabaseConfigured()) return;
  const res = await fetch(
    `${getSupabaseUrl()}/rest/v1/class_shared_state?on_conflict=key`,
    {
      method: "POST",
      headers: dbHeaders({
        Prefer: "resolution=merge-duplicates,return=minimal",
      }),
      body: JSON.stringify({
        key,
        payload,
        updated_at: new Date().toISOString(),
      }),
      cache: "no-store",
    }
  );
  if (!res.ok) {
    throw new Error(`Supabase save shared state failed (${res.status})`);
  }
}

/**
 * Verifies the signed HttpOnly session cookie AND checks live against Supabase
 * `class_accounts`. If the account was deleted by the teacher, returns null immediately.
 */
export async function getVerifiedServerSession(
  req: NextRequest
): Promise<PublicAccountRecord | null> {
  const token = req.cookies.get(SESSION_COOKIE_NAME)?.value;
  const payload = verifySessionToken(token);
  if (!payload) return null;

  try {
    const row = await dbFindAccountByEmail(payload.email);
    if (!row) return null;
    if (row.role !== payload.role) return null;
    return sanitizePublicAccount(row);
  } catch {
    return null;
  }
}
