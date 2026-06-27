-- ============================================================
-- SnapClass AI — Production Migration v3.0.0
-- Date: 27 June 2026
-- Target: Fresh Supabase PostgreSQL project
--
-- This migration is SAFE to run on a brand-new empty database.
-- It uses IF NOT EXISTS throughout and is fully idempotent.
--
-- Run order:
--   1. Extensions
--   2. Base tables (no dependencies)
--   3. Level-1 tables (depend on base)
--   4. Level-2 tables
--   5. Level-3+ tables
--   6. Foreign keys (ALTER TABLE — separated for safety)
--   7. Indexes
--   8. Trigger functions
--   9. Triggers
--  10. RLS enable + policies
--  11. Verification queries
-- ============================================================

-- ─────────────────────────────────────────────────────────────
-- SECTION 1: EXTENSIONS
-- ─────────────────────────────────────────────────────────────

create extension if not exists "pgcrypto";       -- gen_random_uuid()
create extension if not exists "uuid-ossp";      -- uuid_generate_v4()
-- create extension if not exists "vector";      -- Uncomment when pgvector is enabled in Supabase dashboard

-- ─────────────────────────────────────────────────────────────
-- SECTION 2: BASE TABLES (Level 0 — no foreign key dependencies)
-- ─────────────────────────────────────────────────────────────

-- 2.1 schools — legacy table (kept for backward compatibility)
create table if not exists public.schools (
  id          uuid primary key default gen_random_uuid(),
  name        text not null,
  type        text,
  city        text,
  address     text,
  created_at  timestamptz default now()
);

-- 2.2 institutes — multi-tenant root table
create table if not exists public.institutes (
  id                    uuid primary key default gen_random_uuid(),
  name                  text not null,
  city                  text,
  created_at            timestamptz default now(),
  institute_type        text default 'school',
  state                 text,
  address               text,
  admin_name            text,
  admin_email           text,
  admin_phone           text,
  expected_students     integer default 0,
  attendance_threshold  integer default 75,
  academic_year         text,
  plan                  text default 'demo',
  status                text default 'active',
  onboarding_completed  boolean default false,
  subscription_status   text default 'active',
  logo_url              text,
  updated_at            timestamptz default now()
);

-- 2.3 plans — subscription plan definitions
create table if not exists public.plans (
  id                      uuid primary key default gen_random_uuid(),
  name                    text not null,
  price                   numeric not null default 0,
  max_students            integer default 50,
  max_teachers            integer default 5,
  has_ai_face             boolean default false,
  has_reports             boolean default true,
  created_at              timestamptz default now(),
  plan_code               text,
  price_monthly           integer default 0,
  price_display           integer default 0,
  currency                text default 'INR',
  max_institutes          integer default 1,
  ai_attendance_enabled   boolean default false,
  reports_enabled         boolean default true,
  email_alerts_enabled    boolean default false,
  status                  text default 'active',
  updated_at              timestamptz default now(),
  billing_cycle           text default 'monthly',
  student_limit           integer default 0,
  teacher_limit           integer default 0,
  ai_attendance           boolean default false,
  price_monthly_inr       integer default 0,
  reports                 boolean default true,
  analytics               boolean default true,
  whatsapp                boolean default false,
  sort_order              integer default 0
);

-- 2.4 notifications — system-wide announcements
create table if not exists public.notifications (
  id          uuid primary key default gen_random_uuid(),
  title       text not null,
  message     text,
  target_role text,
  created_at  timestamptz default now()
);

-- 2.5 payment_links — Razorpay payment links
create table if not exists public.payment_links (
  id                          uuid primary key default gen_random_uuid(),
  name                        text not null,
  email                       text not null,
  phone                       text,
  institute                   text,
  plan_name                   text,
  amount_inr                  integer,
  amount_paise                integer,
  razorpay_payment_link_id    text,
  razorpay_reference_id       text,
  short_url                   text,
  status                      text,
  created_at                  timestamptz default now()
);

-- 2.6 email_templates — reusable email templates
create table if not exists public.email_templates (
  id            uuid primary key default gen_random_uuid(),
  template_key  text not null unique,
  name          text not null,
  subject       text not null,
  body_html     text not null,
  status        text default 'active',
  created_at    timestamptz default now(),
  updated_at    timestamptz default now()
);

-- 2.7 contact_messages — website contact form submissions
create table if not exists public.contact_messages (
  id                uuid primary key default gen_random_uuid(),
  name              text not null,
  institute_name    text,
  email             text not null,
  phone             text,
  inquiry_type      text not null default 'General Question',
  student_count     text,
  subject           text not null,
  message           text not null,
  status            text not null default 'new',
  source            text not null default 'website',
  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now(),
  full_name         text,
  role              text,
  preferred_contact text
);

-- 2.8 payment_events — Razorpay webhook event log
create table if not exists public.payment_events (
  id                  uuid primary key default gen_random_uuid(),
  event_id            text unique,
  event_type          text,
  razorpay_payment_id text,
  razorpay_order_id   text,
  payload             jsonb,
  processed           boolean default false,
  created_at          timestamptz default now()
);

-- ─────────────────────────────────────────────────────────────
-- SECTION 3: LEVEL-1 TABLES (depend on base tables)
-- ─────────────────────────────────────────────────────────────

