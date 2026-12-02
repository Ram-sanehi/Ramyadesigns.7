import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ShieldCheck, Sparkles } from "lucide-react";
import type { Metadata } from "next";
import { IMAGES } from "@/constants/images";
import { ALTERATIONS_COPY, CONTENT_CONFIG } from "@/config/content";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Terms & Conditions",
  description:
    "Terms of service, bespoke order agreements, made-to-measure policies, and intellectual property terms for Ramya Designs.",
  path: "/terms",
});

export default function TermsPage() {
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
            Studio Terms
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl text-charcoal-900 font-normal tracking-tight">
            Terms & Conditions
          </h1>
          <p className="font-sans text-xs sm:text-sm text-charcoal-600 mt-2">
            Effective Date: November 2026 • Ramya Designs Studio
          </p>
        </div>

        {/* Editorial Photo Banner */}
        <div className="relative h-60 sm:h-72 w-full rounded-3xl overflow-hidden border border-tulip-200 shadow-soft mb-8">
          <Image
            src={IMAGES.studio.tailoringDetail}
            alt="Studio Craftsmanship Agreement and Terms"
            fill
            priority
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 900px"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/90 via-charcoal-900/35 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 text-white flex items-center justify-between drop-shadow-sm">
            <div>
              <span className="text-[10px] uppercase tracking-widest font-sans font-semibold text-tulip-200 block mb-0.5">
                Order Protocol
              </span>
              <h2 className="font-serif text-lg sm:text-xl text-white font-normal">
                Authentic Handcrafting & Customer Commitments
              </h2>
            </div>
            <span className="text-xs font-sans bg-white/20 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/30 text-rose-50 hidden sm:inline-block">
              Client Protection
            </span>
          </div>
        </div>

        {/* Content Card */}
        <div className="bg-white rounded-3xl border border-tulip-200/90 shadow-soft p-8 sm:p-14 space-y-8 font-sans text-xs sm:text-sm text-charcoal-700 leading-relaxed">
          <section className="space-y-3">
            <h2 className="font-serif text-xl sm:text-2xl text-charcoal-900 font-medium">
              1. Acceptance of Terms
            </h2>
            <p>
              By browsing, reserving, or purchasing creations from <strong>Ramya Designs</strong> through our digital boutique or flagship salon, you agree to comply with and be bound by these terms and conditions.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-xl sm:text-2xl text-charcoal-900 font-medium">
              2. Made-to-Measure & Bespoke Commissions
            </h2>
            <p>
              Each dress ordered with custom measurements is hand-cut and individually crafted to your singular proportions. While our master cutters strive for precision, natural textile behaviors (such as the drape of pure Mulberry silk or organza tension) may produce minor artisanal variations that celebrate authentic handcrafting.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-xl sm:text-2xl text-charcoal-900 font-medium">
              3. Pricing & Currency
            </h2>
            <p>
              All prices listed on our digital boutique are in Indian Rupees (INR ₹) and are inclusive of Goods & Services Tax (GST) unless explicitly noted. We reserve the right to correct typographical pricing errors before order confirmation.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-xl sm:text-2xl text-charcoal-900 font-medium">
              4. Intellectual Property & Design Rights
            </h2>
            <p>
              All silhouettes, hand-embroidery patterns, textile prints, photographic lookbooks, and brand insignias are the exclusive intellectual property of Ramya Designs and creator Ramya. Unauthorized commercial reproduction, imitation, or distribution is strictly prohibited.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-xl sm:text-2xl text-charcoal-900 font-medium">
              5. Alterations Guarantee
            </h2>
            <p>
              We stand behind the fit of every dress with {ALTERATIONS_COPY} Within {CONTENT_CONFIG.policies.alterationsWindowDays} days of delivery, made-to-order garments are eligible for fit adjustments at our Mumbai workshop.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-xl sm:text-2xl text-charcoal-900 font-medium">
              6. Governing Law & Salon Jurisdiction
            </h2>
            <p>
              These terms shall be governed by and construed in accordance with the laws of India, under the exclusive jurisdiction of the competent courts in Mumbai, Maharashtra.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
