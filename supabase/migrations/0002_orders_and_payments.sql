-- ====================================================================
-- Ramya Designs: Orders, Payments, Inventory and Tracking Schema
-- ====================================================================

-- 1. ORDER & PAYMENT STATUS ENUMS
CREATE TYPE order_status AS ENUM (
  'placed',
  'confirmed',
  'tailoring_in_progress',
  'quality_check',
  'shipped',
  'out_for_delivery',
  'delivered',
  'cancelled',
  'return_requested',
  'returned',
  'refunded'
);

CREATE TYPE payment_status AS ENUM (
  'pending',
  'authorized',
  'captured',
  'failed',
  'refunded'
);

-- 2. ORDERS TABLE
CREATE TABLE IF NOT EXISTS public.orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_number TEXT UNIQUE NOT NULL,
  user_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  customer_email TEXT NOT NULL,
  customer_phone TEXT,
  shipping_address JSONB NOT NULL,
  subtotal_inr NUMERIC(10, 2) NOT NULL,
  tax_inr NUMERIC(10, 2) DEFAULT 0 NOT NULL,
  shipping_fee_inr NUMERIC(10, 2) DEFAULT 0 NOT NULL,
  discount_inr NUMERIC(10, 2) DEFAULT 0 NOT NULL,
  total_inr NUMERIC(10, 2) NOT NULL,
  current_status order_status DEFAULT 'placed' NOT NULL,
  payment_status payment_status DEFAULT 'pending' NOT NULL,
  payment_method TEXT DEFAULT 'razorpay' NOT NULL, -- 'razorpay' or 'cod'
  razorpay_order_id TEXT UNIQUE,
  razorpay_payment_id TEXT UNIQUE,
  razorpay_signature TEXT,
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

-- 4. ORDER TRACKING TIMELINE EVENTS
CREATE TABLE IF NOT EXISTS public.order_tracking_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID REFERENCES public.orders(id) ON DELETE CASCADE NOT NULL,
  status order_status NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  location TEXT DEFAULT 'Ramya Atelier, Mumbai',
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- 5. ROW LEVEL SECURITY
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.order_tracking_events ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own orders"
  ON public.orders FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can view their own order items"
  ON public.order_items FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.orders
      WHERE orders.id = order_items.order_id AND orders.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can view their order tracking events"
  ON public.order_tracking_events FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.orders
      WHERE orders.id = order_tracking_events.order_id AND orders.user_id = auth.uid()
    )
  );
