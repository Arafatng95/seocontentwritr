create table if not exists projects (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id),
  keyword text not null,
  country text not null,
  language text not null,
  created_at timestamp with time zone default now()
);

create table if not exists serp_results (
  id uuid primary key default gen_random_uuid(),
  project_id uuid references projects(id) on delete cascade,
  title text not null,
  url text not null,
  meta text,
  position integer not null
);

create table if not exists briefs (
  id uuid primary key default gen_random_uuid(),
  project_id uuid references projects(id) on delete cascade,
  brief_text text not null,
  created_at timestamp with time zone default now()
);

create table if not exists articles (
  id uuid primary key default gen_random_uuid(),
  project_id uuid references projects(id) on delete cascade,
  article_text text not null,
  created_at timestamp with time zone default now()
);
