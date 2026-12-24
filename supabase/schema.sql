-- ============================================================
-- تسلّى غو — قاعدة البيانات (Supabase / Postgres)
-- الصق هالملف كلو بـ Supabase ← SQL Editor ← New query ← Run
-- آمن تشغّلو أكتر من مرة.
-- ============================================================

-- 1) الحسابات: ملف لكل مستخدم (اسم + صورة)
create table if not exists public.profiles (
  id          uuid primary key references auth.users(id) on delete cascade,
  username    text unique not null check (char_length(username) between 2 and 24),
  avatar      text default 'a1',
  created_at  timestamptz not null default now()
);
alter table public.profiles enable row level security;

drop policy if exists "profiles readable by all" on public.profiles;
create policy "profiles readable by all" on public.profiles for select using (true);
drop policy if exists "profiles self update" on public.profiles;
create policy "profiles self update" on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id);
drop policy if exists "profiles self insert" on public.profiles;
create policy "profiles self insert" on public.profiles for insert with check (auth.uid() = id);

-- لما ينعمل حساب جديد، بينعمل ملفو لحالو من الاسم اللي كتبو
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, username, avatar)
  values (new.id,
          coalesce(new.raw_user_meta_data->>'username', split_part(new.email,'@',1)),
          coalesce(new.raw_user_meta_data->>'avatar','a1'))
  on conflict (id) do nothing;
  return new;
end $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- 2) غرف السهرات (الكود)
create table if not exists public.rooms (
  code        text primary key check (code ~ '^[A-Z0-9]{4,6}$'),
  host_name   text not null,
  host_id     uuid references auth.users(id) on delete set null,
  game        text,
  status      text not null default 'lobby' check (status in ('lobby','playing','ended')),
  created_at  timestamptz not null default now()
);
alter table public.rooms enable row level security;
drop policy if exists "rooms readable" on public.rooms;
create policy "rooms readable" on public.rooms for select using (true);
drop policy if exists "rooms create" on public.rooms;
create policy "rooms create" on public.rooms for insert with check (host_id is null or host_id = auth.uid());
drop policy if exists "rooms host update" on public.rooms;
create policy "rooms host update" on public.rooms for update using (host_id is null or host_id = auth.uid());
create index if not exists rooms_created_idx on public.rooms (created_at);

-- 3) نتائج الألعاب (للرصيد والترتيب)
create table if not exists public.game_results (
  id          bigint generated always as identity primary key,
  user_id     uuid not null references auth.users(id) on delete cascade,
  game        text not null,
  room_code   text,
  points      int  not null default 0,
  won         boolean not null default false,
  played_at   timestamptz not null default now()
);
alter table public.game_results enable row level security;
drop policy if exists "results readable" on public.game_results;
create policy "results readable" on public.game_results for select using (true);
drop policy if exists "results self insert" on public.game_results;
create policy "results self insert" on public.game_results for insert with check (auth.uid() = user_id);
create index if not exists results_user_idx on public.game_results (user_id);

-- 4) الترتيب العام
create or replace view public.leaderboard with (security_invoker = on) as
  select p.id, p.username, p.avatar,
         coalesce(sum(r.points),0)::int as points,
         count(r.id)::int as games,
         count(*) filter (where r.won)::int as wins
  from public.profiles p left join public.game_results r on r.user_id = p.id
  group by p.id;

-- 5) حذف الحساب من جوّا التطبيق (شرط من غوغل بلاي)
create or replace function public.delete_my_account() returns void
language plpgsql security definer set search_path = public as $$
begin
  delete from auth.users where id = auth.uid();
end $$;
revoke all on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;

-- تنظيف الغرف القديمة (أكبر من يوم)
create or replace function public.cleanup_rooms() returns void
language sql security definer set search_path = public as $$
  delete from public.rooms where created_at < now() - interval '1 day';
$$;
