import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ShieldCheck, Lock, Eye, ArrowLeft, Mail, Sparkles } from "lucide-react";
import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Privacy Policy",
  description:
    "Learn how Ramya Designs protects your personal data, made-to-measure body measurements, and payment information.",
  path: "/privacy",
});

export default function PrivacyPolicyPage() {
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
            Data Security & Privacy
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl text-charcoal-900 font-normal tracking-tight">
            Privacy Policy
          </h1>
          <p className="font-sans text-xs sm:text-sm text-charcoal-600 mt-2">
            Last Updated: November 2026 • Ramya Designs Studio, Mumbai
          </p>
        </div>

        {/* Editorial Photo Banner */}
        <div className="relative h-60 sm:h-72 w-full rounded-3xl overflow-hidden border border-tulip-200 shadow-soft mb-8">
          <Image
            src="https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=1200&q=85"
            alt="Studio Discretion and Data Security"
            fill
            priority
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 900px"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/90 via-charcoal-900/35 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 text-white flex items-center justify-between drop-shadow-sm">
            <div>
              <span className="text-[10px] uppercase tracking-widest font-sans font-semibold text-tulip-200 block mb-0.5">
                Customer Discretion
              </span>
              <h2 className="font-serif text-lg sm:text-xl text-white font-normal">
                Encrypted Measurements & Private Customer Records
              </h2>
            </div>
            <span className="text-xs font-sans bg-white/20 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/30 text-rose-50 hidden sm:inline-block">
              256-Bit SSL Encrypted
            </span>
          </div>
        </div>

        {/* Content Card */}
        <div className="bg-white rounded-3xl border border-tulip-200/90 shadow-soft p-8 sm:p-14 space-y-8 font-sans text-xs sm:text-sm text-charcoal-700 leading-relaxed">
          <section className="space-y-3">
            <h2 className="font-serif text-xl sm:text-2xl text-charcoal-900 font-medium">
              1. Our Commitment to Your Privacy
            </h2>
            <p>
              At <strong>Ramya Designs</strong> (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;studio&rdquo;), we treat your personal information with the same meticulous care and discretion that we dedicate to handcrafting our garments. This policy describes how we collect, safeguard, and utilize your personal details, physical measurements, and transaction history.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-xl sm:text-2xl text-charcoal-900 font-medium">
              2. Information We Collect
            </h2>
            <p>To provide made-to-measure tailoring and safe doorstep delivery, we collect:</p>
            <ul className="list-disc pl-5 space-y-1.5 text-charcoal-600">
              <li>
                <strong>Customer Identity:</strong> Full name, telephone number, email address, and shipping destination.
              </li>
              <li>
                <strong>Custom Tailoring Details:</strong> Bodily measurements (bust, waist, hips, height, shoulder width) and personalized fit preferences.
              </li>
              <li>
                <strong>Transaction Records:</strong> Order history, billing records, and Razorpay transaction identifiers. We do not store raw credit card numbers or UPI PINs on our servers.
              </li>
              <li>
                <strong>Design References:</strong> Photographs, sketches, or style references uploaded for custom design consultations.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-xl sm:text-2xl text-charcoal-900 font-medium">
              3. Protection of Body Measurements
            </h2>
            <p>
              Your body measurements are treated as strictly confidential studio records. They are accessible exclusively to Ramya and assigned tailors for drafting custom patterns and will never be shared with third parties or advertisers.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-xl sm:text-2xl text-charcoal-900 font-medium">
              4. Payment & Razorpay Security
            </h2>
            <p>
              Online transactions are processed securely through <strong>Razorpay</strong>, complying with PCI-DSS Level 1 compliance. All data transmission is encrypted via 256-bit Secure Socket Layer (SSL) encryption.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-xl sm:text-2xl text-charcoal-900 font-medium">
              5. Express Courier Partners
            </h2>
            <p>
              We share only essential delivery information (recipient name, address, phone number) with our verified logistics partners (Blue Dart Express Air, Delhivery, DHL Express) to ensure safe, signature-confirmed doorstep delivery.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-xl sm:text-2xl text-charcoal-900 font-medium">
              6. Your Rights
            </h2>
            <p>
              You may at any time request access to, correction of, or permanent deletion of your customer profile and saved measurements by contacting our concierge at{" "}
              <a href="mailto:concierge@ramyadesigns.com" className="text-rose-600 underline font-medium">
                concierge@ramyadesigns.com
              </a>.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