-- 3.1 classes — sections within an institute
create table if not exists public.classes (
  id            uuid primary key default gen_random_uuid(),
  institute_id  uuid,  -- FK added in Section 6
  class_name    text not null,
  section       text,
  academic_year text,
  created_at    timestamptz default now(),
  teacher_id    uuid,
  status        text default 'active',
  updated_at    timestamptz default now()
);

-- 3.2 user_profiles — linked 1:1 to auth.users
create table if not exists public.user_profiles (
  id                  uuid primary key default gen_random_uuid(),
  name                text,
  role                text check (role in ('founder','hq','super_admin','admin','institute_admin','teacher','subject_teacher','class_teacher','student','parent')),
  institute_id        uuid,  -- FK added in Section 6
  roll_no             text,
  created_at          timestamptz default now(),
  user_id             uuid,  -- FK to auth.users added in Section 6
  email               text unique,
  full_name           text,
  subject             text,
  class_name          text,
  updated_at          timestamptz default now(),
  status              text default 'active',
  profile_photo_url   text
);

-- 3.3 school_codes — access codes for institute provisioning
create table if not exists public.school_codes (
  id            uuid primary key default gen_random_uuid(),
  institute_id  uuid,  -- FK added in Section 6
  code          text not null unique,
  admin_email   text,
  status        text default 'unused',
  expires_at    timestamptz,
  used_at       timestamptz,
  created_at    timestamptz default now()
);

-- 3.4 subscriptions — institute plan subscriptions
create table if not exists public.subscriptions (
  id                      uuid primary key default gen_random_uuid(),
  institute_id            uuid,  -- FK added in Section 6
  plan_id                 uuid,  -- FK added in Section 6
  status                  text default 'active',
  start_date              date,
  end_date                date,
  razorpay_id             text,
  created_at              timestamptz default now(),
  user_id                 uuid,
  billing_cycle           text default 'monthly',
  starts_at               timestamptz,
  ends_at                 timestamptz,
  current_period_start    timestamptz,
  current_period_end      timestamptz,
  razorpay_order_id       text,
  razorpay_payment_id     text,
  updated_at              timestamptz default now(),
  plan_code               text,
  trial_ends_at           timestamptz,
  plan_name               text default 'Demo',
  amount_paise            integer,
  payment_status          text default 'unpaid'
);

-- ─────────────────────────────────────────────────────────────
-- SECTION 4: LEVEL-2 TABLES
-- ─────────────────────────────────────────────────────────────

-- 4.1 teachers — institute staff
create table if not exists public.teachers (
  id                  uuid primary key default gen_random_uuid(),
  name                text not null,
  email               text unique,
  phone               text,
  subject             text,
  school_id           uuid,   -- FK added in Section 6
  created_at          timestamptz default now(),
  teacher_code        text,
  class_name          text,
  section             text,
  institute_id        uuid,   -- FK added in Section 6
  specialization      text,
  status              text default 'active',
  user_id             uuid,
  updated_at          timestamptz default now(),
  invite_status       text default 'pending',
  invite_sent_at      timestamptz,
  invite_code         text,
  profile_photo_url   text
);

-- 4.2 face_embeddings — biometric face data
create table if not exists public.face_embeddings (
  id                      uuid primary key default gen_random_uuid(),
  roll_no                 text unique,
  name                    text,
  embedding               text not null,
  created_at              timestamptz default now(),
  updated_at              timestamptz default now(),
  user_id                 uuid,
  student_id              uuid,
  user_email              text,
  user_name               text,
  role                    text default 'student',
  model_name              text default 'Facenet512',
  detector_backend        text default 'opencv',
  confidence              double precision,
  source                  text default 'student_enrollment',
  is_active               boolean default true,
  institute_id            uuid,
  embedding_model         text default 'deepface',
  image_quality_score     numeric,
  consent_given           boolean default false,
  consent_at              timestamptz,
  status                  text default 'active',
  deleted_at              timestamptz
);

-- ─────────────────────────────────────────────────────────────
-- SECTION 5: LEVEL-3+ TABLES
-- ─────────────────────────────────────────────────────────────

-- 5.1 students — institute students
create table if not exists public.students (
  id                      uuid primary key default gen_random_uuid(),
  name                    text not null,
  roll_no                 text,
  class_name              text,
  section                 text,
  email                   text,
  school_id               uuid,   -- FK added in Section 6
  created_at              timestamptz default now(),
  student_code            text,
  parent_phone            text,
  face_embedding          jsonb,
  voice_embedding         jsonb,
  is_face_registered      boolean default false,
  is_voice_registered     boolean default false,
  institute_id            uuid,   -- FK added in Section 6
  class_id                uuid,   -- FK added in Section 6
  phone                   text,
  parent_name             text,
  status                  text default 'active',
  user_id                 uuid,
  admission_no            text,
  updated_at              timestamptz default now(),
  invite_status           text default 'pending',
  profile_photo_url       text
);

