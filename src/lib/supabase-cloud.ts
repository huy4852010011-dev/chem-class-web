"use client";

/**
 * Browser-safe Cloud sync helper.
 * All database traffic goes strictly through Next.js Server API routes
 * (`/api/student/progress` and `/api/shared-state`) — NO Supabase secrets or
 * direct table queries ever run from the client browser.
 */

export type SharedStateKey =
  | "custom_exercises"
  | "announcements"
  | "lesson_links"
  | "submissions"
  | "attendance"
  | "tuition";

export function isSupabaseConfigured(): boolean {
  return typeof window !== "undefined";
}

export async function fetchCloudProgress<T>(
  _email?: string
): Promise<T | null> {
  if (typeof window === "undefined") return null;
  try {
    const res = await fetch("/api/student/progress", {
      method: "GET",
      credentials: "include",
      cache: "no-store",
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { ok?: boolean; state?: T | null };
    return data.ok && data.state ? data.state : null;
  } catch {
    return null;
  }
}

export async function saveCloudProgress<T>(
  _email: string,
  state: T
): Promise<boolean> {
  if (typeof window === "undefined") return false;
  try {
    const res = await fetch("/api/student/progress", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ state }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function fetchSharedState<T>(
  key: SharedStateKey
): Promise<T | null> {
  if (typeof window === "undefined") return null;
  try {
    const res = await fetch(
      `/api/shared-state?key=${encodeURIComponent(key)}`,
      {
        method: "GET",
        credentials: "include",
        cache: "no-store",
      }
    );
    if (!res.ok) return null;
    const data = (await res.json()) as { ok?: boolean; payload?: T | null };
    return data.ok ? (data.payload ?? null) : null;
  } catch {
    return null;
  }
}

export async function saveSharedState<T>(
  key: SharedStateKey,
  payload: T
): Promise<boolean> {
  if (typeof window === "undefined") return false;
  try {
    const res = await fetch("/api/shared-state", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ action: "set_key", key, payload }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function submitExerciseToCloud(
  submission: Record<string, unknown>
): Promise<{ ok: boolean; submission?: Record<string, unknown> }> {
  if (typeof window === "undefined") return { ok: false };
  try {
    const res = await fetch("/api/shared-state", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ action: "submit_exercise", submission }),
    });
    if (!res.ok) return { ok: false };
    const data = (await res.json()) as {
      ok?: boolean;
      submission?: Record<string, unknown>;
    };
    return { ok: Boolean(data.ok), submission: data.submission };
  } catch {
    return { ok: false };
  }
}
