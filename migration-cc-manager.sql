-- Cultural Center manager: a staff access level that sees only the Ajivasan
-- Cultural Center (Cube, Jam Pad, Stage 1, Stage 2, whole hall) and approves
-- or rejects its booking requests. Only widens the allowed roles; no data
-- changes.
alter table public.staff_users drop constraint if exists staff_users_role_check;
alter table public.staff_users
  add constraint staff_users_role_check check (role in ('super_admin', 'admin', 'staff', 'teacher', 'cc_manager'));

select 'Cultural Center manager role ready' as status;
