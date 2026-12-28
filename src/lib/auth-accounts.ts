import {
  deleteCloudAccount,
  fetchCloudAccounts,
  isSupabaseConfigured,
  upsertCloudAccount,
} from "./supabase-cloud";

export type AccountRole = "teacher" | "student";

export interface AccountRecord {
  id: string;
  name: string;
  email: string;
  password: string;
  role: AccountRole;
  assignedGrade: 10 | 11 | 12;
  createdAt: string;
  passwordChangedByStudent?: boolean;
}

export const ACCOUNTS_STORAGE_KEY = "bloomistry_accounts_v1";
export const ACTIVE_SESSION_KEY = "bloomistry_active_session_v1";
export const AUTH_EVENT_NAME = "bloomistry:auth-updated";

const SEED_ACCOUNTS: AccountRecord[] = [
  {
    id: "acc-teacher-huy",
    name: "Thầy Huy (Giảng viên)",
    email: "huynl5727@gmail.com",
    password: "Huy5727",
    role: "teacher",
    assignedGrade: 12,
    createdAt: "2026-01-01",
  },
  {
    id: "acc-hs-10",
    name: "Nguyễn Minh Anh (Lớp 10)",
    email: "hocsinh10@lophoathayhuy.vn",
    password: "hoa10",
    role: "student",
    assignedGrade: 10,
    createdAt: "2026-01-05",
  },
  {
    id: "acc-hs-11",
    name: "Trần Gia Bảo (Lớp 11)",
    email: "hocsinh11@lophoathayhuy.vn",
    password: "hoa11",
    role: "student",
    assignedGrade: 11,
    createdAt: "2026-01-06",
  },
  {
    id: "acc-hs-12",
    name: "Lê Hoàng Nam (Lớp 12)",
    email: "hocsinh12@lophoathayhuy.vn",
    password: "hoa12",
    role: "student",
    assignedGrade: 12,
    createdAt: "2026-01-07",
  },
];

function notifyAuthUpdated() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(AUTH_EVENT_NAME));
  }
}

export function loadAccounts(): AccountRecord[] {
  if (typeof window === "undefined") return SEED_ACCOUNTS;
  try {
    const raw = window.localStorage.getItem(ACCOUNTS_STORAGE_KEY);
    if (!raw) {
      window.localStorage.setItem(
        ACCOUNTS_STORAGE_KEY,
        JSON.stringify(SEED_ACCOUNTS)
      );
      return SEED_ACCOUNTS;
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      window.localStorage.setItem(
        ACCOUNTS_STORAGE_KEY,
        JSON.stringify(SEED_ACCOUNTS)
      );
      return SEED_ACCOUNTS;
    }
    const list = parsed as AccountRecord[];
    const hasOldTeacher = list.some(
      (a) => a.email.toLowerCase() === "thayhuy@lophoathayhuy.vn"
    );
    if (hasOldTeacher) {
      const cleaned = list.filter(
        (a) => a.email.toLowerCase() !== "thayhuy@lophoathayhuy.vn"
      );
      const hasNewTeacher = cleaned.some(
        (a) => a.email.toLowerCase() === "huynl5727@gmail.com"
      );
      const migrated = hasNewTeacher ? cleaned : [SEED_ACCOUNTS[0], ...cleaned];
      window.localStorage.setItem(ACCOUNTS_STORAGE_KEY, JSON.stringify(migrated));
      return migrated;
    }
    return list;
  } catch {
    return SEED_ACCOUNTS;
  }
}

function saveAccounts(accounts: AccountRecord[]) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(ACCOUNTS_STORAGE_KEY, JSON.stringify(accounts));
    notifyAuthUpdated();
  } catch {
    // ignore
  }
}

export function getActiveSession(): AccountRecord | null {
  if (typeof window === "undefined") return null;
  try {
    const email = window.localStorage.getItem(ACTIVE_SESSION_KEY);
    if (!email) return null;
    const accounts = loadAccounts();
    return (
      accounts.find(
        (a) => a.email.toLowerCase() === email.trim().toLowerCase()
      ) || null
    );
  } catch {
    return null;
  }
}

export function authenticateAccount(
  email: string,
  password: string
): { ok: true; account: AccountRecord } | { ok: false; error: string } {
  const cleanEmail = email.trim().toLowerCase();
  if (!cleanEmail) {
    return { ok: false, error: "Vui lòng nhập email đã được thầy Huy cấp." };
  }
  const accounts = loadAccounts();
  const found = accounts.find((a) => a.email.toLowerCase() === cleanEmail);
  if (!found) {
    return {
      ok: false,
      error:
        "Email này chưa được đăng ký trong hệ thống Lớp Hóa Thầy Huy. Vui lòng liên hệ thầy để được cấp tài khoản.",
    };
  }
  if (found.password !== password) {
    return {
      ok: false,
      error: "Mật khẩu chưa đúng. Vui lòng kiểm tra lại (có phân biệt chữ hoa/thường).",
    };
  }
  if (typeof window !== "undefined") {
    window.localStorage.setItem(ACTIVE_SESSION_KEY, found.email.toLowerCase());
    notifyAuthUpdated();
  }
  return { ok: true, account: found };
}

