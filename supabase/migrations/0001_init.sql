-- PRISM-AI 초기 스키마
-- 익명 단일 제출. RLS 활성. 쓰기/읽기 모두 service role 전용.

create extension if not exists "pgcrypto";

-- ────────────────────────────────────────────────────
-- assessments: 한 번의 AI 리터러시 진단
-- ────────────────────────────────────────────────────
create table public.assessments (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  expires_at timestamptz not null default (now() + interval '7 days'),
  ip_hash text not null,                           -- SHA-256(ip + salt)
  user_agent_hash text,                            -- SHA-256(ua + salt)
  responses jsonb not null,                        -- { "AI_U1": 1~5, ... }
  scores jsonb not null,                           -- { U,P,V,E,X,L: 0~100 }
  persona text not null,                           -- 페르소나 id
  locale text not null default 'ko',
  consent_version text not null default 'v1'
);
create index assessments_ip_hash_idx   on public.assessments (ip_hash);
create index assessments_expires_at_idx on public.assessments (expires_at);
create index assessments_created_at_idx on public.assessments (created_at desc);

-- ────────────────────────────────────────────────────
-- RLS — 익명 read/write 차단. 모든 작업은 service role 경유.
-- ────────────────────────────────────────────────────
alter table public.assessments enable row level security;

-- 정책 없음 = 익명 차단. service role은 RLS 우회.

-- ────────────────────────────────────────────────────
-- 7일 경과 레코드 자동 삭제용 함수 (cron으로 호출)
-- ────────────────────────────────────────────────────
create or replace function public.purge_expired_assessments()
returns void
language sql
security definer
as $$
  delete from public.assessments where expires_at < now();
$$;

-- 필요 시 Supabase 대시보드의 pg_cron extension으로:
--   select cron.schedule('purge-assessments', '0 3 * * *', $$select public.purge_expired_assessments();$$);