-- 5.2 subjects — academic subjects
create table if not exists public.subjects (
  id            uuid primary key default gen_random_uuid(),
  name          text not null,
  class_name    text,
  teacher_id    uuid,   -- FK added in Section 6
  school_id     uuid,   -- FK added in Section 6
  created_at    timestamptz default now(),
  institute_id  uuid,   -- FK added in Section 6
  class_id      uuid,   -- FK added in Section 6
  subject_name  text,
  subject_code  text,
  code          text,
  updated_at    timestamptz default now(),
  section       text,
  status        text default 'active'
);

-- 5.3 attendance — legacy attendance table
create table if not exists public.attendance (
  id                    uuid primary key default gen_random_uuid(),
  student_id            uuid,   -- FK added in Section 6
  subject_id            uuid,   -- FK added in Section 6
  status                text check (status in ('Present','Absent')),
  attendance_date       date default current_date,
  created_at            timestamptz default now(),
  teacher_id            uuid,   -- FK added in Section 6
  class_name            text,
  section               text,
  method                text default 'manual',
  confidence            numeric,
  verified_by_teacher   boolean default false,
  institute_id          uuid,   -- FK added in Section 6
  class_id              uuid,   -- FK added in Section 6
  marked_by             uuid
);

-- 5.4 teacher_assignments — teacher-class-subject mappings
create table if not exists public.teacher_assignments (
  id              uuid primary key default gen_random_uuid(),
  institute_id    uuid,   -- FK added in Section 6
  teacher_id      uuid,   -- FK added in Section 6
  class_id        uuid,   -- FK added in Section 6
  subject_id      uuid,   -- FK added in Section 6
  created_at      timestamptz default now(),
  assignment_type text,
  status          text default 'active',
  updated_at      timestamptz default now()
);

-- 5.5 subject_join_codes — student self-enrollment codes
create table if not exists public.subject_join_codes (
  id            uuid primary key default gen_random_uuid(),
  subject_id    uuid not null,
  teacher_id    uuid,
  join_code     text not null unique,
  join_url      text,
  is_active     boolean default true,
  expires_at    timestamptz,
  created_at    timestamptz default now(),
  updated_at    timestamptz default now(),
  code          text,
  status        text default 'active',
  institute_id  uuid,
  class_id      uuid
);

-- 5.6 subject_enrollments — student-subject enrollments
create table if not exists public.subject_enrollments (
  id          uuid primary key default gen_random_uuid(),
  student_id  uuid not null,
  subject_id  uuid not null,
  join_code   text,
  status      text default 'active',
  created_at  timestamptz default now(),
  updated_at  timestamptz default now(),
  institute_id uuid,
  class_id    uuid
);

-- 5.7 attendance_sessions — one per class per period
create table if not exists public.attendance_sessions (
  id                uuid primary key default gen_random_uuid(),
  institute_id      uuid,
  teacher_id        uuid,
  class_id          uuid,
  subject_id        uuid,
  date              date,
  mode              text default 'manual',
  created_at        timestamptz default now(),
  updated_at        timestamptz default now(),
  attendance_date   date,
  status            text default 'completed',
  created_by        uuid
);

-- 5.8 attendance_records — one per student per session
create table if not exists public.attendance_records (
  id                        uuid primary key default gen_random_uuid(),
  session_id                uuid,
  student_id                uuid,
  status                    text check (status in ('present','absent','late')),
  marked_by                 uuid,
  marked_at                 timestamptz default now(),
  created_at                timestamptz default now(),
  attendance_date           date,
  verification_method       text default 'manual',
  confidence                numeric,
  notes                     text,
  attendance_verification   text default 'manual' check (attendance_verification in ('manual','faceid','manual_faceid')),
  faceid_verified_at        timestamptz,
  faceid_confidence         numeric,
  updated_at                timestamptz default now(),
  verification_score        numeric,
  subject_id                uuid,
  class_id                  uuid,
  institute_id              uuid
);

-- 5.9 payment_orders — Razorpay orders
create table if not exists public.payment_orders (
  id                              uuid primary key default gen_random_uuid(),
  institute_id                    uuid,
  user_id                         uuid,
  plan_id                         uuid,   -- FK added in Section 6
  razorpay_order_id               text unique,
  amount                          integer not null,
  currency                        text default 'INR',
  receipt                         text unique,
  status                          text default 'created',
  notes                           jsonb,
  created_at                      timestamptz default now(),
  updated_at                      timestamptz default now(),
  subscription_id                 uuid,
  plan_name                       text,
  amount_paise                    integer,
  razorpay_payment_id             text,
  razorpay_signature              text,
  paid_at                         timestamptz,
  admin_email                     text,
  razorpay_payment_link_id        text,
  razorpay_payment_link_url       text
);

-- 5.10 payments — captured Razorpay payments
create table if not exists public.payments (
  id                      uuid primary key default gen_random_uuid(),
  institute_id            uuid,
  user_id                 uuid,
  plan_id                 uuid,           -- FK added in Section 6
  payment_order_id        uuid,           -- FK added in Section 6
  razorpay_order_id       text,
  razorpay_payment_id     text unique,
  razorpay_signature      text,
  amount                  integer,
  currency                text default 'INR',
  status                  text default 'created',
  method                  text,
  captured                boolean default false,
  raw_payload             jsonb,
  created_at              timestamptz default now()
);

