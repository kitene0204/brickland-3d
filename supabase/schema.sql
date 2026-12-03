-- ============================================================================
-- 브릭랜드 3D — 우리반 클라우드 저장 & 전시실 Supabase SQL 스키마
-- Supabase 대시보드 > SQL Editor에 그대로 붙여넣고 Run 버튼을 눌러 실행하세요!
-- ============================================================================

-- 1. 학생 계정 테이블 (반 코드 + 출석 번호 + 이름 + 4자리 PIN)
create table if not exists public.brickland_students (
  id uuid primary key default gen_random_uuid(),
  class_code text not null default 'brick1',
  student_number integer not null check (student_number >= 1 and student_number <= 50),
  student_name text not null,
  pin text not null check (char_length(pin) >= 4 and char_length(pin) <= 8),
  created_at timestamptz not null default now(),
  unique (class_code, student_number)
);

-- 2. 학생별 작업 중 자동 저장(이어서 하기) 테이블
create table if not exists public.brickland_drafts (
  student_id uuid primary key references public.brickland_students(id) on delete cascade,
  board_size integer not null default 16,
  bricks jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now()
);

-- 3. 우리반 공동 전시실 작품 테이블
create table if not exists public.brickland_gallery (
  id uuid primary key default gen_random_uuid(),
  class_code text not null default 'brick1',
  student_id uuid references public.brickland_students(id) on delete set null,
  student_number integer not null,
  student_name text not null,
  title text not null,
  thumbnail text not null default '',
  board_size integer not null default 16,
  bricks jsonb not null default '[]'::jsonb,
  likes integer not null default 0,
  created_at timestamptz not null default now()
);

create index if not exists idx_brickland_gallery_class_created
  on public.brickland_gallery (class_code, created_at desc);

-- 4. RLS(행 수준 보안) 활성화 및 교실용 접근 정책
alter table public.brickland_students enable row level security;
alter table public.brickland_drafts enable row level security;
alter table public.brickland_gallery enable row level security;

drop policy if exists "brickland_students_all" on public.brickland_students;
create policy "brickland_students_all"
  on public.brickland_students for all
  using (true) with check (true);

drop policy if exists "brickland_drafts_all" on public.brickland_drafts;
create policy "brickland_drafts_all"
  on public.brickland_drafts for all
  using (true) with check (true);

drop policy if exists "brickland_gallery_all" on public.brickland_gallery;
create policy "brickland_gallery_all"
  on public.brickland_gallery for all
  using (true) with check (true);
