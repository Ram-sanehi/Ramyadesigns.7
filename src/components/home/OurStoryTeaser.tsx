"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

export const OurStoryTeaser: React.FC = () => {
  return (
    <section className="py-16 sm:py-24 bg-blush-50/60 border-b border-tulip-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
          {/* Studio Image */}
          <div className="md:col-span-5 relative">
            <div className="relative aspect-[4/3] sm:aspect-[4/5] w-full rounded-2xl overflow-hidden bg-tulip-100 shadow-soft border border-tulip-200">
              <Image
                src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=1000&q=85"
                alt="Handcrafted tailoring at Ramya Designs"
                fill
                sizes="(max-width: 768px) 100vw, 40vw"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/60 via-charcoal-900/20 to-transparent" />
            </div>
          </div>

          {/* Narrative Content */}
          <div className="md:col-span-7 flex flex-col justify-center">
            <div className="inline-flex items-center gap-1.5 text-rose-500 text-xs font-sans tracking-widest uppercase font-semibold mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Our Story</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-charcoal-900 tracking-tight leading-tight mb-5">
              Handmade with Love, Stitched for Comfort
            </h2>

            <p className="font-sans text-sm sm:text-base text-charcoal-600 leading-relaxed font-light mb-6">
              Ramya Designs Studio was founded with a simple wish: to bring back the warmth of thoughtful, personal tailoring. Every dress is created in our studio using pure Mulberry silks, breathable handloom weaves, and delicate needlework that feels soft against your skin and fits you like a dream.
            </p>

            <div>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-rose-600 hover:text-rose-700 font-sans text-sm font-semibold transition-colors group"
              >
                <span>Read our story</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
