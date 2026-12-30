create schema tet2027;
revoke all on schema tet2027 from public, anon, authenticated;
create table tet2027.cards (
  id uuid primary key default gen_random_uuid(),
  payload text not null check(octet_length(payload) between 40 and 400000),
  created_at timestamptz not null default now()
);
alter table tet2027.cards enable row level security;
revoke all on tet2027.cards from public,anon,authenticated;

create function public.tet2027_save(payload text) returns uuid
language plpgsql security definer set search_path = '' as $$
declare new_id uuid;
begin
  if octet_length(payload) not between 40 and 400000 or payload ~ '[^a-zA-Z0-9_-]' then
    raise exception 'Invalid card';
  end if;
  perform pg_advisory_xact_lock(20270206);
  if pg_total_relation_size('tet2027.cards') > 104857600 then
    raise exception 'Card storage full';
  end if;
  insert into tet2027.cards(payload) values ($1) returning id into new_id;
  return new_id;
end;
$$;
create function public.tet2027_read(card_id uuid) returns text
language sql stable security definer set search_path = '' as $$
  select payload from tet2027.cards where id = card_id;
$$;
revoke all on function public.tet2027_save(text), public.tet2027_read(uuid) from public,anon,authenticated;
grant execute on function public.tet2027_save(text), public.tet2027_read(uuid) to anon,authenticated;
