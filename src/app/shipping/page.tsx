import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Truck, ShieldCheck, Clock, ArrowLeft, PackageCheck, Globe, Sparkles } from "lucide-react";
import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Free Delivery & Shipping Policy",
  description:
    "Explore our free domestic delivery across India, worldwide express shipping, gift packaging, and stitching timelines.",
  path: "/shipping",
});

export default function ShippingPolicyPage() {
  return (
    <main className="min-h-screen pt-32 pb-24 bg-blush-50 text-charcoal-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-10">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-sans text-rose-600 hover:text-rose-700 font-semibold mb-4"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to Home</span>
          </Link>
          <span className="text-xs uppercase tracking-widest text-rose-600 font-semibold block mb-2 font-sans">
            Care & Doorstep Delivery
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl text-charcoal-900 font-normal tracking-tight">
            Shipping & Delivery Policy
          </h1>
          <p className="font-sans text-xs sm:text-sm text-charcoal-600 mt-2">
            Free Express Doorstep Delivery Across India & Insured Worldwide DHL Shipping
          </p>
        </div>

        {/* Editorial Keepsake Packaging Banner */}
        <div className="relative h-64 sm:h-80 w-full rounded-3xl overflow-hidden border border-tulip-200 shadow-soft mb-8">
          <Image
            src="https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=1200&q=85"
            alt="Ramya Designs Keepsake Gift Packaging and Safe Delivery"
            fill
            priority
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 900px"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/90 via-charcoal-900/35 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 text-white flex flex-col sm:flex-row sm:items-end justify-between gap-3 drop-shadow-sm">
            <div>
              <span className="inline-flex items-center gap-1 text-[11px] uppercase tracking-widest font-sans font-semibold text-tulip-200 mb-1">
                <Sparkles className="w-3.5 h-3.5" />
                Gift Packaging
              </span>
              <h2 className="font-serif text-xl sm:text-2xl text-white font-normal">
                Signature Pink Gift Box & Garment Bag
              </h2>
            </div>
            <span className="text-xs font-sans bg-white/20 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/30 text-rose-50 self-start sm:self-auto">
              100% Insured Delivery
            </span>
          </div>
        </div>

        {/* Content Card */}
        <div className="bg-white rounded-3xl border border-tulip-200/90 shadow-soft p-8 sm:p-14 space-y-8 font-sans text-xs sm:text-sm text-charcoal-700 leading-relaxed">
          {/* Highlights Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pb-6 border-b border-tulip-100">
            <div className="p-4 rounded-2xl bg-blush-50 border border-tulip-200 text-center space-y-1">
              <Clock className="w-5 h-5 text-rose-600 mx-auto mb-1" />
              <strong className="font-serif text-sm text-charcoal-900 block">Crafting Time</strong>
              <span className="text-[11px] text-charcoal-500">4-6 Days (Standard)<br />10-14 Days (Bespoke)</span>
            </div>
            <div className="p-4 rounded-2xl bg-blush-50 border border-tulip-200 text-center space-y-1">
              <Truck className="w-5 h-5 text-rose-600 mx-auto mb-1" />
              <strong className="font-serif text-sm text-charcoal-900 block">Domestic Transit</strong>
              <span className="text-[11px] text-charcoal-500">Blue Dart Express Air<br />2-4 Business Days</span>
            </div>
            <div className="p-4 rounded-2xl bg-blush-50 border border-tulip-200 text-center space-y-1">
              <Globe className="w-5 h-5 text-rose-600 mx-auto mb-1" />
              <strong className="font-serif text-sm text-charcoal-900 block">Worldwide Delivery</strong>
              <span className="text-[11px] text-charcoal-500">DHL Express Air<br />5-8 Business Days</span>
            </div>
          </div>

          <section className="space-y-3">
            <h2 className="font-serif text-xl sm:text-2xl text-charcoal-900 font-medium">
              1. Stitching & Delivery Timelines
            </h2>
            <p>
              Because every Ramya Designs dress involves careful hand-pleating, embroidery, and fabric inspection, items are prepared upon order placement:
            </p>
            <ul className="list-disc pl-5 space-y-1 text-charcoal-600">
              <li><strong>Ready-to-Wear Standard Sizes (XS–XL):</strong> Dispatched within 3 to 5 business days from our Mumbai studio.</li>
              <li><strong>Custom Made-to-Measure Dresses:</strong> Dispatched within 7 to 10 business days to allow individual pattern drafting and hand-stitching.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-xl sm:text-2xl text-charcoal-900 font-medium">
              2. Free Doorstep Delivery Across India
            </h2>
            <p>
              We offer <strong>free express delivery</strong> on all orders within India. Shipments are handled via express courier partners (Blue Dart, Delhivery) and include transit insurance so your dress arrives safely.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-xl sm:text-2xl text-charcoal-900 font-medium">
              3. Worldwide International Shipping
            </h2>
            <p>
              We ship to over 50 countries via <strong>DHL Express Worldwide</strong>. International shipping rates are calculated at checkout based on destination country and garment weight. Import duties or local taxes imposed by the destination country are the responsibility of the recipient.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-xl sm:text-2xl text-charcoal-900 font-medium">
              4. Gift-Ready Box Packaging
            </h2>
            <p>
              Every dress is wrapped in soft tissue paper, placed inside a signature Ramya Designs gift box, and safely packaged for shipping. We also include a protective dust bag and hanger.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-xl sm:text-2xl text-charcoal-900 font-medium">
              5. Real-Time Tracking & Updates
            </h2>
            <p>
              As soon as your order leaves our studio, you will receive an automated tracking notification via email and WhatsApp. You can follow each milestone live on our{" "}
              <Link href="/account/orders" className="text-rose-600 underline font-medium">
                Order Tracking Page
              </Link>.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
