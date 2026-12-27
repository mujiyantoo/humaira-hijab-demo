-- Humaira Hijab — skema awal (Supabase / PostgreSQL)
-- Jalankan di Supabase SQL Editor. Aman diulang (idempotent).

create extension if not exists "pgcrypto";

-- ── Katalog ────────────────────────────────────────────────────────────────
create table if not exists categories (
  id          uuid primary key default gen_random_uuid(),
  slug        text unique not null,
  name        text not null,
  parent      text,
  sort_order  int  not null default 0,
  created_at  timestamptz not null default now()
);

create table if not exists colors (
  id          uuid primary key default gen_random_uuid(),
  name        text unique not null,
  hex         text not null,
  group_name  text,
  created_at  timestamptz not null default now()
);

create table if not exists products (
  id          uuid primary key default gen_random_uuid(),
  slug        text unique not null,
  name        text not null,
  description text,
  category_id uuid references categories(id) on delete set null,
  material    text,
  labels      text[] not null default '{}',
  is_family   boolean not null default false,
  is_active   boolean not null default true,
  created_at  timestamptz not null default now()
);

create table if not exists product_variants (
  id          uuid primary key default gen_random_uuid(),
  product_id  uuid not null references products(id) on delete cascade,
  color_id    uuid references colors(id) on delete set null,
  size        text not null,
  sku         text unique,
  price       numeric(12,2) not null check (price >= 0),
  stock       int not null default 0 check (stock >= 0),
  created_at  timestamptz not null default now(),
  unique (product_id, color_id, size)
);

create table if not exists collections (
  id          uuid primary key default gen_random_uuid(),
  slug        text unique not null,
  name        text not null,
  kind        text not null default 'occasion', -- occasion | seasonal
  starts_at   timestamptz,
  ends_at     timestamptz,
  sort_order  int not null default 0,
  created_at  timestamptz not null default now()
);

create table if not exists collection_products (
  collection_id uuid not null references collections(id) on delete cascade,
  product_id    uuid not null references products(id) on delete cascade,
  primary key (collection_id, product_id)
);

-- ── Ukuran & umpan balik fit ───────────────────────────────────────────────
create table if not exists size_charts (
  id          uuid primary key default gen_random_uuid(),
  category_id uuid references categories(id) on delete cascade,
  size        text not null,
  chest_cm    text,
  length_cm   text,
  sleeve_cm   text,
  note        text,
  unique (category_id, size)
);

create table if not exists fit_feedback (
  id          uuid primary key default gen_random_uuid(),
  product_id  uuid not null references products(id) on delete cascade,
  size        text not null,
  fit         text not null check (fit in ('kekecilan','pas','kebesaran')),
  height_cm   int,
  weight_kg   int,
  created_at  timestamptz not null default now()
);

-- ── Pelanggan & pesanan ────────────────────────────────────────────────────
create table if not exists customers (
  id          uuid primary key default gen_random_uuid(),
  auth_uid    uuid unique,              -- referensi auth.users bila memakai Supabase Auth
  name        text,
  phone       text unique,
  email       text,
  created_at  timestamptz not null default now()
);

create table if not exists addresses (
  id          uuid primary key default gen_random_uuid(),
  customer_id uuid not null references customers(id) on delete cascade,
  label       text,
  recipient   text not null,
  phone       text not null,
  line        text not null,
  district    text,
  city        text not null,
  province    text not null,
  postal_code text,
  is_default  boolean not null default false
);

create table if not exists orders (
  id            uuid primary key default gen_random_uuid(),
  order_no      text unique not null,
  customer_id   uuid references customers(id) on delete set null,
  status        text not null default 'pending'
                check (status in ('pending','paid','packed','shipped','delivered','cancelled','returned')),
  subtotal      numeric(12,2) not null default 0,
  discount      numeric(12,2) not null default 0,
  shipping_cost numeric(12,2) not null default 0,
  total         numeric(12,2) not null default 0,
  gift_wrap     boolean not null default false,
  gift_note     text,
  hide_price    boolean not null default false,
  created_at    timestamptz not null default now()
);

create table if not exists order_items (
  id          uuid primary key default gen_random_uuid(),
  order_id    uuid not null references orders(id) on delete cascade,
  variant_id  uuid references product_variants(id) on delete set null,
  name_snap   text not null,
  color_snap  text,
  size_snap   text,
  qty         int not null check (qty > 0),
  price       numeric(12,2) not null
);

