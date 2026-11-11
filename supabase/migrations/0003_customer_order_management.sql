-- ====================================================================
-- Ramya Designs: Customer Order Management, Tracking & Payments Schema
-- ====================================================================

-- 1. ORDER STATUS ENUM WITH ALL 11 LIFECYCLE STAGES
DO $$ BEGIN
  CREATE TYPE order_status_lifecycle AS ENUM (
    'placed',
    'confirmed',
    'in_stitching_preparing',
    'quality_check',
    'shipped',
    'out_for_delivery',
    'delivered',
    'cancelled',
    'return_requested',
    'returned',
    'refunded'
  );
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

-- 2. ORDERS TABLE (Full Lifecycle with Courier and Tracking)
CREATE TABLE IF NOT EXISTS public.orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_number TEXT UNIQUE NOT NULL,
  user_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  customer_email TEXT NOT NULL,
  customer_phone TEXT,
  shipping_address_id UUID REFERENCES public.addresses(id) ON DELETE SET NULL,
  shipping_address JSONB NOT NULL,
  subtotal_inr NUMERIC(10, 2) NOT NULL,
  tax_inr NUMERIC(10, 2) DEFAULT 0 NOT NULL,
  shipping_fee_inr NUMERIC(10, 2) DEFAULT 0 NOT NULL,
  discount_inr NUMERIC(10, 2) DEFAULT 0 NOT NULL,
  total_inr NUMERIC(10, 2) NOT NULL,
  current_status TEXT DEFAULT 'placed' NOT NULL,
  payment_status TEXT DEFAULT 'pending' NOT NULL,
  payment_method TEXT DEFAULT 'razorpay' NOT NULL,
  courier_name TEXT,
  tracking_id TEXT,
  tracking_url TEXT,
  estimated_delivery_date TIMESTAMPTZ,
  cancellation_reason TEXT,
  return_reason TEXT,
  return_type TEXT, -- 'return' or 'exchange'
  customer_notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- 3. ORDER ITEMS TABLE
CREATE TABLE IF NOT EXISTS public.order_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID REFERENCES public.orders(id) ON DELETE CASCADE NOT NULL,
  product_id TEXT NOT NULL,
  product_name TEXT NOT NULL,
  slug TEXT NOT NULL,
  image_url TEXT NOT NULL,
  size TEXT NOT NULL,
  unit_price_inr NUMERIC(10, 2) NOT NULL,
  quantity INT DEFAULT 1 NOT NULL,
  total_price_inr NUMERIC(10, 2) NOT NULL,
  custom_measurements JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- 4. ORDER STATUS HISTORY (Timeline with Timestamps & Notes)
CREATE TABLE IF NOT EXISTS public.order_status_history (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID REFERENCES public.orders(id) ON DELETE CASCADE NOT NULL,
  status TEXT NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  location TEXT DEFAULT 'Ramya Atelier, Mumbai',
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- 5. PAYMENTS TABLE
CREATE TABLE IF NOT EXISTS public.payments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID REFERENCES public.orders(id) ON DELETE CASCADE NOT NULL,
  payment_method TEXT NOT NULL, -- 'razorpay' or 'cod'
  gateway_order_id TEXT,
  gateway_payment_id TEXT,
  gateway_signature TEXT,
  amount_inr NUMERIC(10, 2) NOT NULL,
  currency TEXT DEFAULT 'INR' NOT NULL,
  status TEXT DEFAULT 'pending' NOT NULL,
  captured_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- 6. ROW LEVEL SECURITY (RLS)
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.order_status_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payments ENABLE ROW LEVEL SECURITY;

-- Customers can view their own orders
CREATE POLICY "Users view own orders" ON public.orders
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users view own order items" ON public.order_items
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM public.orders WHERE orders.id = order_items.order_id AND orders.user_id = auth.uid())
  );

CREATE POLICY "Users view own order status history" ON public.order_status_history
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM public.orders WHERE orders.id = order_status_history.order_id AND orders.user_id = auth.uid())
  );

CREATE POLICY "Users view own payments" ON public.payments
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM public.orders WHERE orders.id = payments.order_id AND orders.user_id = auth.uid())
  );

-- Admins retain full manage access across all order tables
CREATE POLICY "Admins full orders" ON public.orders
  FOR ALL USING (
    EXISTS (SELECT 1 FROM public.profiles WHERE profiles.id = auth.uid() AND profiles.role = 'admin')
  );

CREATE POLICY "Admins full order_items" ON public.order_items
  FOR ALL USING (
    EXISTS (SELECT 1 FROM public.profiles WHERE profiles.id = auth.uid() AND profiles.role = 'admin')
  );

CREATE POLICY "Admins full order_status_history" ON public.order_status_history
  FOR ALL USING (
    EXISTS (SELECT 1 FROM public.profiles WHERE profiles.id = auth.uid() AND profiles.role = 'admin')
  );

CREATE POLICY "Admins full payments" ON public.payments
  FOR ALL USING (
    EXISTS (SELECT 1 FROM public.profiles WHERE profiles.id = auth.uid() AND profiles.role = 'admin')
  );

-- 7. ENABLE SUPABASE REALTIME FOR LIVE STATUS UPDATES
DO $$ BEGIN
  ALTER PUBLICATION supabase_realtime ADD TABLE public.orders, public.order_status_history;
EXCEPTION
  WHEN undefined_object THEN null;
  WHEN duplicate_object THEN null;
END $$;
