-- 001_initial_schema.sql
-- Run this in Supabase SQL Editor

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================================
-- PROFILES
-- ============================================================
CREATE TABLE public.profiles (
    id              UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    display_name    TEXT,
    avatar_url      TEXT,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO public.profiles (id, display_name)
    VALUES (NEW.id, COALESCE(NEW.raw_user_meta_data->>'display_name', NEW.email));
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ============================================================
-- TAGS
-- ============================================================
CREATE TABLE public.tags (
    id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    key         TEXT NOT NULL UNIQUE,
    name        TEXT NOT NULL,
    color       TEXT NOT NULL DEFAULT '#D4A574',
    sort_order  INTEGER NOT NULL DEFAULT 0,
    created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ============================================================
-- CLOTHING_ITEMS
-- ============================================================
CREATE TYPE public.clothing_category AS ENUM (
    'clothing',
    'shoes',
    'accessories',
    'jewelry'
);

CREATE TABLE public.clothing_items (
    id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id       UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    name          TEXT NOT NULL,
    image_url     TEXT,
    category      public.clothing_category NOT NULL DEFAULT 'clothing',
    purchase_date DATE,
    price         DECIMAL(12, 2),
    notes         TEXT,
    wear_count    INTEGER NOT NULL DEFAULT 0,
    created_at    TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_clothing_items_user_id ON public.clothing_items(user_id);
CREATE INDEX idx_clothing_items_category ON public.clothing_items(user_id, category);
CREATE INDEX idx_clothing_items_wear_count ON public.clothing_items(user_id, wear_count DESC);

-- ============================================================
-- CLOTHING_TAGS
-- ============================================================
CREATE TABLE public.clothing_tags (
    clothing_id UUID NOT NULL REFERENCES public.clothing_items(id) ON DELETE CASCADE,
    tag_id      UUID NOT NULL REFERENCES public.tags(id) ON DELETE CASCADE,
    PRIMARY KEY (clothing_id, tag_id)
);

CREATE INDEX idx_clothing_tags_clothing ON public.clothing_tags(clothing_id);
CREATE INDEX idx_clothing_tags_tag ON public.clothing_tags(tag_id);

-- ============================================================
-- WEAR_LOGS
-- ============================================================
CREATE TABLE public.wear_logs (
    id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    clothing_id UUID NOT NULL REFERENCES public.clothing_items(id) ON DELETE CASCADE,
    user_id     UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    worn_at     TIMESTAMPTZ NOT NULL DEFAULT now(),
    created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_wear_logs_clothing ON public.wear_logs(clothing_id, worn_at DESC);
CREATE INDEX idx_wear_logs_user ON public.wear_logs(user_id, worn_at DESC);

-- ============================================================
-- USER_SETTINGS
-- ============================================================
CREATE TABLE public.user_settings (
    id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id     UUID NOT NULL UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,
    language    TEXT NOT NULL DEFAULT 'zh',
    theme       TEXT NOT NULL DEFAULT 'white',
    created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ============================================================
-- FUNCTION: Record wear (atomic increment + log insert)
-- ============================================================
CREATE OR REPLACE FUNCTION public.record_wear(
    p_clothing_id UUID,
    p_user_id UUID
) RETURNS SETOF public.wear_logs AS $$
DECLARE
    v_owner_id UUID;
    v_log      public.wear_logs;
BEGIN
    SELECT user_id INTO v_owner_id
    FROM public.clothing_items
    WHERE id = p_clothing_id;

    IF v_owner_id IS NULL THEN
        RAISE EXCEPTION 'Clothing item not found';
    END IF;
    IF v_owner_id != p_user_id THEN
        RAISE EXCEPTION 'Not authorized';
    END IF;

    UPDATE public.clothing_items
    SET wear_count = wear_count + 1,
        updated_at = now()
    WHERE id = p_clothing_id;

    INSERT INTO public.wear_logs (clothing_id, user_id)
    VALUES (p_clothing_id, p_user_id)
    RETURNING * INTO v_log;

    RETURN NEXT v_log;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- ============================================================
-- VIEW: Clothing items with tags aggregated
-- ============================================================
CREATE VIEW public.clothing_items_with_tags AS
SELECT
    ci.*,
    COALESCE(
        json_agg(
            json_build_object('id', t.id, 'key', t.key, 'name', t.name, 'color', t.color)
        ) FILTER (WHERE t.id IS NOT NULL),
        '[]'::json
    ) AS tags
FROM public.clothing_items ci
LEFT JOIN public.clothing_tags ct ON ct.clothing_id = ci.id
LEFT JOIN public.tags t ON t.id = ct.tag_id
GROUP BY ci.id;

-- ============================================================
-- STATISTICS RPC FUNCTIONS
-- ============================================================

CREATE OR REPLACE FUNCTION public.get_wardrobe_summary(p_user_id UUID)
RETURNS TABLE(
    total_items BIGINT,
    total_value DECIMAL(12,2),
    total_wears BIGINT,
    avg_cost_per_wear DECIMAL(12,2)
) AS $$
BEGIN
    RETURN QUERY
    SELECT
        COUNT(*)::BIGINT AS total_items,
        COALESCE(SUM(ci.price), 0) AS total_value,
        COALESCE(SUM(ci.wear_count), 0) AS total_wears,
        CASE WHEN SUM(ci.wear_count) > 0
            THEN ROUND(SUM(ci.price) / SUM(ci.wear_count), 2)
            ELSE NULL
        END AS avg_cost_per_wear
    FROM public.clothing_items ci
    WHERE ci.user_id = p_user_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE OR REPLACE FUNCTION public.get_cost_per_wear_stats(p_user_id UUID)
RETURNS TABLE(
    id UUID,
    name TEXT,
    image_url TEXT,
    category public.clothing_category,
    price DECIMAL(12,2),
    wear_count INTEGER,
    cost_per_wear DECIMAL(12,2)
) AS $$
BEGIN
    RETURN QUERY
    SELECT
        ci.id,
        ci.name,
        ci.image_url,
        ci.category,
        ci.price,
        ci.wear_count,
        CASE WHEN ci.wear_count > 0
            THEN ROUND(ci.price / ci.wear_count, 2)
            ELSE ci.price
        END AS cost_per_wear
    FROM public.clothing_items ci
    WHERE ci.user_id = p_user_id
      AND ci.price IS NOT NULL
      AND ci.price > 0
    ORDER BY cost_per_wear ASC;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE OR REPLACE FUNCTION public.get_category_distribution(p_user_id UUID)
RETURNS TABLE(
    category public.clothing_category,
    count BIGINT,
    total_value DECIMAL(12,2)
) AS $$
BEGIN
    RETURN QUERY
    SELECT
        ci.category,
        COUNT(*) AS count,
        COALESCE(SUM(ci.price), 0) AS total_value
    FROM public.clothing_items ci
    WHERE ci.user_id = p_user_id
    GROUP BY ci.category
    ORDER BY count DESC;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE OR REPLACE FUNCTION public.get_most_worn(p_user_id UUID, p_limit INTEGER DEFAULT 10)
RETURNS TABLE(
    id UUID,
    name TEXT,
    image_url TEXT,
    category public.clothing_category,
    wear_count INTEGER,
    wear_percentage NUMERIC
) AS $$
DECLARE
    total_wears BIGINT;
BEGIN
    SELECT SUM(wear_count) INTO total_wears
    FROM public.clothing_items
    WHERE user_id = p_user_id;

    RETURN QUERY
    SELECT
        ci.id,
        ci.name,
        ci.image_url,
        ci.category,
        ci.wear_count,
        CASE WHEN total_wears > 0
            THEN ROUND((ci.wear_count::NUMERIC / total_wears) * 100, 1)
            ELSE 0
        END AS wear_percentage
    FROM public.clothing_items ci
    WHERE ci.user_id = p_user_id
      AND ci.wear_count > 0
    ORDER BY ci.wear_count DESC
    LIMIT p_limit;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
