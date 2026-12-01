-- ============================================================================
-- OUTR STUDENT PORTAL - SUPABASE SCHEMA
-- Run once in: Supabase Dashboard -> SQL Editor -> New query -> Run
-- Safe to re-run (idempotent).
--
-- Passwords, sessions, email verification and password reset are handled by
-- Supabase Auth (auth.users). This file only adds the student profile data
-- that the old Express/PostgreSQL `users` table used to hold.
-- ============================================================================

-- ----------------------------------------------------------------------------
-- 1. Student profiles (one row per auth user)
-- ----------------------------------------------------------------------------
create table if not exists public.profiles (
  id          uuid primary key references auth.users (id) on delete cascade,
  full_name   text not null check (char_length(full_name) between 2 and 120),
  reg_no      text not null unique check (reg_no ~ '^[A-Z0-9/_-]{3,50}$'),
  email       text not null unique check (char_length(email) <= 150),
  program     text not null check (program in ('btech-cse', 'mca', 'mtech-cs', 'phd')),
  status      text not null default 'active' check (status in ('active', 'pending', 'suspended')),
  created_at  timestamptz not null default now()
);

comment on table public.profiles is 'OUTR student profile data. Credentials live in auth.users.';

-- ----------------------------------------------------------------------------
-- 2. Create the profile automatically when a student registers
--    (reads the metadata sent by supabase.auth.signUp in assets/js/api.js).
--    Table constraints above reject bad data even if someone bypasses the UI.
-- ----------------------------------------------------------------------------
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, full_name, reg_no, email, program)
  values (
    new.id,
    trim(new.raw_user_meta_data ->> 'full_name'),
    upper(trim(new.raw_user_meta_data ->> 'reg_no')),
    lower(new.email),
    trim(new.raw_user_meta_data ->> 'program')
  );
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ----------------------------------------------------------------------------
-- 3. Row Level Security: a student can read ONLY their own profile.
--    There are deliberately no insert/update/delete policies, so the browser
--    can never change reg_no, program or status. Admins edit via the dashboard
--    or service_role.
-- ----------------------------------------------------------------------------
alter table public.profiles enable row level security;

drop policy if exists "Students can read their own profile" on public.profiles;
create policy "Students can read their own profile"
  on public.profiles
  for select
  to authenticated
  using ((select auth.uid()) = id);

revoke all on public.profiles from anon, authenticated;
grant select on public.profiles to authenticated;

-- ----------------------------------------------------------------------------
-- 4. Helper functions callable before sign-in
-- ----------------------------------------------------------------------------

-- Students sign in with Registration Number OR email, but Supabase Auth signs in
-- by email only. This maps a Registration Number (or email) to the auth email.
create or replace function public.resolve_login_email(p_identifier text)
returns text
language sql
security definer
stable
set search_path = ''
as $$
  select p.email
  from public.profiles p
  where p.reg_no = upper(trim(p_identifier))
     or p.email  = lower(trim(p_identifier))
  limit 1;
$$;

-- Friendly "already registered" messages on the Register form.
create or replace function public.check_registration_available(p_reg_no text, p_email text)
returns jsonb
language sql
security definer
stable
set search_path = ''
as $$
  select jsonb_build_object(
    'reg_no_taken', exists (select 1 from public.profiles where reg_no = upper(trim(p_reg_no))),
    'email_taken',  exists (select 1 from auth.users where lower(email) = lower(trim(p_email)))
  );
$$;

revoke all on function public.resolve_login_email(text)                 from public;
revoke all on function public.check_registration_available(text, text) from public;
grant execute on function public.resolve_login_email(text)                 to anon, authenticated;
grant execute on function public.check_registration_available(text, text) to anon, authenticated;
