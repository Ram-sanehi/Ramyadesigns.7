"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { FEATURED_COLLECTIONS } from "@/lib/data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SlideUp, FadeIn } from "@/components/ui/Motion";
import { ArrowRight, Sparkles } from "lucide-react";

export const FeaturedCollectionsGrid: React.FC = () => {
  return (
    <section className="py-24 sm:py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
      <SectionHeading
        eyebrow="Handmade Collections"
        title="Featured Collections"
        subtitle="Each collection is created with love around a special celebration—featuring pure silks, breathable linings, and delicate hand embroidery."
        flourishVariant="rose"
      />

      {/* Grid of 4 Tall Portrait Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
        {FEATURED_COLLECTIONS.map((col, idx) => (
          <SlideUp key={col.id} delay={idx * 0.12} className="h-full">
            <Link
              href={`/collections/${col.slug}`}
              className="group relative flex flex-col h-full rounded-2xl overflow-hidden bg-white border border-tulip-200/80 shadow-soft hover:shadow-card transition-all duration-700"
            >
              {/* Tall Portrait Image Container */}
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-tulip-100/50">
                <Image
                  src={col.bannerImageUrl}
                  alt={col.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  className="object-cover object-top transition-transform duration-1000 ease-out group-hover:scale-108 filter brightness-[0.92] group-hover:brightness-100"
                />

                {/* Soft dark gradient backdrop for high readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/90 via-charcoal-900/35 to-transparent opacity-90 group-hover:opacity-95 transition-opacity duration-500" />

                {/* Pill Counter badge */}
                <div className="absolute top-4 left-4 z-10 px-3 py-1 rounded-full bg-black/45 backdrop-blur-md border border-white/20 text-[11px] font-sans text-white uppercase tracking-wider shadow-xs">
                  {col.itemCount} Designs
                </div>

                {/* Overlay Text inside bottom of image */}
                <div className="absolute bottom-0 left-0 right-0 p-6 z-10 text-white flex flex-col justify-end drop-shadow-sm">
                  <span className="text-[10px] uppercase font-sans tracking-widest text-tulip-200 font-medium mb-1">
                    Boutique Collection
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-normal leading-tight text-white group-hover:text-tulip-100 transition-colors duration-300">
                    {col.title}
                  </h3>

                  <p className="font-sans text-xs text-white/95 line-clamp-2 mt-2 leading-relaxed font-normal">
                    {col.tagline}
                  </p>

                  {/* On hover or tap label appears with smooth slide-up */}
                  <div className="mt-4 pt-3 border-t border-white/20 flex items-center justify-between sm:opacity-0 sm:-translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
                    <span className="font-sans text-xs uppercase tracking-widest text-tulip-200 font-semibold">
                      Explore Collection
                    </span>
                    <div className="w-7 h-7 rounded-full bg-rose-500/90 text-white flex items-center justify-center transform group-hover:translate-x-1 transition-transform duration-300 shadow-sm">
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          </SlideUp>
        ))}
      </div>

      {/* Subtle Bottom Link */}
      <FadeIn delay={0.4} className="mt-14 text-center">
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 text-xs uppercase font-sans tracking-widest text-rose-600 hover:text-deep-rose-800 font-semibold group transition-colors"
        >
          <span>View All Collections in Shop</span>
          <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1.5 transition-transform" />
        </Link>
      </FadeIn>
    </section>
  );
};
