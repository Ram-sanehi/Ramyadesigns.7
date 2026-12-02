"use client";

import React, { useState, useEffect, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { MessageCircle, ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ALL_PRODUCTS } from "@/lib/data";
import { Price } from "@/components/price";
import { isComingSoon } from "@/lib/site-mode";
import { safeGetStorageArray } from "@/lib/localStorage";
import { Product } from "@/types";

export const HeroSection: React.FC = () => {
  const [products, setProducts] = useState<Product[]>(ALL_PRODUCTS);

  useEffect(() => {
    const storedProds = safeGetStorageArray<Product>("ramya_products", (item) =>
      item && typeof item === "object" && typeof (item as Product).id === "string"
        ? (item as Product)
        : null
    );
    if (storedProds.length > 0) {
      setProducts(storedProds);
    }
  }, []);

  const minPrice = useMemo(() => {
    const validPrices = products
      .filter((p) => p.isPublished !== false)
      .map((p) => p.discountedPriceInr || p.basePriceInr)
      .filter((price): price is number => typeof price === "number" && !isNaN(price) && price > 0);

    return validPrices.length > 0 ? Math.min(...validPrices) : 28500;
  }, [products]);
  return (
    <section className="relative min-h-[85vh] sm:min-h-[90vh] w-full flex items-center justify-center overflow-hidden bg-charcoal-900 select-none">
      {/* Background Image with warm rose-tinted gradient overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=2000&q=85"
          alt="Handmade dresses by Ramya Designs"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center filter brightness-[0.78]"
        />
        {/* Warm boutique gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/90 via-charcoal-900/40 to-charcoal-900/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-deep-rose-950/40 via-transparent to-deep-rose-950/40" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white py-24 sm:py-32 flex flex-col items-center">
        {/* Subtle boutique eyebrow */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 mb-6 text-[11px] sm:text-xs font-sans tracking-widest uppercase text-tulip-200">
          <Sparkles className="w-3.5 h-3.5 text-tulip-300" />
          <span>Ramya Designs Studio • Handcrafted Elegance</span>
          <Sparkles className="w-3.5 h-3.5 text-tulip-300" />
        </div>

        {/* Short Headline */}
        <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl font-light tracking-tight leading-[1.1] text-blush-50 mb-5 drop-shadow-md">
          Dresses made with love, made for you
        </h1>

        {/* Subline */}
        <p className="max-w-2xl mx-auto font-sans text-base sm:text-lg md:text-xl text-white/90 font-light leading-relaxed mb-4 tracking-subtle">
          Handcrafted festive & party wear tailored to your exact measurements, delivered to your door.
        </p>

        {/* Dynamic price line */}
        <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-white/15 backdrop-blur-sm border border-tulip-300/40 mb-8 text-xs sm:text-sm font-sans font-medium text-tulip-200">
          {isComingSoon ? (
            <span>Launching soon</span>
          ) : (
            <span>
              Dresses from <Price amount={minPrice} />
            </span>
          )}
          <span className="text-white/40">•</span>
          <span className="text-white/90 font-light">Free delivery across India</span>
        </div>

        {/* Two Action Buttons: "Shop Now" & "Chat on WhatsApp" */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 w-full sm:w-auto">
          <Link href="/shop" className="w-full sm:w-auto">
            <Button
              variant="primary"
              size="lg"
              rightIcon={<ArrowRight className="w-4 h-4" />}
              className="w-full sm:w-auto shadow-elevated text-sm sm:text-base font-medium px-8 py-3.5"
            >
              Shop Now
            </Button>
          </Link>

          <a
            href="https://wa.me/919214517402?text=Hello%20Ramya%20Designs%20Studio!%20I'm%20browsing%20your%20website%20and%20would%20love%20to%20chat%20about%20a%20dress."
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto"
          >
            <Button
              variant="outline-white"
              size="lg"
              leftIcon={<MessageCircle className="w-4 h-4 text-tulip-200" />}
              className="w-full sm:w-auto text-sm sm:text-base font-medium px-7 py-3.5 border-white/40 hover:bg-white/15"
            >
              Chat on WhatsApp
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
};
