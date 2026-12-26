-- ============================================================================
-- LỚP HÓA THẦY HUY • SUPABASE CLOUD DATABASE SCHEMA
-- Copy & Run toàn bộ đoạn SQL này trong Supabase Dashboard -> SQL Editor -> Run
-- ============================================================================

-- 1. Bảng tài khoản Giáo viên & Học sinh (đồng bộ đăng nhập trên mọi thiết bị)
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

-- 3. Bảng dữ liệu dùng chung của lớp (Đề Word, Link Meet/PDF, Bài nộp tự luận, Thông báo)
create table if not exists public.class_shared_state (
  key text primary key,
  payload jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- Bật Row Level Security & cho phép ứng dụng đọc/ghi qua anon key
alter table public.class_accounts enable row level security;
alter table public.student_progress enable row level security;
alter table public.class_shared_state enable row level security;

drop policy if exists "class_accounts_all" on public.class_accounts;
create policy "class_accounts_all"
  on public.class_accounts for all
  using (true) with check (true);

drop policy if exists "student_progress_all" on public.student_progress;
create policy "student_progress_all"
  on public.student_progress for all
  using (true) with check (true);

drop policy if exists "class_shared_state_all" on public.class_shared_state;
create policy "class_shared_state_all"
  on public.class_shared_state for all
  using (true) with check (true);

-- Cấp quyền đọc/ghi cấp bảng cho vai trò anon & authenticated của Supabase PostgREST
grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on table public.class_accounts to anon, authenticated;
grant select, insert, update, delete on table public.student_progress to anon, authenticated;
grant select, insert, update, delete on table public.class_shared_state to anon, authenticated;

-- Khởi tạo sẵn tài khoản Giáo viên & 3 học sinh mẫu
insert into public.class_accounts (id, name, email, password, role, assigned_grade, created_at, password_changed_by_student)
values
  ('acc-teacher-huy', 'Thầy Huy (Giảng viên)', 'thayhuy@lophoathayhuy.vn', 'thayhuy123', 'teacher', 12, '2026-01-01', false),
  ('acc-hs-10', 'Nguyễn Minh Anh (Lớp 10)', 'hocsinh10@lophoathayhuy.vn', 'hoa10', 'student', 10, '2026-01-05', false),
  ('acc-hs-11', 'Trần Gia Bảo (Lớp 11)', 'hocsinh11@lophoathayhuy.vn', 'hoa11', 'student', 11, '2026-01-06', false),
  ('acc-hs-12', 'Lê Hoàng Nam (Lớp 12)', 'hocsinh12@lophoathayhuy.vn', 'hoa12', 'student', 12, '2026-01-07', false)
on conflict (email) do nothing;