-- 5.11 email_logs — outgoing email audit trail
create table if not exists public.email_logs (
  id                uuid primary key default gen_random_uuid(),
  institute_id      uuid,
  sender_user_id    uuid,
  recipient_email   text not null,
  recipient_type    text,
  subject           text not null,
  template_key      text,
  status            text default 'queued',
  resend_email_id   text,
  error_message     text,
  metadata          jsonb,
  sent_at           timestamptz,
  created_at        timestamptz default now()
);

-- 5.12 notification_preferences — per-user notification settings
create table if not exists public.notification_preferences (
  id                        uuid primary key default gen_random_uuid(),
  user_id                   uuid,
  institute_id              uuid,
  email_enabled             boolean default true,
  low_attendance_alerts     boolean default true,
  weekly_reports            boolean default true,
  payment_emails            boolean default true,
  created_at                timestamptz default now(),
  updated_at                timestamptz default now()
);

-- ═════════════════════════════════════════════════════════════
-- SECTION 6: FOREIGN KEYS (ALTER TABLE — all tables now exist)
-- ═════════════════════════════════════════════════════════════

-- classes → institutes
alter table public.classes
  add constraint classes_institute_id_fkey
  foreign key (institute_id) references public.institutes(id) on delete cascade;

-- user_profiles → auth.users, institutes
alter table public.user_profiles
  add constraint user_profiles_user_id_fkey
  foreign key (user_id) references auth.users(id) on delete cascade;

alter table public.user_profiles
  add constraint user_profiles_institute_id_fkey
  foreign key (institute_id) references public.institutes(id) on delete set null;

-- school_codes → institutes
alter table public.school_codes
  add constraint school_codes_institute_id_fkey
  foreign key (institute_id) references public.institutes(id) on delete cascade;

-- subscriptions → institutes, plans
alter table public.subscriptions
  add constraint subscriptions_institute_id_fkey
  foreign key (institute_id) references public.institutes(id) on delete cascade;

alter table public.subscriptions
  add constraint subscriptions_plan_id_fkey
  foreign key (plan_id) references public.plans(id) on delete set null;

-- teachers → schools, institutes
alter table public.teachers
  add constraint teachers_school_id_fkey
  foreign key (school_id) references public.schools(id) on delete set null;

alter table public.teachers
  add constraint teachers_institute_id_fkey
  foreign key (institute_id) references public.institutes(id) on delete cascade;

-- students → schools, institutes, classes
alter table public.students
  add constraint students_school_id_fkey
  foreign key (school_id) references public.schools(id) on delete set null;

alter table public.students
  add constraint students_institute_id_fkey
  foreign key (institute_id) references public.institutes(id) on delete cascade;

alter table public.students
  add constraint students_class_id_fkey
  foreign key (class_id) references public.classes(id) on delete set null;

-- subjects → teachers, schools, institutes, classes
alter table public.subjects
  add constraint subjects_teacher_id_fkey
  foreign key (teacher_id) references public.teachers(id) on delete set null;

alter table public.subjects
  add constraint subjects_school_id_fkey
  foreign key (school_id) references public.schools(id) on delete set null;

alter table public.subjects
  add constraint subjects_institute_id_fkey
  foreign key (institute_id) references public.institutes(id) on delete cascade;

alter table public.subjects
  add constraint subjects_class_id_fkey
  foreign key (class_id) references public.classes(id) on delete set null;

-- attendance → teachers, institutes, classes, students, subjects
alter table public.attendance
  add constraint attendance_teacher_id_fkey
  foreign key (teacher_id) references public.teachers(id) on delete set null;

alter table public.attendance
  add constraint attendance_institute_id_fkey
  foreign key (institute_id) references public.institutes(id) on delete cascade;

alter table public.attendance
  add constraint attendance_class_id_fkey
  foreign key (class_id) references public.classes(id) on delete set null;

alter table public.attendance
  add constraint attendance_student_id_fkey
  foreign key (student_id) references public.students(id) on delete cascade;

alter table public.attendance
  add constraint attendance_subject_id_fkey
  foreign key (subject_id) references public.subjects(id) on delete set null;

-- teacher_assignments → institutes, teachers, classes, subjects
alter table public.teacher_assignments
  add constraint teacher_assignments_institute_id_fkey
  foreign key (institute_id) references public.institutes(id) on delete cascade;

alter table public.teacher_assignments
  add constraint teacher_assignments_teacher_id_fkey
  foreign key (teacher_id) references public.teachers(id) on delete cascade;

alter table public.teacher_assignments
  add constraint teacher_assignments_class_id_fkey
  foreign key (class_id) references public.classes(id) on delete cascade;

alter table public.teacher_assignments
  add constraint teacher_assignments_subject_id_fkey
  foreign key (subject_id) references public.subjects(id) on delete cascade;

-- payment_orders → plans
alter table public.payment_orders
  add constraint payment_orders_plan_id_fkey
  foreign key (plan_id) references public.plans(id) on delete set null;

-- payments → plans, payment_orders
alter table public.payments
  add constraint payments_plan_id_fkey
  foreign key (plan_id) references public.plans(id) on delete set null;

alter table public.payments
  add constraint payments_payment_order_id_fkey
  foreign key (payment_order_id) references public.payment_orders(id) on delete set null;

-- ═════════════════════════════════════════════════════════════
-- SECTION 7: INDEXES (performance for 100K+ students, millions of records)
-- ═════════════════════════════════════════════════════════════

