create table public.products (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  active boolean not null default true,
  is_example boolean not null default false -- produto fictício, só para desenvolvimento
);
alter table public.products enable row level security;
-- O público nunca enxerga exemplos nem inativos
create policy leitura_publica on public.products for select using (active and not is_example);
grant select on public.products to anon, authenticated;
