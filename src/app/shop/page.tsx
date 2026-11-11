import React, { Suspense } from "react";
import type { Metadata } from "next";
import { ShopView } from "./ShopView";

export const metadata: Metadata = {
  title: "Shop Handcrafted Dresses, Bridal & Festive Wear | Ramya Designs",
  description:
    "Browse our complete boutique collection of made-to-measure dresses, bridal outfits, party wear, festive gowns, and everyday silks tailored with love.",
};

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-blush-50 pt-28 pb-20 flex items-center justify-center">
          <div className="flex flex-col items-center gap-3">
            <div className="w-8 h-8 rounded-full border-2 border-rose-500 border-t-transparent animate-spin" />
            <span className="font-serif text-charcoal-700 text-sm">Loading Ramya Designs Studio shop...</span>
          </div>
        </div>
      }
    >
      <ShopView />
    </Suspense>
  );
}
