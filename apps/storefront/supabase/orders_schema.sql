-- ACOM Storefront: Orders table with strict Row Level Security (RLS)
-- Run once in Supabase SQL Editor:
-- https://supabase.com/dashboard/project/opahwgkmopmmwugxizvo/sql/new

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  order_id text not null unique,
  user_id uuid references auth.users(id) on delete set null,
  status text not null check (
    status in (
      'Pending COD Confirm',
      'PendingPayment',
      'PAID',
      'Shipped',
      'Delivered',
      'Cancelled'
    )
  ),
  payment_method text not null check (payment_method in ('COD', 'PREPAID_RAZORPAY')),
  items jsonb not null check (jsonb_typeof(items) = 'array'),
  subtotal_inr integer not null check (subtotal_inr >= 0),
  shipping_inr integer not null check (shipping_inr >= 0),
  total_inr integer not null check (total_inr > 0),
  customer_name text not null,
  phone text not null,
  email text,
  address_line1 text not null,
  city text not null,
  state text not null,
  pincode text not null,
  razorpay_order_id text,
  razorpay_payment_id text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists orders_user_created_idx
  on public.orders (user_id, created_at desc);

create or replace function public.set_orders_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_orders_updated_at on public.orders;
create trigger trg_orders_updated_at
  before update on public.orders
  for each row
  execute function public.set_orders_updated_at();

alter table public.orders enable row level security;

-- Strictly private reads: signed-in users can ONLY view their own orders.
drop policy if exists orders_select_own on public.orders;
create policy orders_select_own
  on public.orders
  for select
  to authenticated
  using (auth.uid() = user_id);

-- Signed-in users can insert only their own pending orders (never PAID/Shipped/Delivered).
drop policy if exists orders_insert_own on public.orders;
create policy orders_insert_own
  on public.orders
  for insert
  to authenticated
  with check (
    auth.uid() = user_id
    and status in ('Pending COD Confirm', 'PendingPayment')
  );

-- Guest checkout can insert pending orders with NULL user_id (cannot read/update/delete).
drop policy if exists orders_insert_guest on public.orders;
create policy orders_insert_guest
  on public.orders
  for insert
  to anon
  with check (
    user_id is null
    and status in ('Pending COD Confirm', 'PendingPayment')
  );

grant select, insert on public.orders to authenticated;
grant insert on public.orders to anon;
