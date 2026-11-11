"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { NEW_ARRIVALS } from "@/lib/data";
import { DressCard } from "@/components/products/DressCard";
import { Button } from "@/components/ui/Button";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";

export const NewArrivalsSection: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollAmount = clientWidth * 0.75;
      scrollRef.current.scrollTo({
        left: direction === "left" ? scrollLeft - scrollAmount : scrollLeft + scrollAmount,
        behavior: "smooth",
      });
    }
  };

  // 6 curated products
  const products = NEW_ARRIVALS.slice(0, 6);

  return (
    <section className="py-16 sm:py-24 bg-blush-50/70 border-b border-tulip-200/60 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-12 gap-4">
          <div>
            <span className="text-xs font-sans font-semibold uppercase tracking-widest text-rose-500 mb-1.5 block">
              Handcrafted in India
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-charcoal-900 tracking-tight">
              New Arrivals
            </h2>
            <p className="font-sans text-xs sm:text-sm text-charcoal-500 font-light mt-1 max-w-md">
              Fresh designs from our studio—pure silks, soft organza, and custom fit for you.
            </p>
          </div>

          {/* Desktop/Tablet Arrow Navigation */}
          <div className="hidden sm:flex items-center gap-2">
            <button
              onClick={() => scroll("left")}
              className="w-10 h-10 rounded-full bg-white border border-tulip-200 text-charcoal-700 flex items-center justify-center hover:bg-tulip-100 hover:text-rose-600 shadow-xs transition-colors"
              aria-label="Scroll left"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => scroll("right")}
              className="w-10 h-10 rounded-full bg-white border border-tulip-200 text-charcoal-700 flex items-center justify-center hover:bg-tulip-100 hover:text-rose-600 shadow-xs transition-colors"
              aria-label="Scroll right"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Product Cards: Horizontal scroll on mobile, responsive grid on desktop */}
        <div
          ref={scrollRef}
          className="flex sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 overflow-x-auto sm:overflow-visible pb-4 sm:pb-0 scrollbar-none snap-x snap-mandatory -mx-4 px-4 sm:mx-0 sm:px-0"
        >
          {products.map((dress) => (
            <div
              key={dress.id}
              className="w-[260px] sm:w-auto shrink-0 snap-start flex flex-col"
            >
              <DressCard product={dress} />
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="mt-10 text-center">
          <Link href="/shop">
            <Button
              variant="secondary"
              size="md"
              rightIcon={<ArrowRight className="w-4 h-4" />}
            >
              Shop All Dresses
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};
