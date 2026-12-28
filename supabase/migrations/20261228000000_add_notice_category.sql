begin;

alter table public.notices
  add column if not exists category text not null default 'OFFICIAL'
    check (category in (
      'OFFICIAL',
      'ACADEMIC',
      'EVENT',
      'ADMISSIONS',
      'ALUMNI',
      'SPORTS'
    ));

commit;