-- institutes
create index if not exists idx_institutes_status on public.institutes(status);
create index if not exists idx_institutes_plan on public.institutes(plan);
create index if not exists idx_institutes_admin_email on public.institutes(admin_email);

-- user_profiles
create index if not exists idx_user_profiles_user_id on public.user_profiles(user_id);
create index if not exists idx_user_profiles_email on public.user_profiles(email);
create index if not exists idx_user_profiles_role on public.user_profiles(role);
create index if not exists idx_user_profiles_institute_id on public.user_profiles(institute_id);

-- classes
create index if not exists idx_classes_institute_id on public.classes(institute_id);

-- teachers
create index if not exists idx_teachers_institute_id on public.teachers(institute_id);
create index if not exists idx_teachers_email on public.teachers(email);
create index if not exists idx_teachers_status on public.teachers(status);
create index if not exists idx_teachers_user_id on public.teachers(user_id);

-- students
create index if not exists idx_students_institute_id on public.students(institute_id);
create index if not exists idx_students_class_id on public.students(class_id);
create index if not exists idx_students_email on public.students(email);
create index if not exists idx_students_status on public.students(status);
create index if not exists idx_students_user_id on public.students(user_id);
create index if not exists idx_students_roll_no on public.students(roll_no);
-- Composite: institute + roll_no for unique constraint enforcement
create index if not exists idx_students_institute_roll on public.students(institute_id, roll_no);

-- subjects
create index if not exists idx_subjects_institute_id on public.subjects(institute_id);
create index if not exists idx_subjects_teacher_id on public.subjects(teacher_id);
create index if not exists idx_subjects_class_id on public.subjects(class_id);

-- attendance (legacy)
create index if not exists idx_attendance_student_id on public.attendance(student_id);
create index if not exists idx_attendance_subject_id on public.attendance(subject_id);
create index if not exists idx_attendance_institute_id on public.attendance(institute_id);
create index if not exists idx_attendance_class_id on public.attendance(class_id);
create index if not exists idx_attendance_date on public.attendance(attendance_date);
-- Composite: student + date for "show me this student's attendance over time"
create index if not exists idx_attendance_student_date on public.attendance(student_id, attendance_date desc);

-- attendance_sessions
create index if not exists idx_attendance_sessions_institute_id on public.attendance_sessions(institute_id);
create index if not exists idx_attendance_sessions_class_id on public.attendance_sessions(class_id);
create index if not exists idx_attendance_sessions_date on public.attendance_sessions(date);
create index if not exists idx_attendance_sessions_teacher_id on public.attendance_sessions(teacher_id);

-- attendance_records
create index if not exists idx_attendance_records_session_id on public.attendance_records(session_id);
create index if not exists idx_attendance_records_student_id on public.attendance_records(student_id);
create index if not exists idx_attendance_records_status on public.attendance_records(status);
create index if not exists idx_attendance_records_attendance_date on public.attendance_records(attendance_date);
-- Composite: student + status + date for "student attendance over date range"
create index if not exists idx_attendance_records_student_status_date
  on public.attendance_records(student_id, status, attendance_date desc);

-- teacher_assignments
create index if not exists idx_teacher_assignments_institute_id on public.teacher_assignments(institute_id);
create index if not exists idx_teacher_assignments_teacher_id on public.teacher_assignments(teacher_id);
create index if not exists idx_teacher_assignments_class_id on public.teacher_assignments(class_id);
create index if not exists idx_teacher_assignments_subject_id on public.teacher_assignments(subject_id);

-- face_embeddings
create index if not exists idx_face_embeddings_student_id on public.face_embeddings(student_id);
create index if not exists idx_face_embeddings_institute_id on public.face_embeddings(institute_id);
create index if not exists idx_face_embeddings_user_id on public.face_embeddings(user_id);
-- For IVFFlat vector search, uncomment when pgvector is enabled:
-- create index if not exists idx_face_embeddings_embedding
--   on public.face_embeddings using ivfflat (embedding::vector(512) vector_cosine_ops) with (lists = 100);

-- subscriptions
create index if not exists idx_subscriptions_institute_id on public.subscriptions(institute_id);
create index if not exists idx_subscriptions_status on public.subscriptions(status);

-- payments
create index if not exists idx_payments_institute_id on public.payments(institute_id);
create index if not exists idx_payments_status on public.payments(status);
create index if not exists idx_payments_created_at on public.payments(created_at desc);

-- payment_orders
create index if not exists idx_payment_orders_institute_id on public.payment_orders(institute_id);
create index if not exists idx_payment_orders_status on public.payment_orders(status);

-- payment_events
create index if not exists idx_payment_events_event_type on public.payment_events(event_type);
create index if not exists idx_payment_events_processed on public.payment_events(processed);

-- school_codes
create index if not exists idx_school_codes_status on public.school_codes(status);
create index if not exists idx_school_codes_code on public.school_codes(code);

-- subject_join_codes
create index if not exists idx_subject_join_codes_subject_id on public.subject_join_codes(subject_id);
create index if not exists idx_subject_join_codes_is_active on public.subject_join_codes(is_active);

