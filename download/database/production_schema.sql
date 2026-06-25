-- ============================================================
-- SnapClass AI — Production Database Schema (PostgreSQL / Supabase)
-- Version: 2.0.0  •  Date: 26 June 2026
--
-- This file is the SINGLE SOURCE OF TRUTH for the production DB
-- schema. All migrations should be append-only and numbered.
--
-- Run order on a fresh Supabase project:
--   1. This file (creates all tables, indexes, RLS, triggers)
--   2. DEMO_SEED.sql (optional — demo institutes + users)
-- ============================================================

-- ─────────────────────────────────────────────────────────────
-- Extensions
-- ─────────────────────────────────────────────────────────────
create extension if not exists "uuid-ossp";
create extension if not exists "pgcrypto";
create extension if not exists "vector";  -- pgvector for face embeddings

-- ─────────────────────────────────────────────────────────────
-- 1. user_profiles (linked 1:1 to auth.users)
-- ─────────────────────────────────────────────────────────────
create table if not exists public.user_profiles (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references auth.users(id) on delete cascade,
  email text not null,
  full_name text,
  phone text,
  role text not null check (role in ('founder', 'super_admin', 'admin', 'teacher', 'student', 'parent')),
  institute_id uuid,
  status text not null default 'active' check (status in ('active', 'invited', 'paused', 'churned')),
  avatar_color text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id),
  unique (email)
);

create index if not exists idx_user_profiles_user_id on public.user_profiles(user_id);
create index if not exists idx_user_profiles_email on public.user_profiles(email);
create index if not exists idx_user_profiles_role on public.user_profiles(role);
create index if not exists idx_user_profiles_institute_id on public.user_profiles(institute_id);

-- ─────────────────────────────────────────────────────────────
-- 2. institutes (multi-tenant root)
-- ─────────────────────────────────────────────────────────────
create table if not exists public.institutes (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  city text,
  state text,
  admin_email text not null,
  plan text not null default 'starter' check (plan in ('starter', 'growth', 'scale', 'enterprise')),
  status text not null default 'trial' check (status in ('active', 'trial', 'past_due', 'churned')),
  mrr integer not null default 0,
  logo_color text,
  settings jsonb not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (admin_email)
);

create index if not exists idx_institutes_status on public.institutes(status);
create index if not exists idx_institutes_plan on public.institutes(plan);

