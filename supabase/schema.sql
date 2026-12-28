-- ============================================================================
-- LỚP HÓA THẦY HUY • SUPABASE CLOUD DATABASE SCHEMA (BẢO MẬT CAO - RLS KHÓA KÍN)
-- Copy & Run toàn bộ đoạn SQL này trong Supabase Dashboard -> SQL Editor -> Run
-- KHÔNG XÓA dữ liệu tài khoản hiện có của thầy.
-- ============================================================================

-- 1. Bảng tài khoản Giáo viên & Học sinh (mật khẩu lưu dạng băm scrypt$<salt>$<hash>)
create table if not exists public.class_accounts (
  id text primary key,
  name text not null,
  email text not null unique,
  password text not null,
  role text not null check (role in ('teacher', 'student')),
  assigned_grade integer not null default 10 check (assigned_grade in (10, 11, 12)),
  created_at text not null default to_char(now(), 'YYYY-MM-DD'),
  password_changed_by_student boolean not null default false
);

-- 2. Bảng tiến độ học tập cá nhân (XP, Kim cương, Chuỗi lửa, Bài đã học, Đồ đổi quà)
create table if not exists public.student_progress (
  email text primary key,
  state jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- 3. Bảng dữ liệu dùng chung của lớp (Đề Word, Link Meet/PDF, Bài nộp tự luận, Thông báo, Điểm danh, Học phí)
create table if not exists public.class_shared_state (
  key text primary key,
  payload jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- ============================================================================
-- KHÓA CHẶT ROW LEVEL SECURITY (RLS)
-- Gỡ bỏ toàn bộ quyền đọc/ghi/xóa từ trình duyệt (anon & authenticated).
-- Chỉ Server Next.js sử dụng SUPABASE_SERVICE_ROLE_KEY mới truy cập được DB.
-- ============================================================================
alter table public.class_accounts enable row level security;
alter table public.student_progress enable row level security;
alter table public.class_shared_state enable row level security;

drop policy if exists "class_accounts_all" on public.class_accounts;
drop policy if exists "student_progress_all" on public.student_progress;
drop policy if exists "class_shared_state_all" on public.class_shared_state;

revoke all on table public.class_accounts from anon, authenticated;
revoke all on table public.student_progress from anon, authenticated;
revoke all on table public.class_shared_state from anon, authenticated;

-- Lưu ý bảo mật:
-- KHÔNG đặt mật khẩu mặc định hay mật khẩu giáo viên trong file SQL này.
-- Sau khi chạy SQL trên và thêm SUPABASE_SERVICE_ROLE_KEY + SESSION_SECRET vào Vercel:
-- Hãy đăng nhập Cổng Giáo viên -> bấm "Đổi mật khẩu Giáo viên" để đổi sang mật khẩu mới bí mật.
