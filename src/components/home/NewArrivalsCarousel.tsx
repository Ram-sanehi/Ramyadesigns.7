"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { NEW_ARRIVALS } from "@/lib/data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { getDiscountPercentage } from "@/lib/utils";
import { isComingSoon } from "@/lib/site-mode";
import { Price } from "@/components/price";
import { SaleBadge } from "@/components/products/SaleBadge";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { useToast } from "@/components/ui/Toast";
import {
  ChevronLeft,
  ChevronRight,
  Heart,
  ShoppingBag,
  Sparkles,
  ArrowRight,
} from "lucide-react";

export const NewArrivalsCarousel: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const { addItem } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { toast } = useToast();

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

  const handleQuickAdd = (e: React.MouseEvent, dress: (typeof NEW_ARRIVALS)[0]) => {
    e.preventDefault();
    e.stopPropagation();
    addItem({
      productId: dress.id,
      productName: dress.name,
      slug: dress.slug,
      image: dress.images[0].imageUrl,
      size: "M", // Default standard size for quick add; can be customized on product page
      color: dress.colors?.[0]?.name,
      priceInr: dress.discountedPriceInr || dress.basePriceInr,
      quantity: 1,
      maxStock: 5,
    });
    toast({
      title: "Added to Your Bag",
      message: `${dress.name} (Size M) added to your shopping bag.`,
      type: "success",
    });
  };

  const handleWishlistToggle = (
    e: React.MouseEvent,
    dress: (typeof NEW_ARRIVALS)[0]
  ) => {
    e.preventDefault();
    e.stopPropagation();
    const inList = isInWishlist(dress.id);
    toggleWishlist({
      productId: dress.id,
      name: dress.name,
      slug: dress.slug,
      image: dress.images[0].imageUrl,
      priceInr: dress.basePriceInr,
      discountedPriceInr: dress.discountedPriceInr,
      tagline: dress.tagline,
    });
    toast({
      title: inList ? "Removed from Wishlist" : "Saved to Wishlist",
      message: `${dress.name} ${inList ? "removed from" : "added to"} your wishlist.`,
      type: "info",
    });
  };

  return (
    <section className="py-24 bg-gradient-to-b from-transparent via-blush-100/50 to-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header with Title and Scroll Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="text-left">
            <span className="text-xs font-sans font-medium uppercase tracking-widest text-rose-500 mb-2 block">
              Fresh from our Studio
            </span>
            <h2 className="font-serif text-3xl md:text-5xl font-normal text-charcoal-900 tracking-tight leading-tight">
              New Arrivals
            </h2>
            <p className="max-w-xl font-sans text-sm text-charcoal-600 mt-2 font-light">
              New designs fresh from our tailoring studio—made with pure Mulberry silks, soft lining, and delicate hand embroidery.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => scroll("left")}
              className="w-11 h-11 rounded-full bg-white border border-tulip-200 text-charcoal-700 flex items-center justify-center hover:bg-tulip-100 hover:text-rose-600 shadow-xs transition-colors"
              aria-label="Scroll left"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => scroll("right")}
              className="w-11 h-11 rounded-full bg-white border border-tulip-200 text-charcoal-700 flex items-center justify-center hover:bg-tulip-100 hover:text-rose-600 shadow-xs transition-colors"
              aria-label="Scroll right"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Horizontal Carousel Track */}
        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto pb-8 pt-2 scrollbar-none snap-x snap-mandatory scroll-smooth -mx-4 px-4 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8"
        >
          {NEW_ARRIVALS.map((dress) => {
            const inWishlist = isInWishlist(dress.id);
            return (
              <div
                key={dress.id}
                className="w-[280px] sm:w-[320px] md:w-[350px] shrink-0 snap-start flex flex-col"
              >
                <div className="group relative rounded-2xl overflow-hidden bg-white border border-tulip-200/70 shadow-soft hover:shadow-card transition-all duration-500 flex flex-col h-full">
                  {/* Portrait Image Container */}
                  <Link
                    href={`/dresses/${dress.slug}`}
                    className="relative aspect-[4/5] w-full overflow-hidden bg-[#FFF8F8] block"
                  >
                    <Image
                      src={dress.images[0].imageUrl}
                      alt={dress.name}
                      fill
                      sizes="(max-width: 768px) 280px, 350px"
                      className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-106"
                    />

                    {/* Gradient Overlay on Hover */}
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                    {/* Badge */}
                    {dress.badge && (
                      <div className="absolute top-3.5 left-3.5 z-10">
                        <Badge
                          variant={
                            dress.badge === "New"
                              ? "new"
                              : dress.badge === "Bestseller"
                              ? "bestseller"
                              : "limited"
                          }
                          showIcon={dress.badge === "New" || dress.badge === "Bestseller"}
                        >
                          {dress.badge}
                        </Badge>
                      </div>
                    )}

                    {/* Wishlist Button */}
                    <button
                      onClick={(e) => handleWishlistToggle(e, dress)}
                      className={`absolute top-3.5 right-3.5 z-10 w-9 h-9 rounded-full backdrop-blur-md flex items-center justify-center transition-all duration-200 shadow-xs ${
                        inWishlist
                          ? "bg-rose-500 text-white"
                          : "bg-white/85 text-charcoal-700 hover:text-rose-500 hover:bg-white"
                      }`}
                      aria-label={inWishlist ? "Remove from wishlist" : "Add to wishlist"}
                    >
                      <Heart
                        className={`w-4 h-4 ${inWishlist ? "fill-white" : ""}`}
                      />
                    </button>

                    {/* Quick Add To Bag Bar (Slides up on card hover) */}
                    <div className="absolute bottom-3 left-3 right-3 z-10 translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                      <Button
                        variant="deep"
                        size="sm"
                        onClick={(e) => handleQuickAdd(e, dress)}
                        className="w-full justify-center shadow-elevated gap-2 text-xs"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>Quick Add to Bag</span>
                      </Button>
                    </div>
                  </Link>

                  {/* Product Details */}
                  <div className="p-5 flex flex-col flex-1 justify-between bg-white">
                    <div>
                      {dress.collectionName && (
                        <span className="text-[10px] uppercase font-sans tracking-widest text-rose-500 font-semibold mb-1 block">
                          {dress.collectionName}
                        </span>
                      )}
                      <Link
                        href={`/dresses/${dress.slug}`}
                        className="font-serif text-lg md:text-xl text-charcoal-900 group-hover:text-rose-600 transition-colors line-clamp-1"
                      >
                        {dress.name}
                      </Link>
                      <p className="font-sans text-xs text-charcoal-500 mt-1 line-clamp-1 font-light">
                        {dress.tagline}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-tulip-100 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-baseline gap-1.5">
                        <Price
                          amount={
                            !isComingSoon &&
                            getDiscountPercentage(dress.basePriceInr, dress.discountedPriceInr) !== null
                              ? dress.discountedPriceInr!
                              : dress.basePriceInr
                          }
                          size="sm"
                          className={!isComingSoon ? "font-serif text-lg font-medium text-charcoal-900" : undefined}
                        />
                        {!isComingSoon &&
                          getDiscountPercentage(dress.basePriceInr, dress.discountedPriceInr) !== null && (
                            <span className="font-sans text-xs text-charcoal-400 line-through">
                              <Price amount={dress.basePriceInr} />
                            </span>
                          )}
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5">
                        <SaleBadge
                          basePriceInr={dress.basePriceInr}
                          discountedPriceInr={dress.discountedPriceInr}
                        />
                        <span className="text-[11px] font-sans text-charcoal-500 bg-tulip-50 border border-tulip-200/60 px-2 py-0.5 rounded-sm">
                          Made-to-Measure
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* View All Dresses Button */}
        <div className="mt-8 text-center">
          <Link href="/shop">
            <Button
              variant="secondary"
              size="md"
              rightIcon={<ArrowRight className="w-4 h-4" />}
            >
              Shop All Dresses & Gowns
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};
