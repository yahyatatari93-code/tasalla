-- ============================================================
-- تسلّى غو — داتا الألعاب من قاعدة البيانات (أسئلة، كلمات…)
-- الصق هالملف كلو بـ SQL Editor واكبس Run. آمن تشغّلو أكتر من مرة.
-- ============================================================

-- 1) مين المدير (إنت)
create table if not exists public.admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  added_at timestamptz not null default now()
);
alter table public.admins enable row level security;
drop policy if exists "admins read self" on public.admins;
create policy "admins read self" on public.admins for select using (user_id = auth.uid());

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists(select 1 from public.admins where user_id = auth.uid());
$$;
grant execute on function public.is_admin() to anon, authenticated;

-- 2) الداتا
--   game: maydan | hot | spy | who | truth
--   kind: (للميدان) quiz | reveal | chain | num | emoji — (للباقي) main
--   data: محتوى السؤال حسب النوع (JSON)
--   status: pending (ناطر موافقة) | live (شغّال بالتطبيق) | rejected
--   source: admin | auto | player
create table if not exists public.content (
  id          bigint generated always as identity primary key,
  game        text not null check (game in ('maydan','hot','spy','who','truth')),
  kind        text not null default 'main',
  lv          int  not null default 1 check (lv between 1 and 6),
  data        jsonb not null,
  status      text not null default 'pending' check (status in ('pending','live','rejected')),
  source      text not null default 'player' check (source in ('admin','auto','player')),
  suggested_by text,
  created_by  uuid references auth.users(id) on delete set null,
  created_at  timestamptz not null default now(),
  reviewed_at timestamptz
);
create index if not exists content_live_idx on public.content (game, status);
alter table public.content enable row level security;

-- الكل بيقرا الشغّال، والمدير بيقرا كل شي
drop policy if exists "content read live" on public.content;
create policy "content read live" on public.content for select using (status = 'live' or public.is_admin());

-- أي حدا بيقدر يقترح (بينحط ناطر موافقة). المدير بيضيف مباشرة
drop policy if exists "content suggest" on public.content;
create policy "content suggest" on public.content for insert
  with check ((status = 'pending' and source in ('player','auto')) or public.is_admin());

-- التعديل والحذف للمدير بس
drop policy if exists "content admin update" on public.content;
create policy "content admin update" on public.content for update using (public.is_admin()) with check (public.is_admin());
drop policy if exists "content admin delete" on public.content;
create policy "content admin delete" on public.content for delete using (public.is_admin());

-- 3) خلّي حسابك مدير — غيّر الاسم لاسم المستخدم تبعك بالتطبيق، وشغّل هالسطر لحالو بعد ما تعمل الحساب
-- insert into public.admins (user_id) select id from public.profiles where username = 'اسمك هون' on conflict do nothing;
