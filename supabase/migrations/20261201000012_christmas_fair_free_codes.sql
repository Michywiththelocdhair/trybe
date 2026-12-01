-- Christmas Fair: free entry codes for family tickets.
--
-- A family who enters a valid code (the list lives in
-- lib/christmas-fair/free-codes.ts and is checked by the website before this
-- is called) pays no entry donation. They can still choose an optional extra
-- donation:
--   * no extra donation -> create_christmas_fair_free_ticket confirms the
--     ticket straight away at £0, with no Stripe;
--   * an extra donation -> create_christmas_fair_ticket_hold (now taking the
--     code) holds the ticket with a £0 minimum, and Stripe charges just the
--     extra; the webhook confirms it as usual.
-- Codes can be used any number of times. Free tickets count towards the family
-- limit exactly like paid ones.
--
-- Run this BEFORE deploying the code that uses it.

alter table public.christmas_fair_tickets
  add column if not exists free_entry_code text;

comment on column public.christmas_fair_tickets.free_entry_code is
  'The free entry code the family used, if any. Such tickets are confirmed at £0 without Stripe.';

create or replace function public.create_christmas_fair_free_ticket(
  p_family_name text,
  p_email text,
  p_phone text,
  p_adult_count integer,
  p_child_count integer,
  p_free_entry_code text,
  p_terms_version text
)
returns public.christmas_fair_tickets
language plpgsql
security definer
set search_path = public
as $$
declare
  v_event events%rowtype;
  v_ticket christmas_fair_tickets;
  v_taken integer;
  v_email text := lower(trim(p_email));
  v_code text := upper(trim(p_free_entry_code));
begin
  select * into v_event from events where slug = 'christmas-fair-2026' for update;
  if not found or v_event.status <> 'published' then
    raise exception 'fair_not_open' using errcode = 'P0002';
  end if;
  if p_adult_count < 1 or p_child_count < 0 or p_adult_count + p_child_count > 8 then
    raise exception 'invalid_attendee_count' using errcode = 'P0001';
  end if;
  if v_code is null or v_code = '' then
    raise exception 'missing_free_entry_code' using errcode = 'P0007';
  end if;
  if v_event.event_date < (now() at time zone 'Europe/London')::date then
    raise exception 'ticket_sales_closed' using errcode = 'P0003';
  end if;
  if exists (
    select 1 from christmas_fair_tickets
     where event_id = v_event.id and lower(email) = v_email and status = 'confirmed'
  ) then
    raise exception 'family_ticket_already_exists' using errcode = 'P0005';
  end if;

  -- Drop any unpaid Stripe hold this family started before using a code.
  update christmas_fair_tickets set status = 'expired'
   where event_id = v_event.id and lower(email) = v_email and status = 'pending_payment';

  select count(*) into v_taken from christmas_fair_tickets
   where event_id = v_event.id
     and (status = 'confirmed' or (status = 'pending_payment' and expires_at > now()));
  if v_taken >= coalesce(v_event.max_family_tickets, 0) then
    raise exception 'family_capacity_reached' using errcode = 'P0004';
  end if;

  insert into christmas_fair_tickets (
    event_id, family_name, email, phone, adult_count, child_count, status,
    minimum_donation_pence, extra_donation_pence, amount_paid_pence,
    free_entry_code, terms_version, agreed_to_terms_at
  ) values (
    v_event.id, trim(p_family_name), v_email, nullif(trim(p_phone), ''),
    p_adult_count, p_child_count, 'confirmed',
    0, 0, 0,
    v_code, p_terms_version, now()
  ) returning * into v_ticket;
  return v_ticket;
end;
$$;

revoke all on function public.create_christmas_fair_free_ticket(text, text, text, integer, integer, text, text)
  from public, anon, authenticated;
grant execute on function public.create_christmas_fair_free_ticket(text, text, text, integer, integer, text, text)
  to service_role;

-- The paid hold now takes an optional free entry code. With a code the
-- minimum donation is £0, so Stripe charges only the extra donation.
drop function if exists public.create_christmas_fair_ticket_hold(text, text, text, integer, integer, integer, text, integer);

