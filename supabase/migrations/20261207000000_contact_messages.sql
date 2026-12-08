-- Contact form storage for the portfolio.
--
-- Security model
--   * Row Level Security is ENABLED with NO policies, so the public
--     `anon` and `authenticated` roles can neither read nor write.
--   * Only the server (using the secret / service-role key, which bypasses
--     RLS) inserts rows, after validation, bot checks and rate limiting.
--   * Raw IP addresses are never stored — only a salted SHA-256 hash.

create table if not exists public.contact_messages (
  id           uuid primary key default gen_random_uuid(),
  created_at   timestamptz not null default now(),
  name         text not null check (char_length(name) between 2 and 80),
  email        text not null check (char_length(email) between 3 and 254),
  message      text not null check (char_length(message) between 10 and 2000),
  client_hash  text not null check (char_length(client_hash) = 64),
  user_agent   text check (char_length(user_agent) <= 300),
  status       text not null default 'new' check (status in ('new', 'read', 'archived'))
);

comment on table public.contact_messages is
  'Messages submitted through the portfolio contact form. Server-write only.';

-- Supports the durable per-client rate-limit query.
create index if not exists contact_messages_client_recent_idx
  on public.contact_messages (client_hash, created_at desc);

-- Inbox ordering.
create index if not exists contact_messages_created_idx
  on public.contact_messages (created_at desc);

alter table public.contact_messages enable row level security;

-- Belt and braces: remove any table privileges from public roles.
revoke all on table public.contact_messages from anon, authenticated;
