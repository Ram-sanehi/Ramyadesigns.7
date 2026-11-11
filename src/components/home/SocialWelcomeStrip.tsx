"use client";

import React from "react";
import Link from "next/link";
import { Sparkles, MessageCircle, Ruler, Truck, ShieldCheck, Heart, ArrowRight } from "lucide-react";

export const SocialWelcomeStrip: React.FC = () => {
  return (
    <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
      {/* Friendly Welcome Card */}
      <div className="rounded-3xl bg-gradient-to-br from-tulip-100/80 via-blush-100/70 to-rose-100/50 border border-tulip-200/90 p-6 sm:p-10 shadow-soft">
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/80 border border-tulip-300 text-rose-600 text-xs font-sans font-medium mb-3 shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-rose-500" />
            <span>Spotted us on Instagram, Facebook or YouTube Shorts?</span>
          </div>

          <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl text-charcoal-900 font-normal leading-tight mb-3">
            Welcome to Ramya Designs!
          </h2>

          <p className="font-sans text-sm sm:text-base text-charcoal-600 font-light leading-relaxed">
            We are a warm, boutique design studio crafting made-to-fit dresses, festive gowns, and wedding party outfits. Every piece is stitched by hand in India with pure silks, soft linings, and loving attention to your comfort.
          </p>
        </div>

        {/* 3 Simple Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Step 1 */}
          <div className="bg-white/90 rounded-2xl p-6 border border-tulip-200/70 shadow-xs flex flex-col items-start">
            <div className="w-10 h-10 rounded-full bg-tulip-100 text-rose-600 font-serif text-lg font-bold flex items-center justify-center mb-3">
              1
            </div>
            <h3 className="font-serif text-lg text-charcoal-900 font-medium mb-1">
              Pick Your Favorite Dress
            </h3>
            <p className="font-sans text-xs sm:text-sm text-charcoal-600 font-light leading-relaxed">
              Explore our designs in rich velvet, flowy organza, and Mulberry silk. Each dress can be ordered as shown or tailored to your choice.
            </p>
          </div>

          {/* Step 2 */}
          <div className="bg-white/90 rounded-2xl p-6 border border-tulip-200/70 shadow-xs flex flex-col items-start">
            <div className="w-10 h-10 rounded-full bg-tulip-100 text-rose-600 font-serif text-lg font-bold flex items-center justify-center mb-3">
              2
            </div>
            <h3 className="font-serif text-lg text-charcoal-900 font-medium mb-1">
              Choose Standard or Custom Fit
            </h3>
            <p className="font-sans text-xs sm:text-sm text-charcoal-600 font-light leading-relaxed">
              Pick your regular size (XS to XL) or enter your measurements at checkout. Unsure? Send us a quick message on WhatsApp and we will guide you.
            </p>
          </div>

          {/* Step 3 */}
          <div className="bg-white/90 rounded-2xl p-6 border border-tulip-200/70 shadow-xs flex flex-col items-start">
            <div className="w-10 h-10 rounded-full bg-tulip-100 text-rose-600 font-serif text-lg font-bold flex items-center justify-center mb-3">
              3
            </div>
            <h3 className="font-serif text-lg text-charcoal-900 font-medium mb-1">
              Stitched & Delivered with Care
            </h3>
            <p className="font-sans text-xs sm:text-sm text-charcoal-600 font-light leading-relaxed">
              Our tailors hand-stitch your dress and deliver it directly to your doorstep across India. Enjoy easy 7-day alterations for complete peace of mind.
            </p>
          </div>
        </div>

        {/* Action Buttons for Social Visitors */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <Link
            href="/shop"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-rose-500 hover:bg-rose-600 text-white font-sans text-xs sm:text-sm font-semibold tracking-wide shadow-md transition-colors"
          >
            <span>Browse Studio Shop</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          <a
            href="https://wa.me/919214517402?text=Hello%20Ramya%20Designs%20Studio!%20I%20came%20from%20Instagram/Facebook/YouTube%20Shorts%20and%20wanted%20to%20say%20hello%20and%20ask%20about%20a%20dress."
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white hover:bg-tulip-50 text-rose-600 border border-tulip-300 font-sans text-xs sm:text-sm font-semibold tracking-wide shadow-xs transition-colors"
          >
            <MessageCircle className="w-4 h-4 text-rose-500" />
            <span>Chat on WhatsApp</span>
          </a>
        </div>

        {/* 4 Trust Badges */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8 pt-8 border-t border-tulip-200/80 text-center">
          <div className="flex flex-col items-center gap-1">
            <Heart className="w-5 h-5 text-rose-500" />
            <span className="font-sans text-xs font-semibold text-charcoal-800">100% Handcrafted</span>
            <span className="font-sans text-[11px] text-charcoal-500">Stitched with love in India</span>
          </div>

          <div className="flex flex-col items-center gap-1">
            <Ruler className="w-5 h-5 text-rose-500" />
            <span className="font-sans text-xs font-semibold text-charcoal-800">Custom Fit Available</span>
            <span className="font-sans text-[11px] text-charcoal-500">Made to your exact size</span>
          </div>

          <div className="flex flex-col items-center gap-1">
            <Truck className="w-5 h-5 text-rose-500" />
            <span className="font-sans text-xs font-semibold text-charcoal-800">Free India Delivery</span>
            <span className="font-sans text-[11px] text-charcoal-500">Safe, tracked doorstep shipping</span>
          </div>

          <div className="flex flex-col items-center gap-1">
            <ShieldCheck className="w-5 h-5 text-rose-500" />
            <span className="font-sans text-xs font-semibold text-charcoal-800">Easy 7-Day Alterations</span>
            <span className="font-sans text-[11px] text-charcoal-500">Hassle-free fit guarantee</span>
          </div>
        </div>
      </div>
    </section>
  );
};
