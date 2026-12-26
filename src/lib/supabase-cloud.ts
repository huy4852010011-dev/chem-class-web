"use client";

import type { AccountRecord } from "./auth-accounts";

const SUPABASE_URL = (process.env.NEXT_PUBLIC_SUPABASE_URL || "").replace(/\/+$/, "");
const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

export function isSupabaseConfigured(): boolean {
  return Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);
}

function headers(extra?: Record<string, string>): HeadersInit {
  return {
    apikey: SUPABASE_ANON_KEY,
    Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
    "Content-Type": "application/json",
    ...(extra || {}),
  };
}

interface CloudAccountRow {
  id: string;
  name: string;
  email: string;
  password: string;
  role: "teacher" | "student";
  assigned_grade: number;
  created_at: string;
  password_changed_by_student?: boolean;
}

function rowToAccount(r: CloudAccountRow): AccountRecord {
  const grade = r.assigned_grade === 11 ? 11 : r.assigned_grade === 12 ? 12 : 10;
  return {
    id: r.id,
    name: r.name,
    email: r.email.toLowerCase(),
    password: r.password,
    role: r.role === "teacher" ? "teacher" : "student",
    assignedGrade: grade,
    createdAt: r.created_at || new Date().toISOString().slice(0, 10),
    passwordChangedByStudent: Boolean(r.password_changed_by_student),
  };
}

function accountToRow(a: AccountRecord): CloudAccountRow {
  return {
    id: a.id,
    name: a.name,
    email: a.email.trim().toLowerCase(),
    password: a.password,
    role: a.role,
    assigned_grade: a.assignedGrade,
    created_at: a.createdAt,
    password_changed_by_student: Boolean(a.passwordChangedByStudent),
  };
}

export async function fetchCloudAccounts(): Promise<AccountRecord[] | null> {
  if (!isSupabaseConfigured()) return null;
  try {
    const res = await fetch(
      `${SUPABASE_URL}/rest/v1/class_accounts?select=*&order=created_at.asc`,
      { headers: headers(), cache: "no-store" }
    );
    if (!res.ok) return null;
    const rows = (await res.json()) as CloudAccountRow[];
    if (!Array.isArray(rows)) return null;
    return rows.map(rowToAccount);
  } catch {
    return null;
  }
}

export async function upsertCloudAccount(account: AccountRecord): Promise<boolean> {
  if (!isSupabaseConfigured()) return false;
  try {
    const res = await fetch(
      `${SUPABASE_URL}/rest/v1/class_accounts?on_conflict=email`,
      {
        method: "POST",
        headers: headers({
          Prefer: "resolution=merge-duplicates,return=minimal",
        }),
        body: JSON.stringify(accountToRow(account)),
      }
    );
    return res.ok;
  } catch {
    return false;
  }
}

export async function deleteCloudAccount(id: string): Promise<boolean> {
  if (!isSupabaseConfigured()) return false;
  try {
    const res = await fetch(
      `${SUPABASE_URL}/rest/v1/class_accounts?id=eq.${encodeURIComponent(id)}`,
      {
        method: "DELETE",
        headers: headers(),
      }
    );
    return res.ok;
  } catch {
    return false;
  }
}

export async function fetchCloudProgress<T>(email: string): Promise<T | null> {
  if (!isSupabaseConfigured() || !email) return null;
  try {
    const clean = email.trim().toLowerCase();
    const res = await fetch(
      `${SUPABASE_URL}/rest/v1/student_progress?email=eq.${encodeURIComponent(clean)}&select=state`,
      { headers: headers(), cache: "no-store" }
    );
    if (!res.ok) return null;
    const rows = (await res.json()) as { state?: T }[];
    if (!Array.isArray(rows) || rows.length === 0 || !rows[0]?.state) return null;
    return rows[0].state;
  } catch {
    return null;
  }
}

export async function saveCloudProgress<T>(email: string, state: T): Promise<boolean> {
  if (!isSupabaseConfigured() || !email) return false;
  try {
    const clean = email.trim().toLowerCase();
    const res = await fetch(
      `${SUPABASE_URL}/rest/v1/student_progress?on_conflict=email`,
      {
        method: "POST",
        headers: headers({
          Prefer: "resolution=merge-duplicates,return=minimal",
        }),
        body: JSON.stringify({
          email: clean,
          state,
          updated_at: new Date().toISOString(),
        }),
      }
    );
    return res.ok;
  } catch {
    return false;
  }
}
