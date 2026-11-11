"use client";

import React from "react";
import Image from "next/image";
import { TESTIMONIALS } from "@/lib/data";
import { Quote, Sparkles } from "lucide-react";

export const CustomerReviews: React.FC = () => {
  // If no reviews are available, hide this section completely
  if (!TESTIMONIALS || TESTIMONIALS.length === 0) {
    return null;
  }

  // Pick up to 3 real reviews and map strictly to "First name, City"
  const reviews = TESTIMONIALS.slice(0, 3).map((item) => {
    // Extract first name (e.g. "Meera K. Singhania" -> "Meera")
    const firstName = item.author.trim().split(" ")[0];
    // Normalize city (e.g. "New Delhi" -> "Delhi", "Bengaluru" -> "Bengaluru")
    const city = item.location.replace(/^New\s+/i, "");
    return {
      id: item.id,
      quote: item.quote,
      clientNameAndCity: `${firstName}, ${city}`,
      dressName: item.dressName,
      dressImage: item.dressImage,
      avatar: item.avatar,
    };
  });

  return (
    <section className="py-16 sm:py-24 bg-white border-b border-tulip-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-1.5 text-rose-500 text-xs font-sans tracking-widest uppercase font-semibold mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Customer Love</span>
            <Sparkles className="w-3.5 h-3.5" />
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-charcoal-900 tracking-tight">
            Loved & Worn With Joy
          </h2>
          <p className="font-sans text-xs sm:text-sm text-charcoal-500 font-light mt-2 leading-relaxed">
            Real notes from women who wore our handmade dresses for their most special moments.
          </p>
        </div>

        {/* 3 Review Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="rounded-2xl bg-gradient-to-b from-blush-50 to-tulip-50/40 border border-tulip-200/80 p-6 sm:p-8 flex flex-col justify-between shadow-soft hover:shadow-card transition-all duration-300"
            >
              <div>
                {/* Sparkle rating & Quote icon */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Sparkles key={i} className="w-3.5 h-3.5 text-gold-500 fill-gold-500" />
                    ))}
                  </div>
                  <Quote className="w-5 h-5 text-rose-300 fill-rose-100" />
                </div>

                {/* Quote */}
                <blockquote className="font-serif text-base sm:text-lg text-charcoal-800 leading-relaxed italic mb-6">
                  &ldquo;{review.quote}&rdquo;
                </blockquote>
              </div>

              {/* Client Info: First name and city only */}
              <div className="pt-4 border-t border-tulip-200/70 flex items-center gap-3">
                {review.avatar && (
                  <div className="relative w-10 h-10 rounded-full overflow-hidden border border-rose-200 shrink-0">
                    <Image
                      src={review.avatar}
                      alt={review.clientNameAndCity}
                      fill
                      className="object-cover object-top"
                    />
                  </div>
                )}
                <div>
                  <span className="font-sans text-sm font-semibold text-charcoal-900 block">
                    {review.clientNameAndCity}
                  </span>
                  {review.dressName && (
                    <span className="font-sans text-[11px] text-rose-500 font-light block">
                      {review.dressName}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