-- ─────────────────────────────────────────────────────────────
-- 3. classes (sections within an institute)
-- ─────────────────────────────────────────────────────────────
create table if not exists public.classes (
  id uuid primary key default uuid_generate_v4(),
  institute_id uuid not null references public.institutes(id) on delete cascade,
  name text not null,
  grade text,
  class_teacher_id uuid,
  avg_attendance numeric(5,2) default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_classes_institute_id on public.classes(institute_id);
create index if not exists idx_classes_grade on public.classes(grade);

-- ─────────────────────────────────────────────────────────────
-- 4. subjects
-- ─────────────────────────────────────────────────────────────
create table if not exists public.subjects (
  id uuid primary key default uuid_generate_v4(),
  institute_id uuid not null references public.institutes(id) on delete cascade,
  name text not null,
  teacher_id uuid,
  color text,
  avg_attendance numeric(5,2) default 0,
  created_at timestamptz not null default now()
);

create index if not exists idx_subjects_institute_id on public.subjects(institute_id);
create index if not exists idx_subjects_teacher_id on public.subjects(teacher_id);

-- ─────────────────────────────────────────────────────────────
-- 5. teachers
-- ─────────────────────────────────────────────────────────────
create table if not exists public.teachers (
  id uuid primary key default uuid_generate_v4(),
  institute_id uuid not null references public.institutes(id) on delete cascade,
  user_id uuid references public.user_profiles(user_id) on delete set null,
  name text not null,
  email text not null,
  phone text,
  subjects text[] not null default '{}',
  classes text[] not null default '{}',
  attendance_rate numeric(5,2) default 0,
  status text not null default 'invited' check (status in ('active', 'invited', 'paused')),
  invite_code text unique,
  created_at timestamptz not null default now(),
  unique (institute_id, email)
);

create index if not exists idx_teachers_institute_id on public.teachers(institute_id);
create index if not exists idx_teachers_email on public.teachers(email);
create index if not exists idx_teachers_status on public.teachers(status);
create index if not exists idx_teachers_user_id on public.teachers(user_id);

-- ─────────────────────────────────────────────────────────────
-- 6. students
-- ─────────────────────────────────────────────────────────────
create table if not exists public.students (
  id uuid primary key default uuid_generate_v4(),
  institute_id uuid not null references public.institutes(id) on delete cascade,
  user_id uuid references public.user_profiles(user_id) on delete set null,
  roll_no text not null,
  name text not null,
  email text,
  class_id uuid references public.classes(id) on delete set null,
  attendance_rate numeric(5,2) default 0,
  performance numeric(5,2) default 0,
  status text not null default 'active' check (status in ('active', 'at_risk', 'excellent')),
  parent_id uuid references public.user_profiles(user_id) on delete set null,
  created_at timestamptz not null default now(),
  unique (institute_id, roll_no)
);

create index if not exists idx_students_institute_id on public.students(institute_id);
create index if not exists idx_students_class_id on public.students(class_id);
create index if not exists idx_students_email on public.students(email);
create index if not exists idx_students_status on public.students(status);
create index if not exists idx_students_parent_id on public.students(parent_id);

-- ─────────────────────────────────────────────────────────────
-- 7. attendance_sessions (one per class per period)
-- ─────────────────────────────────────────────────────────────
create table if not exists public.attendance_sessions (
  id uuid primary key default uuid_generate_v4(),
  institute_id uuid not null references public.institutes(id) on delete cascade,
  class_id uuid not null references public.classes(id) on delete cascade,
  subject_id uuid references public.subjects(id) on delete set null,
  teacher_id uuid references public.teachers(id) on delete set null,
  session_date date not null,
  start_time timestamptz,
  end_time timestamptz,
  method text not null default 'manual' check (method in ('manual', 'ai', 'qr', 'self')),
  status text not null default 'in_progress' check (status in ('upcoming', 'in_progress', 'completed')),
  created_at timestamptz not null default now()
);

create index if not exists idx_attendance_sessions_institute_id on public.attendance_sessions(institute_id);
create index if not exists idx_attendance_sessions_class_id on public.attendance_sessions(class_id);
create index if not exists idx_attendance_sessions_session_date on public.attendance_sessions(session_date);
create index if not exists idx_attendance_sessions_teacher_id on public.attendance_sessions(teacher_id);
create index if not exists idx_attendance_sessions_institute_date on public.attendance_sessions(institute_id, session_date);

-- ─────────────────────────────────────────────────────────────
-- 8. attendance_records (one per student per session)
-- ─────────────────────────────────────────────────────────────
create table if not exists public.attendance_records (
  id uuid primary key default uuid_generate_v4(),
  session_id uuid not null references public.attendance_sessions(id) on delete cascade,
  student_id uuid not null references public.students(id) on delete cascade,
  status text not null check (status in ('present', 'absent', 'late')),
  method text not null default 'manual' check (method in ('manual', 'ai', 'qr', 'self')),
  confidence numeric(5,2),
  marked_by uuid references public.user_profiles(user_id),
  marked_at timestamptz not null default now(),
  unique (session_id, student_id)
);

create index if not exists idx_attendance_records_session_id on public.attendance_records(session_id);
create index if not exists idx_attendance_records_student_id on public.attendance_records(student_id);
create index if not exists idx_attendance_records_status on public.attendance_records(status);
create index if not exists idx_attendance_records_marked_at on public.attendance_records(marked_at);
-- Composite index for "student attendance over date range" queries
create index if not exists idx_attendance_records_student_status_date
  on public.attendance_records(student_id, status, marked_at desc);

-- ─────────────────────────────────────────────────────────────
-- 9. face_embeddings (vector — for AI attendance)
-- ─────────────────────────────────────────────────────────────
create table if not exists public.face_embeddings (
  id uuid primary key default uuid_generate_v4(),
  student_id uuid not null references public.students(id) on delete cascade,
  embedding vector(512) not null,
  model_version text not null default 'facenet-v1',
  created_at timestamptz not null default now()
);

create index if not exists idx_face_embeddings_student_id on public.face_embeddings(student_id);
-- IVFFlat index for fast KNN vector search
create index if not exists idx_face_embeddings_embedding
  on public.face_embeddings using ivfflat (embedding vector_cosine_ops) with (lists = 100);

-- ─────────────────────────────────────────────────────────────
-- 10. homework
-- ─────────────────────────────────────────────────────────────
create table if not exists public.homework (
  id uuid primary key default uuid_generate_v4(),
  institute_id uuid not null references public.institutes(id) on delete cascade,
  class_id uuid not null references public.classes(id) on delete cascade,
  subject_id uuid references public.subjects(id) on delete set null,
  teacher_id uuid not null references public.teachers(id) on delete cascade,
  title text not null,
  description text,
  due_at timestamptz,
  status text not null default 'pending' check (status in ('pending', 'overdue', 'graded')),
  submissions_count integer not null default 0,
  total_count integer not null default 0,
  created_at timestamptz not null default now()
);

create index if not exists idx_homework_institute_id on public.homework(institute_id);
create index if not exists idx_homework_class_id on public.homework(class_id);
create index if not exists idx_homework_teacher_id on public.homework(teacher_id);
create index if not exists idx_homework_due_at on public.homework(due_at);
create index if not exists idx_homework_status on public.homework(status);

-- ─────────────────────────────────────────────────────────────
-- 11. leave_requests
-- ─────────────────────────────────────────────────────────────
create table if not exists public.leave_requests (
  id uuid primary key default uuid_generate_v4(),
  institute_id uuid not null references public.institutes(id) on delete cascade,
  student_id uuid not null references public.students(id) on delete cascade,
  leave_type text not null check (leave_type in ('medical', 'family', 'personal', 'other')),
  from_date date not null,
  to_date date not null,
  reason text,
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  decided_by uuid references public.user_profiles(user_id),
  decided_at timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists idx_leave_requests_institute_id on public.leave_requests(institute_id);
create index if not exists idx_leave_requests_student_id on public.leave_requests(student_id);
create index if not exists idx_leave_requests_status on public.leave_requests(status);

-- ─────────────────────────────────────────────────────────────
-- 12. holidays
-- ─────────────────────────────────────────────────────────────
create table if not exists public.holidays (
  id uuid primary key default uuid_generate_v4(),
  institute_id uuid not null references public.institutes(id) on delete cascade,
  name text not null,
  holiday_date date not null,
  type text not null check (type in ('national', 'religious', 'festival', 'institute')),
  created_at timestamptz not null default now(),
  unique (institute_id, holiday_date)
);

create index if not exists idx_holidays_institute_id on public.holidays(institute_id);
create index if not exists idx_holidays_holiday_date on public.holidays(holiday_date);

-- ─────────────────────────────────────────────────────────────
-- 13. notifications
-- ─────────────────────────────────────────────────────────────
create table if not exists public.notifications (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.user_profiles(user_id) on delete cascade,
  type text not null,
  title text not null,
  body text,
  channel text not null check (channel in ('email', 'sms', 'whatsapp', 'push')),
  status text not null default 'pending' check (status in ('pending', 'delivered', 'failed', 'read')),
  sent_at timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists idx_notifications_user_id on public.notifications(user_id);
create index if not exists idx_notifications_status on public.notifications(status);
create index if not exists idx_notifications_created_at on public.notifications(created_at desc);

-- ─────────────────────────────────────────────────────────────
-- 14. subscriptions (institute plan + billing)
-- ─────────────────────────────────────────────────────────────
create table if not exists public.subscriptions (
  id uuid primary key default uuid_generate_v4(),
  institute_id uuid not null references public.institutes(id) on delete cascade,
  plan text not null check (plan in ('starter', 'growth', 'scale', 'enterprise')),
  status text not null default 'trialing' check (status in ('trialing', 'active', 'past_due', 'canceled')),
  razorpay_subscription_id text unique,
  razorpay_customer_id text,
  current_period_start timestamptz,
  current_period_end timestamptz,
  cancel_at timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists idx_subscriptions_institute_id on public.subscriptions(institute_id);
create index if not exists idx_subscriptions_status on public.subscriptions(status);

-- ─────────────────────────────────────────────────────────────
-- 15. payments (Razorpay transactions)
-- ─────────────────────────────────────────────────────────────
create table if not exists public.payments (
  id uuid primary key default uuid_generate_v4(),
  institute_id uuid not null references public.institutes(id) on delete cascade,
  subscription_id uuid references public.subscriptions(id) on delete set null,
  razorpay_payment_id text unique,
  amount integer not null,  -- in paise
  currency text not null default 'INR',
  method text,
  status text not null check (status in ('captured', 'failed', 'refunded', 'pending')),
  captured_at timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists idx_payments_institute_id on public.payments(institute_id);
create index if not exists idx_payments_status on public.payments(status);
create index if not exists idx_payments_created_at on public.payments(created_at desc);

-- ─────────────────────────────────────────────────────────────
-- 16. access_codes (founder-issued institute provisioning)
-- ─────────────────────────────────────────────────────────────
create table if not exists public.access_codes (
  id uuid primary key default uuid_generate_v4(),
  code text unique not null,
  institute_id uuid references public.institutes(id) on delete set null,
  status text not null default 'unused' check (status in ('unused', 'used', 'expired')),
  used_by uuid references public.user_profiles(user_id),
  used_at timestamptz,
  expires_at timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists idx_access_codes_status on public.access_codes(status);
create index if not exists idx_access_codes_code on public.access_codes(code);

-- ─────────────────────────────────────────────────────────────
-- 17. audit_logs (security & compliance)
-- ─────────────────────────────────────────────────────────────
create table if not exists public.audit_logs (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references public.user_profiles(user_id) on delete set null,
  institute_id uuid references public.institutes(id) on delete cascade,
  action text not null,
  entity_type text,
  entity_id uuid,
  metadata jsonb default '{}',
  ip_address inet,
  user_agent text,
  created_at timestamptz not null default now()
);

create index if not exists idx_audit_logs_user_id on public.audit_logs(user_id);
create index if not exists idx_audit_logs_institute_id on public.audit_logs(institute_id);
create index if not exists idx_audit_logs_action on public.audit_logs(action);
create index if not exists idx_audit_logs_created_at on public.audit_logs(created_at desc);

-- ─────────────────────────────────────────────────────────────
-- Triggers: auto-update updated_at on every update
-- ─────────────────────────────────────────────────────────────
create or replace function public.handle_updated_at()
returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end; $$;

do $$
declare tbl text;
begin
  for tbl in select unnest(array[
    'user_profiles', 'institutes', 'classes', 'subjects', 'teachers',
    'students', 'attendance_sessions', 'homework', 'subscriptions'
  ]) loop
    execute format('drop trigger if exists set_updated_at on public.%I', tbl);
    execute format('create trigger set_updated_at before update on public.%I for each row execute function public.handle_updated_at()', tbl);
  end loop;
end$$;

-- Auto-create user_profiles on auth.users insert
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.user_profiles (user_id, email, full_name)
  values (new.id, new.email, coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1)));
  return new;
end; $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ─────────────────────────────────────────────────────────────
-- Row Level Security — ENABLE on all tables
-- ─────────────────────────────────────────────────────────────
do $$
declare tbl text;
begin
  for tbl in select unnest(array[
    'user_profiles', 'institutes', 'classes', 'subjects', 'teachers',
    'students', 'attendance_sessions', 'attendance_records',
    'face_embeddings', 'homework', 'leave_requests', 'holidays',
    'notifications', 'subscriptions', 'payments', 'access_codes', 'audit_logs'
  ]) loop
    execute format('alter table public.%I enable row level security', tbl);
  end loop;
end$$;

-- Helper: get current user's profile
create or replace function public.current_user_profile()
returns public.user_profiles language sql stable security definer set search_path = public as $$
  select * from public.user_profiles where user_id = auth.uid() limit 1;
$$;

-- POLICIES (abbreviated — full set in production_rls_policies.sql)

create policy "user_profiles_select_own_or_institute"
  on public.user_profiles for select
  using (
    auth.uid() = user_id
    or exists (
      select 1 from public.user_profiles p
      where p.user_id = auth.uid() and p.role in ('founder', 'super_admin', 'admin')
        and (p.institute_id = user_profiles.institute_id or p.role in ('founder', 'super_admin'))
    )
  );

create policy "user_profiles_update_own" on public.user_profiles for update using (auth.uid() = user_id);
create policy "user_profiles_insert_self" on public.user_profiles for insert with check (auth.uid() = user_id);

create policy "institutes_select_all" on public.institutes for select using (true);
create policy "institutes_update_admin" on public.institutes for update
  using (exists (select 1 from public.user_profiles p where p.user_id = auth.uid() and p.role in ('founder', 'super_admin')));

-- face_embeddings: STRICT
create policy "face_embeddings_select_restricted" on public.face_embeddings for select
  using (exists (
    select 1 from public.students s
    join public.user_profiles p on p.institute_id = s.institute_id
    where s.id = face_embeddings.student_id and p.user_id = auth.uid()
      and (p.role in ('founder', 'super_admin', 'admin', 'teacher') or s.user_id = auth.uid())
  ));

-- payments: admin-only read
create policy "payments_select_admin" on public.payments for select
  using (exists (select 1 from public.user_profiles p where p.user_id = auth.uid() and p.role in ('founder', 'super_admin')));

-- access_codes: founder-only
create policy "access_codes_founder" on public.access_codes for all
  using (exists (select 1 from public.user_profiles p where p.user_id = auth.uid() and p.role in ('founder', 'super_admin')));

-- ─────────────────────────────────────────────────────────────
-- Materialized view: institute health (refresh daily via pg_cron)
-- ─────────────────────────────────────────────────────────────
create materialized view if not exists public.institute_health_mv as
select
  i.id as institute_id, i.name, i.plan, i.status,
  count(distinct s.id) as student_count,
  count(distinct t.id) as teacher_count,
  count(distinct c.id) as class_count,
  coalesce(avg(s.attendance_rate), 0) as avg_attendance,
  i.mrr, i.created_at
from public.institutes i
left join public.students s on s.institute_id = i.id
left join public.teachers t on t.institute_id = i.id
left join public.classes c on c.institute_id = i.id
group by i.id;

create unique index if not exists idx_institute_health_mv_id on public.institute_health_mv(institute_id);

-- Schedule nightly refresh (run in Supabase SQL editor):
-- select cron.schedule('refresh_institute_health', '0 2 * * *', 'refresh materialized view concurrently public.institute_health_mv');

-- ============================================================
-- End of schema v2.0.0
-- ============================================================
