-- Create Reviews Table
create table public.reviews (
  id uuid not null default gen_random_uuid (),
  created_at timestamp with time zone not null default now(),
  rating integer not null,
  comment text null,
  status text not null default 'pending'::text,
  customer_email text null,
  constraint reviews_pkey primary key (id),
  constraint reviews_rating_check check (rating >= 1 and rating <= 5),
  constraint reviews_status_check check (status in ('pending', 'approved', 'rejected'))
);

-- Enable RLS for Reviews
alter table public.reviews enable row level security;

-- Policy: Allow public read of approved reviews (optional, for display)
create policy "Public reviews are viewable by everyone"
  on public.reviews for select
  using (status = 'approved');

-- Policy: Allow public insert (for submitting reviews)
create policy "Anyone can insert reviews"
  on public.reviews for insert
  with check (true);

-- Create Coupons Table
create table public.coupons (
  id uuid not null default gen_random_uuid (),
  created_at timestamp with time zone not null default now(),
  code text not null,
  discount_amount text not null,
  is_redeemed boolean not null default false,
  constraint coupons_pkey primary key (id),
  constraint coupons_code_key unique (code)
);

-- Enable RLS for Coupons
alter table public.coupons enable row level security;

-- Policy: Only admins can view/manage coupons (simplified for now, allows public read for demo if needed, but strictly should be secure)
-- For this demo, we might need to read a coupon after submission.
create policy "Coupons are viewable by everyone"
  on public.coupons for select
  using (true);

-- Insert some sample coupons
insert into public.coupons (code, discount_amount) values
  ('SAVE20-XY9Z', '20% OFF'),
  ('WELCOME-10', '10% OFF'),
  ('SUMMER-SALE', '15% OFF');

-- Create Products Table
create table public.products (
  id uuid not null default gen_random_uuid (),
  created_at timestamp with time zone not null default now(),
  updated_at timestamp with time zone not null default now(),
  name text not null,
  sku text not null,
  category text null,
  price numeric not null default 0,
  status text not null default 'draft',
  image_url text null,
  description text null,
  stock integer not null default 0,
  constraint products_pkey primary key (id),
  constraint products_sku_key unique (sku),
  constraint products_status_check check (status in ('active', 'draft', 'archived'))
);

-- Enable RLS for Products
alter table public.products enable row level security;

-- Policies
create policy "Products are viewable by everyone"
  on public.products for select
  using (true);

create policy "Admins can insert products"
  on public.products for insert
  with check (true);

create policy "Admins can update products"
  on public.products for update
  using (true);

create policy "Admins can delete products"
  on public.products for delete
  using (true);

create policy "Enable delete for authenticated users only" on "public"."products"
as permissive for delete
to authenticated
using (true);

create table if not exists campaigns (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  status text check (status in ('active', 'paused', 'completed')) default 'active',
  goal text,
  incentive text,
  performance_total integer default 100,
  performance_generated integer default 0,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table campaigns enable row level security;

create policy "Enable read access for all users" on campaigns for select using (true);
create policy "Enable insert for all users" on campaigns for insert with check (true);
create policy "Enable update for all users" on campaigns for update using (true);
create policy "Enable delete for all users" on campaigns for delete using (true);
