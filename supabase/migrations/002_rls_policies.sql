-- 002_rls_policies.sql
-- Run this in Supabase SQL Editor after 001

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.clothing_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tags ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.clothing_tags ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.wear_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_settings ENABLE ROW LEVEL SECURITY;

-- PROFILES
CREATE POLICY "Users can view own profile"
    ON public.profiles FOR SELECT
    USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
    ON public.profiles FOR UPDATE
    USING (auth.uid() = id);

-- CLOTHING_ITEMS
CREATE POLICY "Users can view own clothing items"
    ON public.clothing_items FOR SELECT
    USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own clothing items"
    ON public.clothing_items FOR INSERT
    WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own clothing items"
    ON public.clothing_items FOR UPDATE
    USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own clothing items"
    ON public.clothing_items FOR DELETE
    USING (auth.uid() = user_id);

-- TAGS (readable by all authenticated users)
CREATE POLICY "Tags are readable by all authenticated users"
    ON public.tags FOR SELECT
    USING (auth.role() = 'authenticated');

-- CLOTHING_TAGS
CREATE POLICY "Users can view own clothing_tags"
    ON public.clothing_tags FOR SELECT
    USING (
        EXISTS (
            SELECT 1 FROM public.clothing_items ci
            WHERE ci.id = clothing_id AND ci.user_id = auth.uid()
        )
    );

CREATE POLICY "Users can insert own clothing_tags"
    ON public.clothing_tags FOR INSERT
    WITH CHECK (
        EXISTS (
            SELECT 1 FROM public.clothing_items ci
            WHERE ci.id = clothing_id AND ci.user_id = auth.uid()
        )
    );

CREATE POLICY "Users can delete own clothing_tags"
    ON public.clothing_tags FOR DELETE
    USING (
        EXISTS (
            SELECT 1 FROM public.clothing_items ci
            WHERE ci.id = clothing_id AND ci.user_id = auth.uid()
        )
    );

-- WEAR_LOGS
CREATE POLICY "Users can view own wear logs"
    ON public.wear_logs FOR SELECT
    USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own wear logs"
    ON public.wear_logs FOR INSERT
    WITH CHECK (auth.uid() = user_id);

-- USER_SETTINGS
CREATE POLICY "Users can view own settings"
    ON public.user_settings FOR SELECT
    USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own settings"
    ON public.user_settings FOR INSERT
    WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own settings"
    ON public.user_settings FOR UPDATE
    USING (auth.uid() = user_id);
