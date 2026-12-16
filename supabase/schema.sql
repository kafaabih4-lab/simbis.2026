create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  role text not null check (role in ('customer', 'b2b', 'seller', 'admin')),
  email text not null unique,
  display_name text not null,
  store_name text,
  business_name text,
  phone text not null default '',
  address text not null default '',
  partner_type text not null default '',
  partner_products text not null default '',
  capacity text not null default '',
  account_status text not null default 'Menunggu',
  created_at timestamptz not null default now()
);

alter table public.profiles add column if not exists phone text not null default '';
alter table public.profiles add column if not exists address text not null default '';
alter table public.profiles add column if not exists partner_type text not null default '';
alter table public.profiles add column if not exists partner_products text not null default '';
alter table public.profiles add column if not exists capacity text not null default '';

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin' and account_status = 'Aktif'
  );
$$;

create or replace function public.prevent_profile_role_escalation()
returns trigger
language plpgsql
security invoker
set search_path = public
as $$
begin
  if auth.uid() is not null and not public.is_admin() then
    if new.role <> old.role
      or new.account_status <> old.account_status
      or new.email <> old.email then
      raise exception 'Perubahan peran, status, dan email akun harus diproses administrator.';
    end if;
  end if;
  return new;
end;
$$;

drop trigger if exists prevent_profile_role_escalation on public.profiles;
create trigger prevent_profile_role_escalation
  before update on public.profiles
  for each row execute procedure public.prevent_profile_role_escalation();

create or replace function public.create_profile_for_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  requested_role text := coalesce(new.raw_user_meta_data ->> 'role', 'customer');
begin
  if requested_role not in ('customer', 'b2b', 'seller') then
    requested_role := 'customer';
  end if;

  insert into public.profiles (
    id, role, email, display_name, store_name, business_name,
    phone, address, partner_type, partner_products, capacity, account_status
  )
  values (
    new.id,
    requested_role,
    new.email,
    coalesce(nullif(new.raw_user_meta_data ->> 'display_name', ''), split_part(new.email, '@', 1)),
    nullif(new.raw_user_meta_data ->> 'store_name', ''),
    nullif(new.raw_user_meta_data ->> 'business_name', ''),
    coalesce(new.raw_user_meta_data ->> 'phone', ''),
    coalesce(new.raw_user_meta_data ->> 'address', ''),
    coalesce(new.raw_user_meta_data ->> 'partner_type', ''),
    coalesce(new.raw_user_meta_data ->> 'partner_products', ''),
    coalesce(new.raw_user_meta_data ->> 'capacity', ''),
    case when requested_role = 'customer' then 'Aktif' else 'Menunggu' end
  );
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.create_profile_for_new_user();

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  seller_id uuid not null references public.profiles(id) on delete cascade,
  seller_name text not null default '',
  name text not null,
  category text not null check (category in ('Hasil Laut', 'Sayuran', 'Buah', 'Bahan Pokok', 'Rempah')),
  grade text not null default 'A' check (grade in ('A', 'B', 'C')),
  price numeric(14, 2) not null check (price > 0),
  unit text not null,
  stock integer not null default 0 check (stock >= 0),
  moq integer not null default 1 check (moq > 0),
  wholesale_tiers jsonb not null default '[]'::jsonb,
  location text,
  harvest_date date,
  freshness text,
  description text not null default '',
  image_path text,
  video_path text,
  qc_status text not null default 'Menunggu Pemeriksaan'
    check (qc_status in ('Menunggu Pemeriksaan', 'Lolos QC', 'Tidak Lolos QC')),
  qc_note text not null default '',
  is_active boolean not null default false,
  reviewed_by uuid references public.profiles(id),
  reviewed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.products add column if not exists seller_name text not null default '';

create index if not exists products_seller_id_idx on public.products (seller_id);
create index if not exists products_marketplace_idx on public.products (qc_status, is_active, created_at desc);

create or replace function public.protect_seller_product_changes()
returns trigger
language plpgsql
security invoker
set search_path = public
as $$
begin
  if public.is_admin() then
    new.reviewed_by := auth.uid();
  end if;
  if not public.is_admin() then
    if tg_op = 'INSERT' then
      new.seller_id := auth.uid();
    elsif old.seller_id <> auth.uid() then
      raise exception 'Produk ini bukan milik akun Anda.';
    else
      new.seller_id := old.seller_id;
    end if;
    new.seller_name := coalesce(
      (select store_name from public.profiles where id = auth.uid()),
      (select display_name from public.profiles where id = auth.uid()),
      'Mitra AgriSea'
    );
    new.qc_status := 'Menunggu Pemeriksaan';
    new.qc_note := '';
    new.is_active := false;
    new.reviewed_by := null;
    new.reviewed_at := null;
  end if;
  new.updated_at := now();
  return new;
end;
$$;

drop trigger if exists protect_seller_product_changes on public.products;
create trigger protect_seller_product_changes
  before insert or update on public.products
  for each row execute procedure public.protect_seller_product_changes();

alter table public.profiles enable row level security;
alter table public.products enable row level security;

drop policy if exists "Profiles visible to owner and admins" on public.profiles;
create policy "Profiles visible to owner and admins"
  on public.profiles for select
  using (id = auth.uid() or public.is_admin());

drop policy if exists "Users update own profile" on public.profiles;
create policy "Users update own profile"
  on public.profiles for update
  using (id = auth.uid())
  with check (id = auth.uid() and role <> 'admin');

drop policy if exists "Admins update profiles" on public.profiles;
create policy "Admins update profiles"
  on public.profiles for update
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Marketplace and owners read products" on public.products;
create policy "Marketplace and owners read products"
  on public.products for select
  using (
    (qc_status = 'Lolos QC' and is_active)
    or seller_id = auth.uid()
    or public.is_admin()
  );

drop policy if exists "Sellers submit own products" on public.products;
create policy "Sellers submit own products"
  on public.products for insert
  with check (
    seller_id = auth.uid()
    and exists (select 1 from public.profiles where id = auth.uid() and role = 'seller')
  );

drop policy if exists "Sellers edit own and admins manage products" on public.products;
create policy "Sellers edit own and admins manage products"
  on public.products for update
  using (seller_id = auth.uid() or public.is_admin())
  with check (seller_id = auth.uid() or public.is_admin());

drop policy if exists "Sellers delete own and admins manage products" on public.products;
create policy "Sellers delete own and admins manage products"
  on public.products for delete
  using (seller_id = auth.uid() or public.is_admin());

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'product-media',
  'product-media',
  true,
  52428800,
  array['image/jpeg', 'image/png', 'image/webp', 'video/mp4', 'video/webm']
)
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Product media is publicly readable" on storage.objects;
create policy "Product media is publicly readable"
  on storage.objects for select
  using (bucket_id = 'product-media');

drop policy if exists "Sellers upload media to their folder" on storage.objects;
create policy "Sellers upload media to their folder"
  on storage.objects for insert to authenticated
  with check (
    bucket_id = 'product-media'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

drop policy if exists "Owners and admins delete product media" on storage.objects;
create policy "Owners and admins delete product media"
  on storage.objects for delete to authenticated
  using (
    bucket_id = 'product-media'
    and ((storage.foldername(name))[1] = auth.uid()::text or public.is_admin())
  );

do $$
begin
  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'profiles'
  ) then
    alter publication supabase_realtime add table public.profiles;
  end if;
  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'products'
  ) then
    alter publication supabase_realtime add table public.products;
  end if;
end
$$;
