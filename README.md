# Ramya Designs — Luxury Couture & Bespoke Dress Atelier

> An intimate luxury fashion boutique and design portfolio celebrating artisanal craftsmanship, pure Mulberry silks, hand-embroidered threads, pearls, and made-to-measure couture dresses.

[![Next.js 15](https://img.shields.io/badge/Next.js-15.1.7-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![React 19](https://img.shields.io/badge/React-19.0.0-blue?style=flat-square&logo=react)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-3.4.17-38bdf8?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)
[![Supabase](https://img.shields.io/badge/Supabase-Database%20%26%20Auth-3ecf8e?style=flat-square&logo=supabase)](https://supabase.com/)
[![Razorpay](https://img.shields.io/badge/Razorpay-Live%20%26%20Test%20Checkout-0c2340?style=flat-square&logo=razorpay)](https://razorpay.com/)

---

## Table of Contents

1. [Architecture & Technology Stack](#architecture--technology-stack)
2. [Responsiveness & Accessibility](#responsiveness--accessibility)
3. [Error Pages, Loading & Illustrated Empty States](#error-pages-loading--illustrated-empty-states)
4. [Prerequisites & Local Quick Start](#prerequisites--local-quick-start)
5. [Environment Variables Reference](#environment-variables-reference)
6. [Supabase Database Provisioning & Schema SQL](#supabase-database-provisioning--schema-sql)
7. [Admin Access & Role Elevation](#admin-access--role-elevation)
8. [Vercel Deployment Guide](#vercel-deployment-guide)
9. [Switching Razorpay from Test Mode to Live Mode](#switching-razorpay-from-test-mode-to-live-mode)
10. [Project File Structure](#project-file-structure)

---

## Architecture & Technology Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router, Server Components & Dynamic API Routes)
- **Runtime**: [React 19](https://react.dev/)
- **Styling**: [Tailwind CSS 3.4](https://tailwindcss.com/) with custom editorial typography (*Cormorant Garamond* & *Jost*), luxury blush/tulip/rose palette, and soft elevation shadows.
- **Database & Auth**: [Supabase](https://supabase.com/) (PostgreSQL 15+, Row Level Security, Realtime channels, Storage buckets, Auth triggers).
- **Payment Processing**: [Razorpay](https://razorpay.com/) (Supports UPI, Credit/Debit cards, NetBanking, HMAC SHA-256 signature verification, and automated webhooks).
- **Animations & Micro-interactions**: [Framer Motion 12](https://www.framer.com/motion/) & [Canvas Confetti](https://www.npmjs.com/package/canvas-confetti).
- **Icons**: [Lucide React](https://lucide.dev/).

---

## Responsiveness & Accessibility

### Responsiveness
- **Mobile First**: Fluid layouts engineered for 320px–414px handheld devices, 768px–1024px tablets, and 1280px+ ultra-wide screens.
- **Navigation**: Dual-mode navigation with a glassmorphism sticky header, slide-out mobile drawer, modal search overlay, and slide-over atelier cart drawer.
- **Product Experience**: Multi-angle image gallery with touch-friendly thumbnail carousel, cursor zoom lens on desktop, and swipable controls on mobile.
- **Checkout & Account**: Multi-step responsive wizard, horizontally scrollable order management tabs, and touch-optimized form inputs.

### Accessibility (WCAG AA Compliance)
- **Color Contrast**: Body and label text colors (`charcoal-500` through `charcoal-900`) strictly exceed WCAG AA ratio (> 5:1 contrast against the `#FFF7F8` blush background).
- **Keyboard Navigation**:
  - Skip to main content link (`<a href="#main-content">`) for assistive technologies.
  - Visible focus rings (`focus-visible:ring-2 focus-visible:ring-rose-400`).
  - Full tab order across modals, drawers, size pickers, and forms.
- **Descriptive Alt Text**: All dress images, catalog covers, and thumbnails include context-rich `alt` descriptions.
- **Aria Attributes**: Icon-only buttons (drawers, search, quantity toggles, wishlist buttons, and close controls) include explicit `aria-label` tags.

---

## Error Pages, Loading & Illustrated Empty States

The boutique includes custom-crafted, bespoke vector illustrations (SVG-based, no external CDN dependencies):

| View | File Path | Description |
|---|---|---|
| **404 Not Found** | [`src/app/not-found.tsx`](src/app/not-found.tsx) | Architectural atelier gateway with celestial needle-and-thread illustration, links to lookbooks, catalog search, and return home. |
| **500 Runtime Error** | [`src/app/error.tsx`](src/app/error.tsx) | Golden embroidery shears and silk skein illustration with interactive page re-weave button and direct WhatsApp Concierge link. |
| **Global Error Fallback** | [`src/app/global-error.tsx`](src/app/global-error.tsx) | Standalone root error boundary with full HTML/body recovery. |
| **Loading State** | [`src/app/loading.tsx`](src/app/loading.tsx) | Pulsating atelier monogram with spinning needle aura and shimmer bar for graceful route transitions. |
| **Empty Shopping Bag** | [`src/app/cart/page.tsx`](src/app/cart/page.tsx) & [`CartDrawer.tsx`](src/components/cart/CartDrawer.tsx) | Handcrafted mannequin silhouette draped in silk ribbon with direct collection discovery actions. |
| **Empty Wishlist** | [`src/app/wishlist/page.tsx`](src/app/wishlist/page.tsx) | Ornate jewelry keepsake box with heart locket and floating botanical blossoms. |
| **Empty Filter Results** | [`CollectionShowcase.tsx`](src/components/collections/CollectionShowcase.tsx) | Vintage tailor's loupe revealing delicate lace weave with one-click filter reset. |
| **Empty Orders History** | [`src/app/account/orders/page.tsx`](src/app/account/orders/page.tsx) | Archival keepsake parcel sealed with wax monogram. |

---

## Prerequisites & Local Quick Start

### Prerequisites
- Node.js 18.18+ or 20+ installed
- npm, pnpm, or yarn

### 1. Clone & Install Dependencies
```bash
git clone https://github.com/your-username/ramya-designs.git
cd "ramya-designs"
npm install
```

### 2. Configure Environment Variables
Duplicate `.env.example` to `.env.local`:
```bash
cp .env.example .env.local
```

### 3. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Build for Production
```bash
npm run build
npm run start
```

---

## Environment Variables Reference

| Variable Name | Required | Default / Example | Purpose |
|---|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | No | `http://localhost:3000` | Canonical site URL for metadata, OpenGraph, sitemap, and invoice generation. |
| `NEXT_PUBLIC_SUPABASE_URL` | Yes (for live DB) | `https://xyz.supabase.co` | Supabase project API gateway endpoint. |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Yes (for live DB) | `eyJhbGciOi...` | Supabase public anonymous API key (safe for client-side). |
| `SUPABASE_SERVICE_ROLE_KEY` | Recommended | `eyJhbGciOi...` | High-privilege key for server-side order fulfillment and webhooks. |
| `NEXT_PUBLIC_RAZORPAY_KEY_ID` | Yes (for live payments)| `rzp_test_...` or `rzp_live_...` | Razorpay public key ID loaded by checkout SDK. |
| `RAZORPAY_KEY_SECRET` | Yes (for live payments)| `secret_...` | Razorpay secret key used server-side for order creation & HMAC verification. |
| `RAZORPAY_WEBHOOK_SECRET` | Optional | `whsec_...` | Secret key for verifying incoming Razorpay webhook payloads. |

> **Graceful Fallback**: If Supabase or Razorpay environment variables are omitted, the application runs seamlessly in **Offline / Test Mode** with mock data and test checkout orders so you can preview all features without external account setup.

---

## Supabase Database Provisioning & Schema SQL

A single, consolidated, production-ready SQL script is provided at [`supabase/schema.sql`](supabase/schema.sql).

### Provisioning Steps:
1. Log into your [Supabase Dashboard](https://supabase.com/dashboard) and create a new project.
2. Navigate to **SQL Editor** in the left sidebar.
3. Open [`supabase/schema.sql`](supabase/schema.sql) in your code editor, copy the entire SQL script, paste it into the Supabase SQL Editor, and click **Run**.
4. The script will automatically establish:
   - **Enums**: `user_role` (`customer`, `admin`, `manager`), `order_status_lifecycle` (11 fulfillment stages), and `payment_status`.
   - **Tables**: `profiles`, `addresses`, `orders`, `order_items`, `order_status_history`, `payments`, `coupons`, and `portfolio_items`.
   - **Trigger**: Automatic insertion of patron profile records in `public.profiles` upon `auth.users` registration.
   - **Storage Bucket**: Creates public storage bucket `ramya-media` for product and portfolio imagery.
   - **Row Level Security (RLS)**: Enforces strict data isolation (customers view/edit only their own orders and addresses; admins possess full management capabilities).
   - **Realtime**: Adds `orders` and `order_status_history` to `supabase_realtime` publication for instant customer timeline updates.
   - **Coupons**: Seeds active promo codes: `ATELIER10`, `FIRSTLOOK`, and `RAMYAVIP`.

---

## Admin Access & Role Elevation

To access the Administration Suite at `/admin`:

### Method A: Direct SQL Elevation (Production)
Run this query in your Supabase SQL Editor, replacing with the user's email:
```sql
UPDATE public.profiles
SET role = 'admin'
WHERE id = (
  SELECT id FROM auth.users WHERE email = 'director@ramyadesigns.com'
);
```

### Method B: 1-Click Evaluation Mode (Development / Preview)
Visit `/admin` in your browser. If you are not signed in as an admin, click the dashed **"1-Click Elevation: Creative Director"** button to immediately preview all administrative capabilities (order status progression, tracking ID updates, coupon management, and customer CRM).

---

## Vercel Deployment Guide

Deploying Ramya Designs to Vercel takes less than two minutes:

### 1. Push to GitHub
Ensure all your changes are committed and pushed to your remote GitHub repository:
```bash
git add .
git commit -m "feat: luxury couture boutique release"
git push origin main
```

### 2. Import into Vercel
1. Log into [Vercel](https://vercel.com/) and click **"Add New..." -> "Project"**.
2. Select your `ramya-designs` repository and click **Import**.
3. Under **Framework Preset**, Next.js will be detected automatically.

### 3. Add Production Environment Variables
In the **Environment Variables** panel on Vercel, add:

```env
NEXT_PUBLIC_SITE_URL = https://your-production-domain.com
NEXT_PUBLIC_SUPABASE_URL = https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY = your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY = your_supabase_service_role_key
NEXT_PUBLIC_RAZORPAY_KEY_ID = rzp_live_yourLiveKeyId
RAZORPAY_KEY_SECRET = your_live_razorpay_secret
RAZORPAY_WEBHOOK_SECRET = your_razorpay_webhook_secret
```

### 4. Deploy
Click **Deploy**. Vercel will build the Next.js application, optimize fonts and images, and assign you a global high-performance CDN URL with automatic SSL.

---

## Switching Razorpay from Test Mode to Live Mode

Follow this step-by-step checklist to accept real Indian and international payments:

### Step 1: Complete Razorpay KYC & Bank Account Setup
1. Log into your [Razorpay Dashboard](https://dashboard.razorpay.com/).
2. Complete your **Business Profile** and upload KYC documents (PAN, GSTIN if applicable, Bank Account details, business address).
3. Once verified, your account status will show as **Activated**.

### Step 2: Toggle from Test Mode to Live Mode
At the top-right corner of the Razorpay Dashboard header:
- Toggle the switch from **Test Mode** (orange badge) to **Live Mode** (green badge).

### Step 3: Generate Live API Keys
1. In the left navigation menu, go to **Account & Settings** -> **API Keys**.
2. Click **Generate Live Key**.
3. You will receive:
   - **Key ID**: Starts with `rzp_live_...`
   - **Key Secret**: A secure 24-character string (displayed only once).
4. Securely save both credentials in your password manager.

### Step 4: Configure Webhooks for Automated Order Fulfillment
1. In the Razorpay Dashboard, go to **Account & Settings** -> **Webhooks**.
2. Click **Add New Webhook**.
3. Set the **Webhook URL** to:
   ```
   https://your-domain.com/api/webhooks/razorpay
   ```
4. Enter a strong random secret into the **Secret** field (e.g. 32 characters) and save this value as `RAZORPAY_WEBHOOK_SECRET`.
5. Under **Active Events**, select:
   - `order.paid`
   - `payment.captured`
   - `payment.failed`
6. Click **Create Webhook**.

### Step 5: Update Vercel Environment Variables
1. Open your project on Vercel -> **Settings** -> **Environment Variables**.
2. Update:
   - `NEXT_PUBLIC_RAZORPAY_KEY_ID` to your `rzp_live_...` key.
   - `RAZORPAY_KEY_SECRET` to your live secret.
   - `RAZORPAY_WEBHOOK_SECRET` to the webhook secret configured in Step 4.
3. Redeploy your latest commit or click **Redeploy** on the Deployments tab to apply the updated environment variables.

### Step 6: Perform a Live Sanity Transaction
1. Open your live boutique in an incognito window.
2. Select any dress and proceed to Checkout.
3. Enter your address, select **Pay via Razorpay**, and complete a test transaction using a real UPI app or card.
4. Verify that:
   - The payment reflects as **Captured** in Razorpay Dashboard.
   - The order confirms with a tracking number and appears in your customer portal at `/account/orders`.
   - You can initiate a test refund directly from the Razorpay dashboard or admin suite if desired.

---

## Project File Structure

```text
ramya-designs/
├── .env.example                       # Environment variables template
├── package.json                       # Dependencies & scripts
├── tailwind.config.ts                 # Editorial theme, typography, & WCAG contrast palette
├── next.config.ts                     # Remote image patterns & security headers
├── supabase/
│   ├── schema.sql                     # Single consolidated PostgreSQL schema
│   └── migrations/                    # Historical SQL migrations
├── src/
│   ├── app/
│   │   ├── layout.tsx                 # Root layout with accessibility skip-link & JSON-LD
│   │   ├── page.tsx                   # Atelier home page with editorial slideshow & masonry
│   │   ├── not-found.tsx              # Bespoke 404 error page with vector illustration
│   │   ├── error.tsx                  # Client error boundary (500) with reset handler
│   │   ├── global-error.tsx           # Root fallback error boundary
│   │   ├── loading.tsx                # Luxury animated atelier monogram spinner
│   │   ├── collections/               # Collections lookbook & dynamic collection pages
│   │   ├── dresses/                   # Complete dress repertoire with filters
│   │   ├── product/[slug]/            # Detail view with zoom lens & custom measurement form
│   │   ├── bespoke/                   # Made-to-measure couture order booking form
│   │   ├── cart/                      # Shopping bag with live threshold courier progress
│   │   ├── checkout/                  # 3-step checkout with Razorpay SDK & address manager
│   │   ├── account/                   # Patron portal, order tracking timeline & invoices
│   │   ├── admin/                     # Administrative suite (orders, stock, coupons, CRM)
│   │   └── api/                       # Razorpay order generation, verification & webhooks
│   ├── components/
│   │   ├── ui/
│   │   │   ├── AtelierIllustrations.tsx # Handcrafted vector illustrations for empty & error states
│   │   │   ├── Button.tsx             # Accessible button with loading states
│   │   │   ├── Modal.tsx              # Focus-trapped dialog
│   │   │   ├── Drawer.tsx             # Slide-over panel
│   │   │   └── Skeleton.tsx           # Shimmer loading placeholders
│   │   ├── navigation/                # Navbar (desktop/mobile) & editorial Footer
│   │   ├── products/                  # DressCard, ProductDetailView, QuickViewModal
│   │   └── cart/                      # CartDrawer
│   ├── context/                       # AuthContext, CartContext, WishlistContext
│   └── lib/                           # Razorpay SDK helper, Supabase client, utils
```

---

## License & Copyright

© 2026 Ramya Designs. Handcrafted with love in Mumbai, India. All rights reserved.
