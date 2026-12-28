"use client";

export type AccountRole = "teacher" | "student";
export type SecurityMode = "hardened" | "transition";

export interface AccountRecord {
  id: string;
  name: string;
  email: string;
  /** Password is NEVER returned from server or persisted in localStorage. */
  password?: string;
  role: AccountRole;
  assignedGrade: 10 | 11 | 12;
  createdAt: string;
  passwordChangedByStudent?: boolean;
}

export interface ClassmateSummary {
  id: string;
  name: string;
  assignedGrade: 10 | 11 | 12;
  xp: number;
  doneCount: number;
  avatarUrl: string;
  handle: string;
}

// Legacy keys purged automatically to remove any old plaintext passwords from client browsers
const LEGACY_ACCOUNTS_STORAGE_KEY = "bloomistry_accounts_v1";
const LEGACY_ACTIVE_SESSION_KEY = "bloomistry_active_session_v1";

// New safe cache storing ONLY the current signed-in user's non-sensitive public profile
export const SESSION_PROFILE_KEY = "bloomistry_session_profile_v2";
export const AUTH_EVENT_NAME = "bloomistry:auth-updated";

function notifyAuthUpdated() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(AUTH_EVENT_NAME));
  }
}

export function purgeLegacyClientSecrets() {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(LEGACY_ACCOUNTS_STORAGE_KEY);
    window.localStorage.removeItem(LEGACY_ACTIVE_SESSION_KEY);
  } catch {
    // ignore
  }
}

function setCachedSession(account: AccountRecord | null) {
  if (typeof window === "undefined") return;
  purgeLegacyClientSecrets();
  try {
    const prevRaw = window.localStorage.getItem(SESSION_PROFILE_KEY);
    if (!account) {
      if (prevRaw !== null) {
        window.localStorage.removeItem(SESSION_PROFILE_KEY);
        notifyAuthUpdated();
      }
      return;
    }
    const safe: AccountRecord = {
      id: account.id,
      name: account.name,
      email: account.email.trim().toLowerCase(),
      role: account.role,
      assignedGrade: account.assignedGrade,
      createdAt: account.createdAt,
      passwordChangedByStudent: Boolean(account.passwordChangedByStudent),
    };
    const nextRaw = JSON.stringify(safe);
    if (prevRaw !== nextRaw) {
      window.localStorage.setItem(SESSION_PROFILE_KEY, nextRaw);
      notifyAuthUpdated();
    }
  } catch {
    // ignore
  }
}

/**
 * Returns cached public profile for immediate UI rendering (Navbar, Avatar).
 * Always pair protected routes with `verifySessionWithServer()`!
 */
export function getActiveSession(): AccountRecord | null {
  if (typeof window === "undefined") return null;
  purgeLegacyClientSecrets();
  try {
    const raw = window.localStorage.getItem(SESSION_PROFILE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as AccountRecord;
    if (!parsed || !parsed.email || !parsed.role) return null;
    return parsed;
  } catch {
    return null;
  }
}

/**
 * Verifies the HttpOnly signed session cookie against Supabase live.
 * If the account was deleted by the teacher or cookie is invalid, clears local cache immediately.
 */
export async function verifySessionWithServer(): Promise<{
  account: AccountRecord | null;
  securityMode: SecurityMode;
}> {
  if (typeof window === "undefined") {
    return { account: null, securityMode: "transition" };
  }
  purgeLegacyClientSecrets();
  try {
    const res = await fetch("/api/auth/me", {
      method: "GET",
      credentials: "include",
      cache: "no-store",
    });
    const data = (await res.json().catch(() => ({}))) as {
      authenticated?: boolean;
      account?: AccountRecord;
      securityMode?: SecurityMode;
    };
    const securityMode: SecurityMode =
      data.securityMode === "hardened" ? "hardened" : "transition";

    if (!res.ok || !data.authenticated || !data.account) {
      setCachedSession(null);
      return { account: null, securityMode };
    }
    setCachedSession(data.account);
    return { account: data.account, securityMode };
  } catch {
    // Network blip: keep existing cached profile without logging user out
    return { account: getActiveSession(), securityMode: "transition" };
  }
}

export async function authenticateAccountAsync(
  email: string,
  password: string,
  rememberMe = true
): Promise<
  | { ok: true; account: AccountRecord; securityMode: SecurityMode }
  | { ok: false; error: string }
> {
  try {
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ email, password, rememberMe }),
    });
    const data = (await res.json().catch(() => ({}))) as {
      ok?: boolean;
      account?: AccountRecord;
      securityMode?: SecurityMode;
      error?: string;
    };
    if (!res.ok || !data.ok || !data.account) {
      return {
        ok: false,
        error: data.error || "Đăng nhập không thành công. Vui lòng thử lại.",
      };
    }
    setCachedSession(data.account);
    return {
      ok: true,
      account: data.account,
      securityMode:
        data.securityMode === "hardened" ? "hardened" : "transition",
    };
  } catch {
    return {
      ok: false,
      error: "Không thể kết nối máy chủ. Vui lòng kiểm tra mạng và thử lại.",
    };
  }
}

export function logoutAccount() {
  setCachedSession(null);
  if (typeof window !== "undefined") {
    void fetch("/api/auth/logout", {
      method: "POST",
      credentials: "include",
    }).catch(() => {});
  }
}

