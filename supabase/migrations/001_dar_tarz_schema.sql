create extension if not exists "pgcrypto";

create type public.order_status as enum (
  'new',
  'pending_payment',
  'confirmed',
  'in_progress',
  'finished',
  'delivered',
  'cancelled'
);

create type public.comment_status as enum ('pending', 'approved', 'rejected');
create type public.payment_method as enum ('cih', 'wakala', 'cod', 'online', 'whatsapp');
create type public.payment_status as enum ('pending', 'received', 'failed', 'refunded');
create type public.fabric_option as enum ('client_fabric', 'dar_tarz_fabric');
create type public.admin_role as enum ('admin', 'editor');

create table public.admins (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  role public.admin_role not null default 'admin',
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.categories (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name_fr text not null,
  name_ar text not null,
  description_fr text,
  description_ar text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table public.products (
  id uuid primary key default gen_random_uuid(),
  category_id uuid references public.categories(id) on delete set null,
  slug text not null unique,
  title_fr text not null,
  title_ar text not null,
  price_mad integer not null check (price_mad >= 0),
  description_fr text not null,
  description_ar text not null,
  embroidery_type_fr text not null,
  embroidery_type_ar text not null,
  production_time_days integer not null default 10 check (production_time_days > 0),
  available_colors text[] not null default '{}',
  fabric_options public.fabric_option[] not null default array['client_fabric']::public.fabric_option[],
  tags text[] not null default '{}',
  featured boolean not null default false,
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.product_images (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  url text not null,
  alt_fr text,
  alt_ar text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table public.orders (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null,
  phone text not null,
  city text not null,
  details text,
  status public.order_status not null default 'new',
  payment_method public.payment_method not null default 'whatsapp',
  payment_proof_url text,
  total_mad integer not null default 0 check (total_mad >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id uuid references public.products(id) on delete set null,
  product_title text not null,
  color text not null,
  fabric_option public.fabric_option not null,
  quantity integer not null default 1 check (quantity > 0),
  unit_price_mad integer not null check (unit_price_mad >= 0),
  created_at timestamptz not null default now()
);

create table public.payments (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  method public.payment_method not null,
  status public.payment_status not null default 'pending',
  amount_mad integer not null check (amount_mad >= 0),
  proof_url text,
  created_at timestamptz not null default now()
);

create table public.comments (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  name text not null,
  body text not null,
  status public.comment_status not null default 'pending',
  admin_reply text,
  created_at timestamptz not null default now()
);

create table public.settings (
  key text primary key,
  value jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create or replace function public.touch_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger products_touch_updated_at
before update on public.products
for each row execute function public.touch_updated_at();

create trigger orders_touch_updated_at
before update on public.orders
for each row execute function public.touch_updated_at();

create or replace function public.is_admin()
returns boolean
language sql
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.admins
    where id = auth.uid()
      and active = true
  );
$$;

alter table public.admins enable row level security;
alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.product_images enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.payments enable row level security;
alter table public.comments enable row level security;
alter table public.settings enable row level security;

create policy "Admins can read own admin profile"
on public.admins for select
to authenticated
using (id = auth.uid() or public.is_admin());

create policy "Admins manage admins"
on public.admins for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

create policy "Public reads categories"
on public.categories for select
to anon, authenticated
using (true);

create policy "Admins manage categories"
on public.categories for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

create policy "Public reads published products"
on public.products for select
to anon, authenticated
using (published = true);

create policy "Admins manage products"
on public.products for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

create policy "Public reads images for published products"
on public.product_images for select
to anon, authenticated
using (
  exists (
    select 1
    from public.products
    where products.id = product_images.product_id
      and products.published = true
  )
);

create policy "Admins manage product images"
on public.product_images for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

create policy "Admins manage orders"
on public.orders for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

create policy "Admins manage order items"
on public.order_items for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

create policy "Admins manage payments"
on public.payments for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

create policy "Public inserts comments for moderation"
on public.comments for insert
to anon, authenticated
with check (status = 'pending');

create policy "Public reads approved comments"
on public.comments for select
to anon, authenticated
using (status = 'approved');

create policy "Admins manage comments"
on public.comments for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

create policy "Admins manage settings"
on public.settings for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  ('product-images', 'product-images', true, 10485760, array['image/jpeg', 'image/png', 'image/webp']),
  ('payment-proofs', 'payment-proofs', false, 10485760, array['image/jpeg', 'image/png', 'image/webp', 'application/pdf'])
on conflict (id) do nothing;

create policy "Public reads product image storage"
on storage.objects for select
to anon, authenticated
using (bucket_id = 'product-images');

create policy "Admins upload product images"
on storage.objects for insert
to authenticated
with check (bucket_id = 'product-images' and public.is_admin());

create policy "Admins update product images"
on storage.objects for update
to authenticated
using (bucket_id = 'product-images' and public.is_admin())
with check (bucket_id = 'product-images' and public.is_admin());

create policy "Admins delete product images"
on storage.objects for delete
to authenticated
using (bucket_id = 'product-images' and public.is_admin());

create policy "Admins read payment proofs"
on storage.objects for select
to authenticated
using (bucket_id = 'payment-proofs' and public.is_admin());
