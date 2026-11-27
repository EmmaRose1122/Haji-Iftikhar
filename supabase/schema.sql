-- ============================================================================
-- Supabase PostgreSQL Schema for حاجی افتخار حسین باؤ Portfolio & Welfare App
-- Run this script in Supabase Dashboard -> SQL Editor
-- ============================================================================

-- Enable UUID extension
create extension if not exists "pgcrypto";

-- ----------------------------------------------------------------------------
-- 1. Profile Settings Table (Single-row site profile & bio configuration)
-- ----------------------------------------------------------------------------
create table if not exists public.profile_settings (
  id text primary key default 'default-profile',
  full_name text not null,
  subtitle text not null,
  badge_text text not null,
  tagline text not null,
  bio_heading text not null,
  bio_body text not null,
  bio_highlight text not null,
  profile_image_url text not null default '/assets/aistudio/FB_IMG_1795796027260_7dc4489d.jpg',
  about_image_url text not null default '/images/aspire-college.jpg',
  updated_at timestamptz not null default now()
);

-- ----------------------------------------------------------------------------
-- 2. Welfare Projects Table
-- ----------------------------------------------------------------------------
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null,
  category text not null check (category in ('religious', 'education', 'water', 'welfare', 'institutions')),
  metric text,
  location text,
  featured boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_projects_category on public.projects (category);
create index if not exists idx_projects_sort_order on public.projects (sort_order asc, created_at desc);

-- ----------------------------------------------------------------------------
-- 3. Media Gallery Table (Photos from Supabase Storage + YouTube/MP4 Videos)
-- ----------------------------------------------------------------------------
create table if not exists public.media_gallery (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  caption text not null default '',
  media_type text not null check (media_type in ('photo', 'video')),
  media_url text not null,
  thumbnail_url text,
  category text not null default 'welfare' check (category in ('religious', 'education', 'water', 'welfare', 'institutions')),
  created_at timestamptz not null default now()
);

create index if not exists idx_media_gallery_type on public.media_gallery (media_type);
create index if not exists idx_media_gallery_created on public.media_gallery (created_at desc);

-- ----------------------------------------------------------------------------
-- 4. Row Level Security (RLS) Policies
-- Public read-only access; authenticated Supabase Auth admin writes only
-- ----------------------------------------------------------------------------
alter table public.profile_settings enable row level security;
alter table public.projects enable row level security;
alter table public.media_gallery enable row level security;

-- profile_settings policies
drop policy if exists "Public can read profile_settings" on public.profile_settings;
create policy "Public can read profile_settings"
  on public.profile_settings for select
  using (true);

drop policy if exists "Authenticated admin can insert profile_settings" on public.profile_settings;
create policy "Authenticated admin can insert profile_settings"
  on public.profile_settings for insert
  to authenticated
  with check (true);

drop policy if exists "Authenticated admin can update profile_settings" on public.profile_settings;
create policy "Authenticated admin can update profile_settings"
  on public.profile_settings for update
  to authenticated
  using (true)
  with check (true);

-- projects policies
drop policy if exists "Public can read projects" on public.projects;
create policy "Public can read projects"
  on public.projects for select
  using (true);

drop policy if exists "Authenticated admin can insert projects" on public.projects;
create policy "Authenticated admin can insert projects"
  on public.projects for insert
  to authenticated
  with check (true);

drop policy if exists "Authenticated admin can update projects" on public.projects;
create policy "Authenticated admin can update projects"
  on public.projects for update
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Authenticated admin can delete projects" on public.projects;
create policy "Authenticated admin can delete projects"
  on public.projects for delete
  to authenticated
  using (true);

-- media_gallery policies
drop policy if exists "Public can read media_gallery" on public.media_gallery;
create policy "Public can read media_gallery"
  on public.media_gallery for select
  using (true);

drop policy if exists "Authenticated admin can insert media_gallery" on public.media_gallery;
create policy "Authenticated admin can insert media_gallery"
  on public.media_gallery for insert
  to authenticated
  with check (true);

drop policy if exists "Authenticated admin can update media_gallery" on public.media_gallery;
create policy "Authenticated admin can update media_gallery"
  on public.media_gallery for update
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Authenticated admin can delete media_gallery" on public.media_gallery;
create policy "Authenticated admin can delete media_gallery"
  on public.media_gallery for delete
  to authenticated
  using (true);

-- ----------------------------------------------------------------------------
-- 5. Public Storage Bucket: portfolio-media
-- ----------------------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'portfolio-media',
  'portfolio-media',
  true,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp']
)
on conflict (id) do nothing;

drop policy if exists "Public can view portfolio-media" on storage.objects;
create policy "Public can view portfolio-media"
  on storage.objects for select
  using (bucket_id = 'portfolio-media');

drop policy if exists "Authenticated admin can upload to portfolio-media" on storage.objects;
create policy "Authenticated admin can upload to portfolio-media"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'portfolio-media');

drop policy if exists "Authenticated admin can update portfolio-media" on storage.objects;
create policy "Authenticated admin can update portfolio-media"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'portfolio-media');

drop policy if exists "Authenticated admin can delete portfolio-media" on storage.objects;
create policy "Authenticated admin can delete portfolio-media"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'portfolio-media');

-- ----------------------------------------------------------------------------
-- 6. Initial Seed Row for Profile Settings
-- ----------------------------------------------------------------------------
insert into public.profile_settings (
  id,
  full_name,
  subtitle,
  badge_text,
  tagline,
  bio_heading,
  bio_body,
  bio_highlight,
  profile_image_url,
  about_image_url
)
values (
  'default-profile',
  'حاجی افتخار حسین باؤ',
  'ڈائریکٹر اسپائر کالج ڈجکوٹ',
  'خدمتِ انسانیت کا مثالی مشن',
  'تعلیم، صاف پانی، باعزت روزگار اور خاموش فلاحِ عامہ کے ذریعے ڈجکوٹ اور گردونواح کے دیہات میں امید، وقار اور خوشحالی کی شمع روشن کرنے کا عزم۔',
  'خاموش خدمت، پائیدار اثرات اور ڈجکوٹ سے والہانہ وابستگی',
  'حاجی افتخار حسین باؤ ڈجکوٹ اور ملحقہ دیہات کی ایک باوقار، تعلیمی اور فلاحی شخصیت ہیں جنہوں نے اپنی زندگی کو بے لوث خدمتِ خلق اور فروغِ تعلیم کے لیے وقف کر رکھا ہے۔ بطور ڈائریکٹر اسپائر کالج ڈجکوٹ، وہ نوجوان نسل کو معیاری تعلیم اور فنی ہنر سے آراستہ کرنے کے ساتھ ساتھ سیکڑوں مستحق گھرانوں کی خاموش کفالت، دینی مراکز کی تعمیر، دیہات میں صاف پانی اور سولر ٹیوب ویلز کے جال، اور بے بس شہریوں کی داد رسی میں ہمہ وقت پیش پیش رہتے ہیں۔',
  'ان کی فلاحی خدمات کا محور نمائش نہیں بلکہ مستحقین کی عزتِ نفس کا تحفظ اور ایسے مستقل منصوبوں کی بنیاد رکھنا ہے جن سے نسلیں فیض یاب ہوں۔',
  '/assets/aistudio/FB_IMG_1795796027260_7dc4489d.jpg',
  '/images/aspire-college.jpg'
)
on conflict (id) do nothing;
