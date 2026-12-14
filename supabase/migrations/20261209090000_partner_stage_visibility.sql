-- Each partner sees only the stages of an application that belong to it.
--   IET administrator: every stage.
--   LOTUS officer:     received, approved, declined and delivered (the last one for repayments).
--                      Device set-up, SIM activation and delivery are not LOTUS's business.
--   T2 desk:           device set up, SIM active, out for delivery and delivered. Never applicants
--                      still with LOTUS, or declined (names and phones stay masked).
--   Partnerships:      masked rows at every stage (it works with organisations and Champions).
-- Enforced here in the database so that no page or script can show more than the role may see.

create or replace function public.can_see_status(p_status public.application_status) returns boolean
language sql stable security definer set search_path = '' as $$
  select case public.current_staff_role()
    when 'iet_admin' then true
    when 'lotus_officer' then p_status in ('with_lotus', 'approved', 'declined', 'delivered')
    when 't2_desk' then p_status in ('device_setup', 'sim_active', 'out_for_delivery', 'delivered')
    when 'partnerships' then true
    else false
  end
$$;
revoke all on function public.can_see_status(public.application_status) from public, anon;
grant execute on function public.can_see_status(public.application_status) to authenticated;

-- Full-detail tables: LOTUS and IET only, and only for applications at a stage the role can see.
drop policy applications_select_staff on public.applications;
create policy applications_select_staff on public.applications for select to authenticated
  using (public.can_read_full_applications() and public.can_see_status(status));

-- The subquery on applications is itself filtered by the policy above.
drop policy items_select_staff on public.application_items;
create policy items_select_staff on public.application_items for select to authenticated
  using (public.can_read_full_applications() and exists (select 1 from public.applications a where a.id = application_id));

drop policy events_select_staff on public.application_events;
create policy events_select_staff on public.application_events for select to authenticated
  using (public.can_read_full_applications() and exists (select 1 from public.applications a where a.id = application_id));

drop policy notes_select_staff on public.application_notes;
create policy notes_select_staff on public.application_notes for select to authenticated
  using (public.can_read_full_applications() and exists (select 1 from public.applications a where a.id = application_id));

drop policy notes_insert_staff on public.application_notes;
create policy notes_insert_staff on public.application_notes for insert to authenticated
  with check (
    public.can_read_full_applications()
    and author_id = (select auth.uid())
    and exists (select 1 from public.applications a where a.id = application_id)
  );

drop policy schedules_select_staff on public.repayment_schedules;
create policy schedules_select_staff on public.repayment_schedules for select to authenticated
  using (public.can_read_full_applications() and exists (select 1 from public.applications a where a.id = application_id));

-- Customer records: only people whose application the role can see.
drop policy customers_select_staff on public.customers;
create policy customers_select_staff on public.customers for select to authenticated
  using (public.can_read_full_applications() and exists (select 1 from public.applications a where a.customer_id = customers.id));

drop policy consents_select_staff on public.consents;
create policy consents_select_staff on public.consents for select to authenticated
  using (public.can_read_full_applications() and exists (select 1 from public.applications a where a.customer_id = consents.customer_id));

drop policy eligibility_select_staff on public.eligibility_checks;
create policy eligibility_select_staff on public.eligibility_checks for select to authenticated
  using (
    public.current_staff_role() = 'iet_admin'
    or (
      public.can_read_full_applications()
      and customer_id is not null
      and exists (select 1 from public.applications a where a.customer_id = eligibility_checks.customer_id)
    )
  );

-- Masked view (T2 and partnerships): same columns as before, filtered by stage.
create or replace view public.applications_masked with (security_invoker = false) as
select
  a.id,
  a.code,
  a.status,
  a.period_months,
  a.delivery,
  a.created_at,
  a.updated_at,
  public.mask_name(c.full_name) as customer_name,
  public.mask_phone(c.phone) as customer_phone,
  c.state as customer_state,
  (select string_agg(d.name, ', ' order by d.name)
     from public.application_items i join public.devices d on d.id = i.device_id
    where i.application_id = a.id) as device_names
from public.applications a
join public.customers c on c.id = a.customer_id
where public.current_staff_role() in ('t2_desk', 'partnerships')
  and public.can_see_status(a.status);
