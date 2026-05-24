create extension if not exists pgcrypto;
create extension if not exists citext;

create or replace function set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create table if not exists users (
  id uuid primary key default gen_random_uuid(),
  name varchar(120) not null,
  email citext not null,
  password_hash text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint users_name_not_blank check (char_length(trim(name)) >= 2),
  constraint users_email_not_blank check (char_length(trim(email::text)) >= 3),
  constraint users_password_hash_not_blank check (char_length(trim(password_hash)) >= 20),
  constraint users_email_unique unique (email)
);

create table if not exists categories (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  name varchar(80) not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint categories_user_fk
    foreign key (user_id)
    references users(id)
    on delete cascade,
  constraint categories_name_not_blank check (char_length(trim(name)) >= 2),
  constraint categories_user_name_unique unique (user_id, name),
  constraint categories_user_id_id_unique unique (user_id, id)
);

create table if not exists tasks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  category_id uuid,
  title varchar(160) not null,
  description text,
  status varchar(20) not null default 'pendiente',
  due_date timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint tasks_user_fk
    foreign key (user_id)
    references users(id)
    on delete cascade,
  constraint tasks_user_category_fk
    foreign key (user_id, category_id)
    references categories(user_id, id)
    on update cascade
    on delete restrict,
  constraint tasks_title_not_blank check (char_length(trim(title)) >= 1),
  constraint tasks_description_not_blank check (
    description is null or char_length(trim(description)) >= 1
  ),
  constraint tasks_status_valid check (
    status in ('pendiente', 'en proceso', 'completada')
  )
);

create index if not exists idx_categories_user_id on categories(user_id);
create index if not exists idx_tasks_user_id on tasks(user_id);
create index if not exists idx_tasks_user_created_at on tasks(user_id, created_at desc);
create index if not exists idx_tasks_user_status on tasks(user_id, status);
create index if not exists idx_tasks_user_category_id on tasks(user_id, category_id)
where category_id is not null;
create index if not exists idx_tasks_user_due_date on tasks(user_id, due_date)
where due_date is not null;

drop trigger if exists users_set_updated_at on users;
create trigger users_set_updated_at
before update on users
for each row
execute function set_updated_at();

drop trigger if exists categories_set_updated_at on categories;
create trigger categories_set_updated_at
before update on categories
for each row
execute function set_updated_at();

drop trigger if exists tasks_set_updated_at on tasks;
create trigger tasks_set_updated_at
before update on tasks
for each row
execute function set_updated_at();