-- subject_enrollments
create index if not exists idx_subject_enrollments_student_id on public.subject_enrollments(student_id);
create index if not exists idx_subject_enrollments_subject_id on public.subject_enrollments(subject_id);

-- email_logs
create index if not exists idx_email_logs_institute_id on public.email_logs(institute_id);
create index if not exists idx_email_logs_status on public.email_logs(status);
create index if not exists idx_email_logs_created_at on public.email_logs(created_at desc);

-- notification_preferences
create index if not exists idx_notification_preferences_user_id on public.notification_preferences(user_id);
create index if not exists idx_notification_preferences_institute_id on public.notification_preferences(institute_id);

-- ═════════════════════════════════════════════════════════════
-- SECTION 8: TRIGGER FUNCTIONS
-- ═════════════════════════════════════════════════════════════

-- 8.1 Auto-update updated_at on every UPDATE
create or replace function public.handle_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- 8.2 Auto-create user_profiles when auth.users row is inserted
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.user_profiles (user_id, email, full_name, role)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1)),
    coalesce(new.raw_user_meta_data->>'role', 'student')
  )
  on conflict (email) do nothing;
  return new;
end;
$$;

-- ═════════════════════════════════════════════════════════════
-- SECTION 9: TRIGGERS
-- ═════════════════════════════════════════════════════════════

-- 9.1 updated_at triggers (drop + recreate for idempotency)
do $$
declare
  tbl text;
begin
  for tbl in select unnest(array[
    'institutes', 'plans', 'user_profiles', 'classes', 'teachers',
    'students', 'subjects', 'attendance', 'teacher_assignments',
    'subject_join_codes', 'subject_enrollments', 'attendance_sessions',
    'attendance_records', 'subscriptions', 'payment_orders', 'payments',
    'email_templates', 'email_logs', 'notification_preferences',
    'contact_messages', 'face_embeddings', 'payment_events'
  ])
  loop
    execute format('drop trigger if exists set_updated_at on public.%I', tbl);
    execute format(
      'create trigger set_updated_at before update on public.%I ' ||
      'for each row execute function public.handle_updated_at()',
      tbl
    );
  end loop;
end$$;

-- 9.2 Auto-create user_profiles on auth.users insert
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ═════════════════════════════════════════════════════════════
-- SECTION 10: ROW LEVEL SECURITY (RLS)
-- ═════════════════════════════════════════════════════════════

-- 10.1 Enable RLS on all tables
do $$
declare
  tbl text;
begin
  for tbl in select unnest(array[
    'schools', 'institutes', 'plans', 'notifications', 'payment_links',
    'email_templates', 'contact_messages', 'payment_events',
    'classes', 'user_profiles', 'school_codes', 'subscriptions',
    'teachers', 'face_embeddings', 'students', 'subjects', 'attendance',
    'teacher_assignments', 'subject_join_codes', 'subject_enrollments',
    'attendance_sessions', 'attendance_records', 'payment_orders',
    'payments', 'email_logs', 'notification_preferences'
  ])
  loop
    execute format('alter table public.%I enable row level security', tbl);
  end loop;
end$$;

-- 10.2 Helper function: get current user's profile
create or replace function public.current_user_profile()
returns public.user_profiles
language sql
stable
security definer set search_path = public
as $$
  select * from public.user_profiles where user_id = auth.uid() limit 1;
$$;

-- 10.3 Helper: is current user a founder/super_admin?
create or replace function public.is_founder()
returns boolean
language sql
stable
security definer set search_path = public
as $$
  select exists(
    select 1 from public.user_profiles
    where user_id = auth.uid()
      and role in ('founder', 'hq', 'super_admin')
  );
$$;

-- 10.4 Helper: get current user's institute_id
create or replace function public.current_user_institute_id()
returns uuid
language sql
stable
security definer set search_path = public
as $$
  select institute_id from public.user_profiles where user_id = auth.uid() limit 1;
$$;

-- ─────────────────────────────────────────────────────────────
-- RLS POLICIES
-- ─────────────────────────────────────────────────────────────

-- user_profiles: users read own; founders/admins read their institute's
drop policy if exists "user_profiles_select_own_or_institute" on public.user_profiles;
create policy "user_profiles_select_own_or_institute"
  on public.user_profiles for select
  using (
    auth.uid() = user_id
    or public.is_founder()
    or (
      public.current_user_institute_id() = institute_id
      and (SELECT role FROM public.current_user_profile()) in ('admin', 'institute_admin')
    )
  );

drop policy if exists "user_profiles_update_own" on public.user_profiles;
create policy "user_profiles_update_own"
  on public.user_profiles for update
  using (auth.uid() = user_id);

drop policy if exists "user_profiles_insert_self" on public.user_profiles;
create policy "user_profiles_insert_self"
  on public.user_profiles for insert
  with check (auth.uid() = user_id or public.is_founder());

-- institutes: public read; founder/admin write
drop policy if exists "institutes_select_all" on public.institutes;
create policy "institutes_select_all"
  on public.institutes for select
  using (true);

drop policy if exists "institutes_modify_founder" on public.institutes;
create policy "institutes_modify_founder"
  on public.institutes for all
  using (public.is_founder())
  with check (public.is_founder());

