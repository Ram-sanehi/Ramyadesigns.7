"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { SlideUp, FadeIn } from "@/components/ui/Motion";
import { Sparkles, Scissors, Feather, HeartHandshake, ArrowRight } from "lucide-react";

export const BrandStoryStrip: React.FC = () => {
  return (
    <section className="py-24 sm:py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left: Studio & Craftsmanship Image Composition */}
        <div className="lg:col-span-6 relative">
          <SlideUp delay={0.1}>
            <div className="relative aspect-[4/5] sm:aspect-[3/4] w-full rounded-3xl overflow-hidden bg-tulip-100 shadow-card border border-tulip-200">
              <Image
                src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=1200&q=85"
                alt="Ramya Designs Studio Craftsmanship"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/60 via-transparent to-transparent" />

              {/* Floating Studio Badge */}
              <div className="absolute bottom-6 left-6 right-6 p-5 rounded-2xl bg-white/90 backdrop-blur-md border border-tulip-200 shadow-elevated flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-tulip-100 flex items-center justify-center text-rose-600 shrink-0">
                  <Scissors className="w-6 h-6 stroke-[1.5]" />
                </div>
                <div>
                  <span className="font-serif text-base text-charcoal-900 block font-normal">
                    The Ramya Studio
                  </span>
                  <span className="font-sans text-xs text-charcoal-500 font-light">
                    Every dress carefully cut, stitched, and finished by skilled Indian artisans.
                  </span>
                </div>
              </div>
            </div>
          </SlideUp>

          {/* Secondary Floating Accent Photo Card */}
          <div className="hidden sm:block absolute -top-6 -right-6 w-44 h-56 rounded-2xl overflow-hidden border-4 border-white shadow-elevated z-10">
            <Image
              src="https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=600&q=80"
              alt="Hand-embroidered dress detailing"
              fill
              sizes="176px"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/70 via-transparent to-transparent flex flex-col justify-end p-3 text-white">
              <span className="text-[9px] uppercase tracking-widest text-tulip-200 font-semibold">Handmade with Love</span>
              <span className="font-serif text-xs font-medium">Delicate Details</span>
            </div>
          </div>
        </div>

        {/* Right: Narrative & Boutique Story */}
        <div className="lg:col-span-6 flex flex-col justify-center">
          <FadeIn delay={0.2}>
            <div className="inline-flex items-center gap-2 text-rose-500 text-xs font-sans tracking-widest uppercase font-semibold mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>About Ramya Designs</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light text-charcoal-900 leading-[1.15] mb-6">
              Handcrafted Designer Dresses, Made to Fit You Perfectly.
            </h2>

            <p className="font-sans text-sm sm:text-base text-charcoal-600 leading-relaxed font-light mb-6">
              Ramya Designs is a warm design boutique based in India. We believe every dress should feel like a celebration—bringing together pure comfortable fabrics, flattering cuts, and beautiful hand embroidery so you look and feel your best.
            </p>

            <p className="font-sans text-sm sm:text-base text-charcoal-600 leading-relaxed font-light mb-8">
              Instead of mass factory production, our tailors craft each dress in small batches or customized to your personal measurements. We use pure Mulberry silks, light chiffons, and timeless hand needlework that lasts a lifetime.
            </p>

            {/* Three Pillar Points with Sub-section Photos */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10 py-6 border-y border-tulip-200/80">
              <div className="flex sm:flex-col items-center sm:items-start gap-3">
                <div className="relative w-14 h-14 sm:w-full sm:h-24 rounded-xl overflow-hidden shrink-0 border border-tulip-200">
                  <Image
                    src="https://images.unsplash.com/photo-1502716119720-b23a93e5fe1b?auto=format&fit=crop&w=400&q=80"
                    alt="Pure Heritage Silks"
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 56px, 160px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/60 to-transparent" />
                  <span className="absolute bottom-1 left-2 font-serif text-sm font-bold text-white drop-shadow-xs">100%</span>
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="font-sans text-xs text-charcoal-800 font-semibold">Pure Heritage Silks</span>
                  <span className="font-sans text-[11px] text-charcoal-500 font-light">Natural, breathable fabrics</span>
                </div>
              </div>

              <div className="flex sm:flex-col items-center sm:items-start gap-3">
                <div className="relative w-14 h-14 sm:w-full sm:h-24 rounded-xl overflow-hidden shrink-0 border border-tulip-200">
                  <Image
                    src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=400&q=80"
                    alt="Artisanal Needlework"
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 56px, 160px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/60 to-transparent" />
                  <span className="absolute bottom-1 left-2 font-serif text-sm font-bold text-white drop-shadow-xs">40+ Hrs</span>
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="font-sans text-xs text-charcoal-800 font-semibold">Artisanal Needlework</span>
                  <span className="font-sans text-[11px] text-charcoal-500 font-light">By seasoned artisans</span>
                </div>
              </div>

              <div className="flex sm:flex-col items-center sm:items-start gap-3">
                <div className="relative w-14 h-14 sm:w-full sm:h-24 rounded-xl overflow-hidden shrink-0 border border-tulip-200">
                  <Image
                    src="https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=400&q=80"
                    alt="Custom Fit Standard"
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 56px, 160px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/60 to-transparent" />
                  <span className="absolute bottom-1 left-2 font-serif text-sm font-bold text-white drop-shadow-xs">Custom</span>
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="font-sans text-xs text-charcoal-800 font-semibold">Custom Fit Standard</span>
                  <span className="font-sans text-[11px] text-charcoal-500 font-light">Tailored to your size</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Link href="/about">
                <Button
                  variant="primary"
                  size="md"
                  rightIcon={<ArrowRight className="w-4 h-4" />}
                >
                  Our Story & Studio
                </Button>
              </Link>
              <Link href="/shop">
                <Button variant="ghost" size="md">
                  View Design Gallery
                </Button>
              </Link>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
};