create or replace function public.create_christmas_fair_ticket_hold(
  p_family_name text,
  p_email text,
  p_phone text,
  p_adult_count integer,
  p_child_count integer,
  p_extra_donation_pence integer,
  p_terms_version text,
  p_hold_minutes integer,
  p_free_entry_code text default null
)
returns public.christmas_fair_tickets
language plpgsql
security definer
set search_path = public
as $$
declare
  v_event events%rowtype;
  v_ticket christmas_fair_tickets;
  v_taken integer;
  v_email text := lower(trim(p_email));
  v_code text := nullif(upper(trim(coalesce(p_free_entry_code, ''))), '');
begin
  select * into v_event from events where slug = 'christmas-fair-2026' for update;
  if not found or v_event.status <> 'published' then
    raise exception 'fair_not_open' using errcode = 'P0002';
  end if;
  if p_adult_count < 1 or p_child_count < 0 or p_adult_count + p_child_count > 8 then
    raise exception 'invalid_attendee_count' using errcode = 'P0001';
  end if;
  if p_extra_donation_pence < 0 or p_extra_donation_pence > 50000 then
    raise exception 'invalid_donation' using errcode = 'P0006';
  end if;
  -- Tickets stay on sale through the day of the fair, until they sell out.
  if v_event.event_date < (now() at time zone 'Europe/London')::date then
    raise exception 'ticket_sales_closed' using errcode = 'P0003';
  end if;
  if exists (
    select 1 from christmas_fair_tickets
     where event_id = v_event.id and lower(email) = v_email and status = 'confirmed'
  ) then
    raise exception 'family_ticket_already_exists' using errcode = 'P0005';
  end if;

  -- A family retrying checkout replaces its own earlier, unpaid hold.
  update christmas_fair_tickets set status = 'expired'
   where event_id = v_event.id and lower(email) = v_email and status = 'pending_payment';

  select count(*) into v_taken from christmas_fair_tickets
   where event_id = v_event.id
     and (status = 'confirmed' or (status = 'pending_payment' and expires_at > now()));
  if v_taken >= coalesce(v_event.max_family_tickets, 0) then
    raise exception 'family_capacity_reached' using errcode = 'P0004';
  end if;

  insert into christmas_fair_tickets (
    event_id, family_name, email, phone, adult_count, child_count, status,
    minimum_donation_pence, extra_donation_pence, expires_at,
    free_entry_code, terms_version, agreed_to_terms_at
  ) values (
    v_event.id, trim(p_family_name), v_email, nullif(trim(p_phone), ''),
    p_adult_count, p_child_count, 'pending_payment',
    case when v_code is null then p_adult_count * 200 + p_child_count * 100 else 0 end,
    p_extra_donation_pence,
    now() + make_interval(mins => greatest(p_hold_minutes, 1)),
    v_code, p_terms_version, now()
  ) returning * into v_ticket;
  return v_ticket;
end;
$$;

revoke all on function public.create_christmas_fair_ticket_hold(text, text, text, integer, integer, integer, text, integer, text)
  from public, anon, authenticated;
grant execute on function public.create_christmas_fair_ticket_hold(text, text, text, integer, integer, integer, text, integer, text)
  to service_role;

-- New editable email: the ticket confirmation for free-code families.
alter table public.email_log
  drop constraint if exists email_log_template_check;
alter table public.email_log
  add constraint email_log_template_check
  check (template in (
    'confirmation', 'reminder_48h', 'day_of', 'thank_you',
    'waitlist_opened', 'receipt', 'admin_booking',
    'fair_ticket_confirmation', 'fair_ticket_free_confirmation', 'fair_ticket_reminder',
    'fair_vendor_received', 'fair_vendor_approved', 'fair_vendor_declined',
    'fair_vendor_paid', 'fair_admin_notice', 'other'
  ));

alter table public.email_templates
  drop constraint if exists email_templates_key_check;
alter table public.email_templates
  add constraint email_templates_key_check check (key in (
    'fair_ticket_confirmation', 'fair_ticket_free_confirmation', 'fair_ticket_reminder',
    'fair_vendor_received', 'fair_vendor_approved', 'fair_vendor_declined',
    'fair_vendor_paid'
  ));
