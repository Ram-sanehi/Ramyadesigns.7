"use client";

import React from "react";
import Image from "next/image";
import { TESTIMONIALS } from "@/lib/data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SlideUp } from "@/components/ui/Motion";
import { Sparkles, Quote, Heart } from "lucide-react";

export const TestimonialsSection: React.FC = () => {
  return (
    <section className="py-24 sm:py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
      <SectionHeading
        eyebrow="Customer Love"
        title="Loved & Worn With Joy"
        subtitle="Real notes from women who chose Ramya Designs for weddings, family celebrations, and special evenings."
        flourishVariant="rose"
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {TESTIMONIALS.map((item, idx) => (
          <SlideUp key={item.id} delay={idx * 0.15} className="h-full">
            <div className="group relative h-full flex flex-col justify-between rounded-3xl bg-white border border-tulip-200/90 shadow-soft hover:shadow-card transition-all duration-500 overflow-hidden">
              {/* Picture of the Dress worn by Customer */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-tulip-100/50">
                <Image
                  src={item.dressImage}
                  alt={item.dressName}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-106"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/80 via-charcoal-900/20 to-transparent" />

                {/* Tag on Image */}
                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-white">
                  <span className="text-[11px] font-sans font-medium uppercase tracking-wider text-tulip-200 truncate">
                    {item.dressName}
                  </span>
                  <div className="flex items-center gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Sparkles key={i} className="w-3 h-3 text-gold-400 fill-gold-400" />
                    ))}
                  </div>
                </div>
              </div>

              {/* Testimonial Quote & Customer Profile */}
              <div className="p-7 sm:p-8 flex-1 flex flex-col justify-between">
                {/* Quote Body */}
                <div className="mb-6">
                  <Quote className="w-6 h-6 text-rose-300 fill-rose-100 mb-3 stroke-[1.2]" />
                  <blockquote className="font-serif text-base sm:text-lg text-charcoal-800 leading-relaxed italic font-normal">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                </div>

                {/* Customer Avatar & Info */}
                <div className="pt-5 border-t border-tulip-100 flex items-center gap-3.5">
                  <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-rose-300 shrink-0 shadow-xs">
                    <Image
                      src={item.avatar}
                      alt={item.author}
                      fill
                      className="object-cover object-top"
                    />
                  </div>
                  <div>
                    <span className="font-serif text-base font-medium text-charcoal-900 block leading-tight">
                      {item.author}
                    </span>
                    <span className="font-sans text-xs text-charcoal-500 font-light block">
                      {item.role} • {item.location}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </SlideUp>
        ))}
      </div>
    </section>
  );
};