export async function syncAccountsFromCloud(): Promise<AccountRecord[]> {
  const local = loadAccounts();
  if (!isSupabaseConfigured()) return local;
  const cloud = await fetchCloudAccounts();
  if (!cloud || cloud.length === 0) return local;

  // Merge cloud accounts with seed accounts (cloud wins on matching email, drop deprecated old teacher email)
  const map = new Map<string, AccountRecord>();
  for (const s of SEED_ACCOUNTS) map.set(s.email.toLowerCase(), s);
  for (const c of cloud) {
    const emailKey = c.email.toLowerCase();
    if (emailKey === "thayhuy@lophoathayhuy.vn") continue;
    map.set(emailKey, c);
  }
  const merged = Array.from(map.values());
  saveAccounts(merged);
  return merged;
}

export async function authenticateAccountAsync(
  email: string,
  password: string
): Promise<{ ok: true; account: AccountRecord } | { ok: false; error: string }> {
  if (isSupabaseConfigured()) {
    await syncAccountsFromCloud();
  }
  return authenticateAccount(email, password);
}

export function logoutAccount() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(ACTIVE_SESSION_KEY);
  notifyAuthUpdated();
}

export function createStudentAccount(input: {
  name: string;
  email: string;
  password: string;
  assignedGrade: 10 | 11 | 12;
}): { ok: true; account: AccountRecord } | { ok: false; error: string } {
  const cleanEmail = input.email.trim().toLowerCase();
  const cleanName = input.name.trim();
  const cleanPass = input.password.trim();

  if (!cleanName) return { ok: false, error: "Vui lòng nhập họ tên học sinh." };
  if (!cleanEmail || !cleanEmail.includes("@")) {
    return { ok: false, error: "Email không hợp lệ." };
  }
  if (cleanPass.length < 4) {
    return { ok: false, error: "Mật khẩu cấp cần ít nhất 4 ký tự." };
  }

  const accounts = loadAccounts();
  if (accounts.some((a) => a.email.toLowerCase() === cleanEmail)) {
    return { ok: false, error: "Email học sinh này đã tồn tại trong danh sách." };
  }

  const created: AccountRecord = {
    id: `acc-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    name: cleanName,
    email: cleanEmail,
    password: cleanPass,
    role: "student",
    assignedGrade: input.assignedGrade,
    createdAt: new Date().toISOString().slice(0, 10),
    passwordChangedByStudent: false,
  };

  saveAccounts([...accounts, created]);
  void upsertCloudAccount(created);
  return { ok: true, account: created };
}

export function updateStudentGrade(id: string, assignedGrade: 10 | 11 | 12) {
  const accounts = loadAccounts();
  const next = accounts.map((a) =>
    a.id === id ? { ...a, assignedGrade } : a
  );
  saveAccounts(next);
  const updated = next.find((a) => a.id === id);
  if (updated) void upsertCloudAccount(updated);
}

export function resetStudentPassword(id: string, newPassword: string) {
  const clean = newPassword.trim();
  if (clean.length < 4) return;
  const accounts = loadAccounts();
  const next = accounts.map((a) =>
    a.id === id
      ? { ...a, password: clean, passwordChangedByStudent: false }
      : a
  );
  saveAccounts(next);
  const updated = next.find((a) => a.id === id);
  if (updated) void upsertCloudAccount(updated);
}

export function deleteStudentAccount(id: string) {
  const accounts = loadAccounts();
  const next = accounts.filter((a) => a.id !== id);
  saveAccounts(next);
  void deleteCloudAccount(id);
}

export function changeOwnPassword(
  email: string,
  currentPassword: string,
  newPassword: string
): { ok: true } | { ok: false; error: string } {
  const cleanEmail = email.trim().toLowerCase();
  const cleanNew = newPassword.trim();
  if (cleanNew.length < 4) {
    return { ok: false, error: "Mật khẩu mới cần ít nhất 4 ký tự." };
  }

  const accounts = loadAccounts();
  const idx = accounts.findIndex((a) => a.email.toLowerCase() === cleanEmail);
  if (idx === -1) {
    return { ok: false, error: "Không tìm thấy tài khoản hiện tại." };
  }
  if (accounts[idx].password !== currentPassword) {
    return { ok: false, error: "Mật khẩu hiện tại không chính xác." };
  }

  const next = [...accounts];
  next[idx] = {
    ...next[idx],
    password: cleanNew,
    passwordChangedByStudent: true,
  };
  saveAccounts(next);
  void upsertCloudAccount(next[idx]);
  return { ok: true };
}
