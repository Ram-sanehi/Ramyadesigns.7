"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { PORTFOLIO_WORKS } from "@/lib/data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { SlideUp, FadeIn } from "@/components/ui/Motion";
import { ArrowRight, Sparkles } from "lucide-react";

export const PortfolioMasonry: React.FC = () => {
  return (
    <section className="py-24 sm:py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
      <SectionHeading
        eyebrow="Our Design Gallery"
        title="Past Creations & Highlights"
        subtitle="A lovely peek at custom festive outfits, wedding party dresses, and special pieces handmade by Ramya for our wonderful clients."
        flourishVariant="diamond"
      />

      {/* Masonry / Irregular Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {PORTFOLIO_WORKS.map((item, idx) => (
          <SlideUp
            key={item.id}
            delay={idx * 0.1}
            className={
              idx === 0
                ? "sm:col-span-2 lg:col-span-1"
                : idx === 3
                ? "sm:col-span-2 lg:col-span-2"
                : "col-span-1"
            }
          >
            <div className="group relative rounded-2xl overflow-hidden bg-white border border-tulip-200 shadow-soft hover:shadow-card transition-all duration-700 h-full min-h-[380px] sm:min-h-[440px] flex flex-col justify-end">
              {/* Background Image */}
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-106"
              />

              {/* Gradient Scrim */}
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/95 via-charcoal-900/50 to-transparent opacity-85 group-hover:opacity-95 transition-opacity duration-500" />

              {/* Custom Work Badge */}
              <div className="absolute top-4 left-4 z-10 flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/45 backdrop-blur-md border border-white/20 text-[10px] font-sans uppercase tracking-widest text-tulip-200 shadow-xs">
                <Sparkles className="w-3 h-3 text-tulip-300" />
                <span>Custom Made • {item.year}</span>
              </div>

              {/* Text Information */}
              <div className="relative z-10 p-6 sm:p-8 text-white flex flex-col justify-end drop-shadow-sm">
                <span className="font-sans text-xs uppercase tracking-widest text-tulip-200 font-medium mb-1">
                  {item.category}
                </span>

                <h3 className="font-serif text-2xl sm:text-3xl font-normal text-white group-hover:text-tulip-100 transition-colors">
                  {item.title}
                </h3>

                <p className="font-sans text-xs sm:text-sm text-white/95 mt-2 font-normal leading-relaxed line-clamp-2 group-hover:line-clamp-none transition-all duration-300">
                  {item.description}
                </p>

                <div className="mt-4 pt-3 border-t border-white/15 flex items-center justify-between text-xs font-sans text-tulip-100/90 font-medium">
                  <span>Custom Handwork & Fitting</span>
                  <span className="italic font-serif text-sm">Past Design</span>
                </div>
              </div>
            </div>
          </SlideUp>
        ))}
      </div>

      {/* View Portfolio CTA */}
      <FadeIn delay={0.4} className="mt-14 text-center">
        <Link href="/shop">
          <Button
            variant="secondary"
            size="lg"
            rightIcon={<ArrowRight className="w-4 h-4" />}
          >
            Explore Full Boutique Shop & Gallery
          </Button>
        </Link>
      </FadeIn>
    </section>
  );
};