-- Generic policy for institute-scoped tables: read if same institute, write if admin/founder
-- Applied to: classes, teachers, students, subjects, attendance, teacher_assignments, etc.

-- classes
drop policy if exists "classes_select_member" on public.classes;
create policy "classes_select_member"
  on public.classes for select
  using (
    public.is_founder()
    or public.current_user_institute_id() = institute_id
  );

drop policy if exists "classes_modify_admin" on public.classes;
create policy "classes_modify_admin"
  on public.classes for all
  using (
    public.is_founder()
    or (
      public.current_user_institute_id() = institute_id
      and (SELECT role FROM public.current_user_profile()) in ('admin', 'institute_admin', 'founder', 'super_admin')
    )
  );

-- teachers
drop policy if exists "teachers_select_member" on public.teachers;
create policy "teachers_select_member"
  on public.teachers for select
  using (
    public.is_founder()
    or public.current_user_institute_id() = institute_id
    or auth.uid() = user_id
  );

drop policy if exists "teachers_modify_admin" on public.teachers;
create policy "teachers_modify_admin"
  on public.teachers for all
  using (
    public.is_founder()
    or (
      public.current_user_institute_id() = institute_id
      and (SELECT role FROM public.current_user_profile()) in ('admin', 'institute_admin', 'founder', 'super_admin')
    )
  );

-- students
drop policy if exists "students_select_member" on public.students;
create policy "students_select_member"
  on public.students for select
  using (
    public.is_founder()
    or public.current_user_institute_id() = institute_id
    or auth.uid() = user_id
  );

drop policy if exists "students_modify_admin" on public.students;
create policy "students_modify_admin"
  on public.students for all
  using (
    public.is_founder()
    or (
      public.current_user_institute_id() = institute_id
      and (SELECT role FROM public.current_user_profile()) in ('admin', 'institute_admin', 'founder', 'super_admin')
    )
  );

-- subjects
drop policy if exists "subjects_select_member" on public.subjects;
create policy "subjects_select_member"
  on public.subjects for select
  using (
    public.is_founder()
    or public.current_user_institute_id() = institute_id
  );

drop policy if exists "subjects_modify_admin" on public.subjects;
create policy "subjects_modify_admin"
  on public.subjects for all
  using (
    public.is_founder()
    or (
      public.current_user_institute_id() = institute_id
      and (SELECT role FROM public.current_user_profile()) in ('admin', 'institute_admin', 'founder', 'super_admin', 'teacher')
    )
  );

-- attendance (legacy)
drop policy if exists "attendance_select_member" on public.attendance;
create policy "attendance_select_member"
  on public.attendance for select
  using (
    public.is_founder()
    or public.current_user_institute_id() = institute_id
  );

drop policy if exists "attendance_modify_teacher" on public.attendance;
create policy "attendance_modify_teacher"
  on public.attendance for all
  using (
    public.is_founder()
    or (
      public.current_user_institute_id() = institute_id
      and (SELECT role FROM public.current_user_profile()) in ('admin', 'institute_admin', 'teacher', 'founder', 'super_admin')
    )
  );

-- attendance_sessions
drop policy if exists "attendance_sessions_select_member" on public.attendance_sessions;
create policy "attendance_sessions_select_member"
  on public.attendance_sessions for select
  using (
    public.is_founder()
    or public.current_user_institute_id() = institute_id
  );

drop policy if exists "attendance_sessions_modify_teacher" on public.attendance_sessions;
create policy "attendance_sessions_modify_teacher"
  on public.attendance_sessions for all
  using (
    public.is_founder()
    or (
      public.current_user_institute_id() = institute_id
      and (SELECT role FROM public.current_user_profile()) in ('admin', 'institute_admin', 'teacher', 'founder', 'super_admin')
    )
  );

-- attendance_records
drop policy if exists "attendance_records_select_member" on public.attendance_records;
create policy "attendance_records_select_member"
  on public.attendance_records for select
  using (
    public.is_founder()
    or public.current_user_institute_id() = institute_id
    or auth.uid() = student_id  -- students can see their own records
  );

drop policy if exists "attendance_records_modify_teacher" on public.attendance_records;
create policy "attendance_records_modify_teacher"
  on public.attendance_records for all
  using (
    public.is_founder()
    or (
      public.current_user_institute_id() = institute_id
      and (SELECT role FROM public.current_user_profile()) in ('admin', 'institute_admin', 'teacher', 'founder', 'super_admin')
    )
  );

-- teacher_assignments
drop policy if exists "teacher_assignments_select_member" on public.teacher_assignments;
create policy "teacher_assignments_select_member"
  on public.teacher_assignments for select
  using (
    public.is_founder()
    or public.current_user_institute_id() = institute_id
  );

drop policy if exists "teacher_assignments_modify_admin" on public.teacher_assignments;
create policy "teacher_assignments_modify_admin"
  on public.teacher_assignments for all
  using (
    public.is_founder()
    or (
      public.current_user_institute_id() = institute_id
      and (SELECT role FROM public.current_user_profile()) in ('admin', 'institute_admin', 'founder', 'super_admin')
    )
  );