create table if not exists payments (
  id          uuid primary key default gen_random_uuid(),
  order_id    uuid not null references orders(id) on delete cascade,
  provider    text not null default 'doku',
  method      text,
  amount      numeric(12,2) not null,
  status      text not null default 'pending',
  external_id text,
  paid_at     timestamptz,
  raw         jsonb
);

create table if not exists shipments (
  id          uuid primary key default gen_random_uuid(),
  order_id    uuid not null references orders(id) on delete cascade,
  courier     text,
  service     text,
  tracking_no text,
  status      text,
  shipped_at  timestamptz,
  delivered_at timestamptz
);

create table if not exists returns (
  id          uuid primary key default gen_random_uuid(),
  order_id    uuid not null references orders(id) on delete cascade,
  reason      text not null,
  photo_url   text,
  status      text not null default 'requested',
  created_at  timestamptz not null default now()
);

-- ── Family Builder ─────────────────────────────────────────────────────────
create table if not exists family_sets (
  id          uuid primary key default gen_random_uuid(),
  customer_id uuid references customers(id) on delete cascade,
  product_id  uuid not null references products(id) on delete cascade,
  name        text,
  created_at  timestamptz not null default now()
);

create table if not exists family_members (
  id            uuid primary key default gen_random_uuid(),
  family_set_id uuid not null references family_sets(id) on delete cascade,
  role          text not null check (role in ('Ayah','Ibu','Anak','Bayi')),
  age_years     int,
  height_cm     int,
  size          text not null
);

-- ── Promo & poin ───────────────────────────────────────────────────────────
create table if not exists vouchers (
  id          uuid primary key default gen_random_uuid(),
  code        text unique not null,
  kind        text not null check (kind in ('percent','amount','free_shipping')),
  value       numeric(12,2) not null default 0,
  min_spend   numeric(12,2) not null default 0,
  starts_at   timestamptz,
  ends_at     timestamptz,
  quota       int,
  used        int not null default 0,
  is_active   boolean not null default true
);

create table if not exists points_ledger (
  id          uuid primary key default gen_random_uuid(),
  customer_id uuid not null references customers(id) on delete cascade,
  delta       int not null,
  reason      text not null,
  expires_at  timestamptz,
  created_at  timestamptz not null default now()
);

create table if not exists wishlists (
  customer_id uuid not null references customers(id) on delete cascade,
  product_id  uuid not null references products(id) on delete cascade,
  created_at  timestamptz not null default now(),
  primary key (customer_id, product_id)
);

-- ── Indeks bantu ───────────────────────────────────────────────────────────
create index if not exists idx_products_category on products(category_id);
create index if not exists idx_variants_product on product_variants(product_id);
create index if not exists idx_variants_color on product_variants(color_id);
create index if not exists idx_orders_customer on orders(customer_id);
create index if not exists idx_orders_status on orders(status);
create index if not exists idx_order_items_order on order_items(order_id);

-- ── Row Level Security ─────────────────────────────────────────────────────
-- Katalog boleh dibaca publik; data pribadi hanya lewat service role / server.
alter table products          enable row level security;
alter table product_variants  enable row level security;
alter table categories        enable row level security;
alter table colors            enable row level security;
alter table collections       enable row level security;
alter table collection_products enable row level security;
alter table size_charts       enable row level security;
alter table fit_feedback      enable row level security;

do $$
begin
  if not exists (select 1 from pg_policies where tablename='products' and policyname='products_public_read') then
    create policy products_public_read on products for select using (is_active);
  end if;
  if not exists (select 1 from pg_policies where tablename='product_variants' and policyname='variants_public_read') then
    create policy variants_public_read on product_variants for select using (true);
  end if;
  if not exists (select 1 from pg_policies where tablename='categories' and policyname='categories_public_read') then
    create policy categories_public_read on categories for select using (true);
  end if;
  if not exists (select 1 from pg_policies where tablename='colors' and policyname='colors_public_read') then
    create policy colors_public_read on colors for select using (true);
  end if;
  if not exists (select 1 from pg_policies where tablename='collections' and policyname='collections_public_read') then
    create policy collections_public_read on collections for select using (true);
  end if;
  if not exists (select 1 from pg_policies where tablename='collection_products' and policyname='collection_products_public_read') then
    create policy collection_products_public_read on collection_products for select using (true);
  end if;
  if not exists (select 1 from pg_policies where tablename='size_charts' and policyname='size_charts_public_read') then
    create policy size_charts_public_read on size_charts for select using (true);
  end if;
  if not exists (select 1 from pg_policies where tablename='fit_feedback' and policyname='fit_feedback_public_read') then
    create policy fit_feedback_public_read on fit_feedback for select using (true);
  end if;
end $$;
