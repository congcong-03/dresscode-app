-- 003_seed_tags.sql
-- Run this in Supabase SQL Editor after migrations

INSERT INTO public.tags (key, name, color, sort_order) VALUES
    ('casual',   '休闲',   '#8E9AAF', 1),
    ('formal',   '正式',   '#2B2D42', 2),
    ('sport',    '运动',   '#4ECDC4', 3),
    ('party',    '派对',   '#E6A4B4', 4),
    ('business', '商务',   '#D4A574', 5),
    ('home',     '居家',   '#C1D5A4', 6),
    ('date',     '约会',   '#F48484', 7),
    ('travel',   '旅行',   '#A8D8EA', 8)
ON CONFLICT (key) DO NOTHING;
