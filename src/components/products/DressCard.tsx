"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Product } from "@/types";
import { getDiscountPercentage } from "@/lib/utils";
import { isComingSoon } from "@/lib/site-mode";
import { Price } from "@/components/price";
import { SaleBadge } from "@/components/products/SaleBadge";

interface DressCardProps {
  product: Product;
  onQuickView?: (product: Product) => void;
  priority?: boolean;
}

export const DressCard: React.FC<DressCardProps> = ({
  product,
  priority = false,
}) => {
  const primaryImg = product.images[0]?.imageUrl || "";
  const hasCompareAtPrice =
    !isComingSoon &&
    getDiscountPercentage(product.basePriceInr, product.discountedPriceInr) !== null;
  const activePrice = hasCompareAtPrice ? product.discountedPriceInr! : product.basePriceInr;

  // Small tag: "Ready to ship" or "Made to order: 3-4 weeks"
  const isReadyToShip =
    product.shippingInfo?.toLowerCase().includes("ready to ship") ||
    product.shippingInfo?.toLowerCase().includes("ships within 24 hours") ||
    (Boolean(product.stockCount && product.stockCount >= 3) && product.occasion !== "Bridal");

  const shippingTag = isReadyToShip ? "Ready to ship" : "Made to order: 3-4 weeks";

  return (
    <div className="group flex flex-col h-full bg-white rounded-2xl overflow-hidden border border-tulip-200/80 shadow-soft hover:shadow-card transition-all duration-300">
      {/* 1. Image */}
      <Link
        href={`/product/${product.slug}`}
        className="relative aspect-[4/5] w-full overflow-hidden bg-[#FFF8F8] block select-none"
      >
        <Image
          src={primaryImg}
          alt={product.name}
          fill
          priority={priority}
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
        />
      </Link>

      {/* 2. Product Details: Name, Price, Tag ONLY */}
      <div className="p-4 flex flex-col justify-between flex-1 bg-white">
        <div>
          {/* Product Name: allows wrapping to two lines without '...' cutoff */}
          <Link
            href={`/product/${product.slug}`}
            className="font-serif text-base sm:text-lg font-normal text-charcoal-900 group-hover:text-rose-600 transition-colors line-clamp-2 min-h-[2.6rem] leading-snug"
          >
            {product.name}
          </Link>
        </div>

        <div className="mt-3 pt-3 border-t border-tulip-100 flex flex-wrap items-center justify-between gap-x-2 gap-y-1.5">
          {/* Price */}
          <div className="flex flex-wrap items-baseline gap-1.5">
            <Price
              amount={activePrice}
              size="sm"
              className={!isComingSoon ? "font-serif text-base sm:text-lg font-medium text-charcoal-900" : undefined}
            />
            {hasCompareAtPrice && (
              <span className="font-sans text-xs text-charcoal-400 line-through">
                <Price amount={product.basePriceInr} />
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {hasCompareAtPrice && (
              <SaleBadge
                basePriceInr={product.basePriceInr}
                discountedPriceInr={product.discountedPriceInr}
              />
            )}

            {/* Small Tag: "Ready to ship" or "Made to order: 3-4 weeks" */}
            <span
              className={`text-[10px] sm:text-[11px] font-sans px-2 py-0.5 rounded-sm whitespace-nowrap ${
                isReadyToShip
                  ? "bg-emerald-50 text-emerald-800 border border-emerald-200/70"
                  : "bg-tulip-50 text-rose-700 border border-tulip-200/80"
              }`}
            >
              {shippingTag}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
