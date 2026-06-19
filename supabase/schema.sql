-- =============================================================
-- Wall of Shame — Supabase Schema
-- Run this once in the Supabase SQL editor for your project.
-- =============================================================

-- ── Tables ────────────────────────────────────────────────────

create table if not exists public.products (
  id               uuid        primary key default gen_random_uuid(),
  name_en          text        not null,
  name_vi          text        not null,
  url              text        not null,
  description_en   text        not null,
  description_vi   text        not null,
  uselessness_score smallint   not null check (uselessness_score between 1 and 10),
  svg_key          text        not null default 'robot-crying',
  created_at       timestamptz not null default now()
);

create table if not exists public.votes (
  id          uuid        primary key default gen_random_uuid(),
  product_id  uuid        not null references public.products(id) on delete cascade,
  voter_id    text        not null,
  created_at  timestamptz not null default now(),
  constraint  votes_product_voter_unique unique (product_id, voter_id)
);

-- ── Row-Level Security ────────────────────────────────────────

alter table public.products enable row level security;
alter table public.votes    enable row level security;

-- Products: public read + insert (auth to be added later)
create policy "anon_read_products"   on public.products for select using (true);
create policy "anon_insert_products" on public.products for insert with check (true);

-- Votes: public read + insert + delete (keyed by voter_id client-side)
create policy "anon_read_votes"   on public.votes for select using (true);
create policy "anon_insert_votes" on public.votes for insert with check (true);
create policy "anon_delete_votes" on public.votes for delete using (true);

-- ── View: products with live vote count ───────────────────────

create or replace view public.products_with_votes as
  select
    p.id,
    p.name_en,
    p.name_vi,
    p.url,
    p.description_en,
    p.description_vi,
    p.uselessness_score,
    p.svg_key,
    p.created_at,
    coalesce(count(v.id), 0)::int as vote_count
  from public.products p
  left join public.votes v on v.product_id = p.id
  group by p.id;

-- Grant anon read on the view
grant select on public.products_with_votes to anon;

-- ── Seed Data ─────────────────────────────────────────────────

insert into public.products
  (name_en, name_vi, url, description_en, description_vi, uselessness_score, svg_key)
values
  (
    'AI Excuse Generator',
    'Máy Tạo Lý Do AI',
    'https://example.com/ai-excuses',
    'Generates hyper-personalized excuses for why you haven''t responded to emails. Uses GPT-4 to craft believable lies at enterprise scale.',
    'Tạo ra những lý do cực kỳ cá nhân hóa cho việc bạn chưa trả lời email. Dùng GPT-4 để bịa đặt đáng tin ở quy mô doanh nghiệp.',
    9,
    'robot-crying'
  ),
  (
    'Vibe-Coded Portfolio #847',
    'Portfolio Vibe Code #847',
    'https://example.com/portfolio',
    'Another Next.js portfolio nobody asked for. Features a hero section, three projects, and a contact form that doesn''t work.',
    'Thêm một portfolio Next.js mà không ai cần. Có phần hero, ba dự án, và form liên hệ bị hỏng.',
    7,
    'empty-canvas'
  ),
  (
    'Blockchain Todo App',
    'Ứng Dụng Todo Blockchain',
    'https://example.com/blockchain-todo',
    'A simple todo list but every task is an NFT on-chain. Gas fees average $40 per checkbox tick. Peak innovation.',
    'Danh sách việc cần làm nhưng mỗi nhiệm vụ là một NFT on-chain. Phí gas trung bình $40 mỗi lần tick. Đỉnh cao đổi mới.',
    10,
    'blockchain-todo'
  ),
  (
    'AI Pet Name Oracle',
    'Thần Đặt Tên Thú Cưng AI',
    'https://example.com/pet-names',
    'Upload a photo of your pet and Claude Haiku will suggest names. Consistently suggests ''Biscuit'' regardless of species.',
    'Upload ảnh thú cưng và Claude Haiku sẽ gợi ý tên. Luôn luôn gợi ý ''Bánh Quy'' bất kể là con gì.',
    6,
    'confused-pet'
  ),
  (
    'Sentiment Analyzer for Grocery Lists',
    'Phân Tích Cảm Xúc Danh Sách Mua Sắm',
    'https://example.com/grocery-feelings',
    'Determines if your shopping list is ''depressed'' (lots of instant noodles) or ''ambitious'' (kale). Pivot TBD.',
    'Xác định danh sách mua sắm của bạn có ''trầm cảm'' (nhiều mì gói) hay ''tham vọng'' (cải xoăn). Pivot sẽ tính sau.',
    8,
    'sad-cart'
  ),
  (
    'Real-Time Napkin Math SaaS',
    'SaaS Tính Toán Phong Bì Thời Gian Thực',
    'https://example.com/napkin-math',
    'Solves back-of-the-napkin calculations in real-time. Includes a $49/mo ''Pro'' tier for calculations with more than 3 digits.',
    'Giải các phép tính trên khăn ăn theo thời gian thực. Có gói ''Pro'' $49/tháng cho các phép tính hơn 3 chữ số.',
    8,
    'napkin-math'
  );
