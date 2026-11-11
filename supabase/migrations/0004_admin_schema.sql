-- ====================================================================
-- Ramya Designs: Admin Schema (Coupons, Portfolio Showcase & Storage)
-- Migration 0004_admin_schema.sql
-- ====================================================================

-- 1. COUPONS & PRIVILEGE CODES TABLE
CREATE TABLE IF NOT EXISTS public.coupons (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code TEXT UNIQUE NOT NULL,
  discount_type TEXT CHECK (discount_type IN ('percentage', 'flat')) NOT NULL DEFAULT 'percentage',
  discount_percent NUMERIC(5, 2),
  discount_amount NUMERIC(10, 2),
  min_order_inr NUMERIC(10, 2) DEFAULT 0,
  description TEXT NOT NULL,
  usage_limit INTEGER DEFAULT 100,
  usage_count INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT TRUE NOT NULL,
  expiry_date TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- 2. PORTFOLIO SHOWCASE TABLE (Bespoke Archives & Runway Commissions)
CREATE TABLE IF NOT EXISTS public.portfolio_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  category TEXT NOT NULL,
  year TEXT NOT NULL,
  image_url TEXT NOT NULL,
  aspect TEXT CHECK (aspect IN ('tall', 'wide', 'square')) DEFAULT 'tall',
  description TEXT NOT NULL,
  client_notes TEXT,
  display_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- 3. STORAGE BUCKET CREATION (FOR PRODUCTS, COLLECTIONS & PORTFOLIO)
INSERT INTO storage.buckets (id, name, public)
VALUES ('ramya-media', 'ramya-media', true)
ON CONFLICT (id) DO NOTHING;

-- 4. ROW LEVEL SECURITY (RLS) POLICIES
ALTER TABLE public.coupons ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.portfolio_items ENABLE ROW LEVEL SECURITY;

-- Anyone can read active coupons or portfolio items
CREATE POLICY "Public can view active coupons"
  ON public.coupons FOR SELECT
  USING (is_active = true);

CREATE POLICY "Public can view portfolio showcase"
  ON public.portfolio_items FOR SELECT
  USING (true);

-- Admin full access on coupons and portfolio items
CREATE POLICY "Admins full management on coupons"
  ON public.coupons FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE profiles.id = auth.uid() AND profiles.role = 'admin'
    )
  );

CREATE POLICY "Admins full management on portfolio items"
  ON public.portfolio_items FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE profiles.id = auth.uid() AND profiles.role = 'admin'
    )
  );

-- Storage bucket RLS policies for public reading & admin uploads
CREATE POLICY "Public media access"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'ramya-media');

CREATE POLICY "Admin media upload"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (
    bucket_id = 'ramya-media' AND
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE profiles.id = auth.uid() AND profiles.role = 'admin'
    )
  );