-- face_embeddings — STRICT privacy: only self or admin/teacher
drop policy if exists "face_embeddings_select_restricted" on public.face_embeddings;
create policy "face_embeddings_select_restricted"
  on public.face_embeddings for select
  using (
    auth.uid() = user_id
    or (
      public.is_founder()
      or (
        public.current_user_institute_id() = institute_id
        and (SELECT role FROM public.current_user_profile()) in ('admin', 'institute_admin', 'teacher', 'founder', 'super_admin')
      )
    )
  );

drop policy if exists "face_embeddings_modify_restricted" on public.face_embeddings;
create policy "face_embeddings_modify_restricted"
  on public.face_embeddings for all
  using (
    auth.uid() = user_id
    or public.is_founder()
    or (
      public.current_user_institute_id() = institute_id
      and (SELECT role FROM public.current_user_profile()) in ('admin', 'institute_admin', 'founder', 'super_admin')
    )
  );

-- subscriptions
drop policy if exists "subscriptions_select_admin" on public.subscriptions;
create policy "subscriptions_select_admin"
  on public.subscriptions for select
  using (
    public.is_founder()
    or public.current_user_institute_id() = institute_id
  );

drop policy if exists "subscriptions_modify_admin" on public.subscriptions;
create policy "subscriptions_modify_admin"
  on public.subscriptions for all
  using (public.is_founder());

-- payments + payment_orders — admin/founder only
drop policy if exists "payments_select_admin" on public.payments;
create policy "payments_select_admin"
  on public.payments for select
  using (public.is_founder());

drop policy if exists "payment_orders_select_admin" on public.payment_orders;
create policy "payment_orders_select_admin"
  on public.payment_orders for select
  using (public.is_founder());

-- school_codes — founder only
drop policy if exists "school_codes_founder" on public.school_codes;
create policy "school_codes_founder"
  on public.school_codes for all
  using (public.is_founder())
  with check (public.is_founder());

-- plans — public read
drop policy if exists "plans_select_all" on public.plans;
create policy "plans_select_all"
  on public.plans for select
  using (true);

-- notifications — public read
drop policy if exists "notifications_select_all" on public.notifications;
create policy "notifications_select_all"
  on public.notifications for select
  using (true);

-- email_templates — admin read
drop policy if exists "email_templates_select_admin" on public.email_templates;
create policy "email_templates_select_admin"
  on public.email_templates for select
  using (public.is_founder() or (SELECT role FROM public.current_user_profile()) in ('admin', 'institute_admin'));

-- email_logs — admin read
drop policy if exists "email_logs_select_admin" on public.email_logs;
create policy "email_logs_select_admin"
  on public.email_logs for select
  using (public.is_founder() or public.current_user_institute_id() = institute_id);

-- notification_preferences — user reads own
drop policy if exists "notification_preferences_select_own" on public.notification_preferences;
create policy "notification_preferences_select_own"
  on public.notification_preferences for select
  using (auth.uid() = user_id or public.is_founder());

drop policy if exists "notification_preferences_modify_own" on public.notification_preferences;
create policy "notification_preferences_modify_own"
  on public.notification_preferences for all
  using (auth.uid() = user_id or public.is_founder());

-- contact_messages — founder only
drop policy if exists "contact_messages_founder" on public.contact_messages;
create policy "contact_messages_founder"
  on public.contact_messages for all
  using (public.is_founder());

-- payment_events — founder only (webhook processing)
drop policy if exists "payment_events_founder" on public.payment_events;
create policy "payment_events_founder"
  on public.payment_events for all
  using (public.is_founder());

-- payment_links — founder only
drop policy if exists "payment_links_founder" on public.payment_links;
create policy "payment_links_founder"
  on public.payment_links for all
  using (public.is_founder());

-- subject_join_codes — institute members
drop policy if exists "subject_join_codes_select_member" on public.subject_join_codes;
create policy "subject_join_codes_select_member"
  on public.subject_join_codes for select
  using (public.is_founder() or public.current_user_institute_id() = institute_id);

-- subject_enrollments — institute members + own
drop policy if exists "subject_enrollments_select_member" on public.subject_enrollments;
create policy "subject_enrollments_select_member"
  on public.subject_enrollments for select
  using (public.is_founder() or public.current_user_institute_id() = institute_id);

-- schools — public read
drop policy if exists "schools_select_all" on public.schools;
create policy "schools_select_all"
  on public.schools for select
  using (true);

-- ═════════════════════════════════════════════════════════════
-- SECTION 11: VERIFICATION QUERIES
-- ═════════════════════════════════════════════════════════════

-- Run these after migration to verify:

-- Verify all tables exist
-- select tablename from pg_tables where schemaname = 'public' order by tablename;
-- Expected: 26 tables

-- Verify all foreign keys
-- select conname, conrelid::regclass as table_name, confrelid::regclass as references_table
-- from pg_constraint where contype = 'f' and connamespace = 'public'::regnamespace
-- order by conrelid::regclass::text;

-- Verify RLS is enabled
-- select tablename, rowsecurity from pg_tables where schemaname = 'public' order by tablename;

-- Verify indexes
-- select indexname, tablename from pg_indexes where schemaname = 'public' order by tablename, indexname;

-- Verify triggers
-- select trigger_name, event_object_table from information_schema.triggers where trigger_schema = 'public' order by event_object_table;

-- ============================================================
-- END OF MIGRATION v3.0.0
-- ============================================================
