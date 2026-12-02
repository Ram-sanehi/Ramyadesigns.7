import React from "react";
import Image from "next/image";
import Link from "next/link";
import { RotateCcw, ShieldCheck, Scissors, ArrowLeft, CheckCircle2, Sparkles } from "lucide-react";
import type { Metadata } from "next";
import { IMAGES } from "@/constants/images";
import { ALTERATIONS_COPY } from "@/config/content";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Returns, Alterations & Exchanges",
  description: `Learn about our alterations policy (${ALTERATIONS_COPY}), size exchanges, return policies, and gateway refund timelines.`,
  path: "/returns",
});

export default function ReturnsPolicyPage() {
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
            Customer Satisfaction Guarantee
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl text-charcoal-900 font-normal tracking-tight">
            Returns, Alterations & Exchanges
          </h1>
          <p className="font-sans text-xs sm:text-sm text-charcoal-600 mt-2">
            {ALTERATIONS_COPY} Plus doorstep return &amp; exchange support.
          </p>
        </div>

        {/* Master Tailoring Banner Photo */}
        <div className="relative h-64 sm:h-80 w-full rounded-3xl overflow-hidden border border-tulip-200 shadow-soft mb-8">
          <Image
            src={IMAGES.studio.artisanWorkshop}
            alt="Tailoring Team at Work - Ramya Designs Studio"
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
                Handcrafted With Love
              </span>
              <h2 className="font-serif text-xl sm:text-2xl text-white font-normal">
                Perfect Fit Adjustments by Skilled Tailors
              </h2>
            </div>
            <span className="text-xs font-sans bg-white/20 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/30 text-rose-50 self-start sm:self-auto">
              Complimentary Doorstep Service
            </span>
          </div>
        </div>

        {/* Content Card */}
        <div className="bg-white rounded-3xl border border-tulip-200/90 shadow-soft p-8 sm:p-14 space-y-8 font-sans text-xs sm:text-sm text-charcoal-700 leading-relaxed">
          {/* Guarantee Banner */}
          <div className="p-6 rounded-2xl bg-gradient-to-r from-tulip-100/70 via-rose-50 to-blush-50 border border-tulip-200 flex items-start gap-4">
            <div className="p-2.5 rounded-xl bg-white text-rose-600 shadow-xs shrink-0">
              <Scissors className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-serif text-lg font-medium text-charcoal-900 mb-1">
                The Ramya Perfect-Fit Promise
              </h3>
              <p className="text-xs text-charcoal-600 leading-relaxed">
                <strong>{ALTERATIONS_COPY}</strong> If your dress requires subtle tweaking around the bust, waist, or hemline, our Mumbai studio arranges complimentary doorstep courier pickup anywhere in India.
              </p>
            </div>
          </div>

          <section className="space-y-3">
            <h2 className="font-serif text-xl sm:text-2xl text-charcoal-900 font-medium">
              1. 7-Day Alteration & Exchange Window
            </h2>
            <p>
              Customers have <strong>7 calendar days</strong> from the recorded delivery date to request an alteration or size exchange via their{" "}
              <Link href="/account/orders" className="text-rose-600 underline font-medium">
                Customer Account Portal
              </Link>{" "}
              or by messaging our WhatsApp support.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-xl sm:text-2xl text-charcoal-900 font-medium">
              2. Eligibility Criteria
            </h2>
            <p>To qualify for an exchange, alteration, or return:</p>
            <ul className="list-disc pl-5 space-y-1.5 text-charcoal-600">
              <li>Garments must be unworn, unwashed, and undamaged with all original tags and fabric labels attached.</li>
              <li>Garments must be returned in their original keepsake gift box and protective packaging.</li>
              <li>Ready-to-wear standard sizes (XS–XL) are eligible for return and full refund if notified within 7 days.</li>
              <li>Custom orders stitched to your personal measurements are eligible for complimentary alterations to achieve your desired fit.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-xl sm:text-2xl text-charcoal-900 font-medium">
              3. Doorstep Pickup & Process
            </h2>
            <p>
              Once your request is logged, we schedule our courier partner to collect the package directly from your doorstep. There are no reverse shipping charges for approved alteration or exchange requests in India.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-xl sm:text-2xl text-charcoal-900 font-medium">
              4. Refund Processing Timeline
            </h2>
            <p>
              Upon receipt and quality inspection at our Mumbai workshop, approved refunds are initiated within <strong>24 to 48 hours</strong> back to your original payment method (Razorpay / Bank / Card). Depending on your banking institution, funds typically reflect in your account within 5 to 7 business days.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-xl sm:text-2xl text-charcoal-900 font-medium">
              5. Assistance & Concierge Inquiries
            </h2>
            <p>
              For immediate assistance with a fitting or return request, reach out to our concierge at{" "}
              <a href="mailto:concierge@ramyadesigns.com" className="text-rose-600 underline font-medium">
                concierge@ramyadesigns.com
              </a>{" "}
              or message us directly on WhatsApp at <strong>+91 92145 17402</strong>.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
