
-- 1) Enable fuzzy search for disease names
create extension if not exists pg_trgm with schema public;

-- 2) Disease master table
create table if not exists public.medicine_catalog_diseases (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  disease_type text,
  created_at timestamptz not null default now()
);

-- 3) Medicine items table (two rows per disease: ordinal = 1 or 2)
create table if not exists public.medicine_catalog_items (
  id uuid primary key default gen_random_uuid(),
  disease_id uuid not null references public.medicine_catalog_diseases(id) on delete cascade,
  brand_name text not null,
  generic_name text,
  dosage text,
  frequency text,
  duration text,
  description text,
  side_effects text,
  precautions text,
  ordinal smallint not null default 1 check (ordinal in (1,2)),
  region text not null default 'IN',
  created_at timestamptz not null default now()
);

-- 4) RLS: public read-only (no write policies created)
alter table public.medicine_catalog_diseases enable row level security;
alter table public.medicine_catalog_items enable row level security;

do $$
begin
  if not exists (
    select 1 from pg_policies 
    where schemaname = 'public' and tablename = 'medicine_catalog_diseases' and policyname = 'Public can read diseases'
  ) then
    create policy "Public can read diseases"
      on public.medicine_catalog_diseases
      for select
      using (true);
  end if;

  if not exists (
    select 1 from pg_policies 
    where schemaname = 'public' and tablename = 'medicine_catalog_items' and policyname = 'Public can read medicines'
  ) then
    create policy "Public can read medicines"
      on public.medicine_catalog_items
      for select
      using (true);
  end if;
end $$;

-- 5) Indexes for performance and fuzzy search
create index if not exists idx_mcd_name_trgm on public.medicine_catalog_diseases using gin (name gin_trgm_ops);
create index if not exists idx_mci_disease_ordinal on public.medicine_catalog_items (disease_id, ordinal);