export async function changeOwnPasswordAsync(
  currentPassword: string,
  newPassword: string
): Promise<{ ok: true } | { ok: false; error: string }> {
  try {
    const res = await fetch("/api/auth/change-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ currentPassword, newPassword }),
    });
    const data = (await res.json().catch(() => ({}))) as {
      ok?: boolean;
      error?: string;
    };
    if (!res.ok || !data.ok) {
      return {
        ok: false,
        error: data.error || "Đổi mật khẩu thất bại. Vui lòng thử lại.",
      };
    }
    const cur = getActiveSession();
    if (cur && cur.role === "student") {
      setCachedSession({ ...cur, passwordChangedByStudent: true });
    }
    return { ok: true };
  } catch {
    return {
      ok: false,
      error: "Không thể kết nối máy chủ khi đổi mật khẩu.",
    };
  }
}

// ---------- Teacher-only Server CRUD (all awaited & persisted on Supabase) ----------

export async function fetchTeacherAccountsAsync(): Promise<
  | {
      ok: true;
      students: AccountRecord[];
      progressMap: Record<string, Record<string, unknown>>;
      securityMode: SecurityMode;
    }
  | { ok: false; error: string }
> {
  try {
    const res = await fetch("/api/teacher/accounts", {
      method: "GET",
      credentials: "include",
      cache: "no-store",
    });
    const data = (await res.json().catch(() => ({}))) as {
      ok?: boolean;
      students?: AccountRecord[];
      progressMap?: Record<string, Record<string, unknown>>;
      securityMode?: SecurityMode;
      error?: string;
    };
    if (!res.ok || !data.ok || !Array.isArray(data.students)) {
      return {
        ok: false,
        error: data.error || "Không thể tải danh sách học sinh từ Cloud.",
      };
    }
    return {
      ok: true,
      students: data.students,
      progressMap: data.progressMap || {},
      securityMode:
        data.securityMode === "hardened" ? "hardened" : "transition",
    };
  } catch {
    return { ok: false, error: "Lỗi kết nối máy chủ khi tải danh sách học sinh." };
  }
}

export async function createStudentAccountAsync(input: {
  name: string;
  email: string;
  password: string;
  assignedGrade: 10 | 11 | 12;
}): Promise<
  | { ok: true; account: AccountRecord; initialPassword: string }
  | { ok: false; error: string }
> {
  try {
    const res = await fetch("/api/teacher/accounts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(input),
    });
    const data = (await res.json().catch(() => ({}))) as {
      ok?: boolean;
      account?: AccountRecord;
      initialPassword?: string;
      error?: string;
    };
    if (!res.ok || !data.ok || !data.account) {
      return {
        ok: false,
        error: data.error || "Không thể tạo tài khoản học sinh.",
      };
    }
    return {
      ok: true,
      account: data.account,
      initialPassword: data.initialPassword || input.password.trim(),
    };
  } catch {
    return { ok: false, error: "Lỗi kết nối khi lưu tài khoản lên Cloud." };
  }
}

export async function updateStudentGradeAsync(
  id: string,
  assignedGrade: 10 | 11 | 12
): Promise<{ ok: true; account: AccountRecord } | { ok: false; error: string }> {
  try {
    const res = await fetch("/api/teacher/accounts", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ id, assignedGrade }),
    });
    const data = (await res.json().catch(() => ({}))) as {
      ok?: boolean;
      account?: AccountRecord;
      error?: string;
    };
    if (!res.ok || !data.ok || !data.account) {
      return {
        ok: false,
        error: data.error || "Không thể cập nhật khối lớp cho học sinh.",
      };
    }
    return { ok: true, account: data.account };
  } catch {
    return { ok: false, error: "Lỗi kết nối khi cập nhật lớp học." };
  }
}

export async function resetStudentPasswordAsync(
  id: string,
  newPassword: string
): Promise<
  | { ok: true; account: AccountRecord; resetPassword: string }
  | { ok: false; error: string }
> {
  try {
    const res = await fetch("/api/teacher/accounts", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ id, newPassword }),
    });
    const data = (await res.json().catch(() => ({}))) as {
      ok?: boolean;
      account?: AccountRecord;
      resetPassword?: string;
      error?: string;
    };
    if (!res.ok || !data.ok || !data.account) {
      return {
        ok: false,
        error: data.error || "Không thể đặt lại mật khẩu.",
      };
    }
    return {
      ok: true,
      account: data.account,
      resetPassword: data.resetPassword || newPassword.trim(),
    };
  } catch {
    return { ok: false, error: "Lỗi kết nối khi đặt lại mật khẩu." };
  }
}

export async function deleteStudentAccountAsync(
  id: string,
  email?: string
): Promise<{ ok: true } | { ok: false; error: string }> {
  try {
    const params = new URLSearchParams();
    if (id) params.set("id", id);
    if (email) params.set("email", email);
    const res = await fetch(`/api/teacher/accounts?${params.toString()}`, {
      method: "DELETE",
      credentials: "include",
    });
    const data = (await res.json().catch(() => ({}))) as {
      ok?: boolean;
      error?: string;
    };
    if (!res.ok || !data.ok) {
      return {
        ok: false,
        error: data.error || "Không thể xóa tài khoản trên Cloud.",
      };
    }
    return { ok: true };
  } catch {
    return { ok: false, error: "Lỗi kết nối khi xóa tài khoản trên Cloud." };
  }
}

export async function fetchClassmatesAsync(): Promise<ClassmateSummary[]> {
  try {
    const res = await fetch("/api/student/classmates", {
      method: "GET",
      credentials: "include",
      cache: "no-store",
    });
    if (!res.ok) return [];
    const data = (await res.json().catch(() => ({}))) as {
      classmates?: ClassmateSummary[];
    };
    return Array.isArray(data.classmates) ? data.classmates : [];
  } catch {
    return [];
  }
}
