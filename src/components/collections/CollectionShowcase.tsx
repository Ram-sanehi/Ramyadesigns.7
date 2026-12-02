"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { Collection, Product, DressSize } from "@/types";
import { DressCard } from "@/components/products/DressCard";
import { QuickViewModal } from "@/components/products/QuickViewModal";
import { Drawer } from "@/components/ui/Drawer";
import { Button } from "@/components/ui/Button";
import { ProductCardSkeleton } from "@/components/ui/Skeleton";
import { EmptySearchIllustration } from "@/components/ui/AtelierIllustrations";
import { isComingSoon } from "@/lib/site-mode";
import {
  SlidersHorizontal,
  ArrowUpDown,
  X,
  RotateCcw,
  Sparkles,
  ChevronDown,
} from "lucide-react";

interface CollectionShowcaseProps {
  collection: Collection;
  products: Product[];
}

export const CollectionShowcase: React.FC<CollectionShowcaseProps> = ({
  collection,
  products,
}) => {
  // Filter states
  const [selectedSize, setSelectedSize] = useState<string>("All");
  const [selectedFabric, setSelectedFabric] = useState<string>("All");
  const [selectedOccasion, setSelectedOccasion] = useState<string>("All");
  const [priceRange, setPriceRange] = useState<string>("All");
  const [sortBy, setSortBy] = useState<string>("featured");

  // UI states
  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [visibleCount, setVisibleCount] = useState(6);
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  // Available filter options
  const SIZES: (string | DressSize)[] = ["All", "XS", "S", "M", "L", "XL", "Custom"];
  const FABRICS = ["All", "Mulberry Silk", "Velvet", "Organza", "Chiffon", "Raw Silk"];
  const OCCASIONS = ["All", "Bridal", "Festive", "Party Wear", "Casual"];

  // Filter & Sort Logic
  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        // Size match
        if (selectedSize !== "All") {
          // If product doesn't restrict, default yes
        }
        // Fabric match
        if (selectedFabric !== "All" && p.fabric !== selectedFabric) {
          return false;
        }
        // Occasion match
        if (selectedOccasion !== "All" && p.occasion !== selectedOccasion) {
          return false;
        }
        // Price match
        const price = p.discountedPriceInr || p.basePriceInr;
        if (priceRange === "under-30k" && price >= 30000) return false;
        if (priceRange === "30k-40k" && (price < 30000 || price > 40000)) return false;
        if (priceRange === "above-40k" && price <= 40000) return false;

        return true;
      })
      .sort((a, b) => {
        const priceA = a.discountedPriceInr || a.basePriceInr;
        const priceB = b.discountedPriceInr || b.basePriceInr;
        if (sortBy === "price-low") return priceA - priceB;
        if (sortBy === "price-high") return priceB - priceA;
        if (sortBy === "popular") return (b.stockCount || 0) - (a.stockCount || 0);
        return 0; // featured/newest
      });
  }, [products, selectedSize, selectedFabric, selectedOccasion, priceRange, sortBy]);

  const displayedProducts = filteredProducts.slice(0, visibleCount);
  const hasMore = visibleCount < filteredProducts.length;

  const handleLoadMore = () => {
    setIsLoadingMore(true);
    setTimeout(() => {
      setVisibleCount((prev) => prev + 6);
      setIsLoadingMore(false);
    }, 500);
  };

  const handleResetFilters = () => {
    setSelectedSize("All");
    setSelectedFabric("All");
    setSelectedOccasion("All");
    setPriceRange("All");
    setSortBy("featured");
  };

  const activeFilterCount =
    (selectedSize !== "All" ? 1 : 0) +
    (selectedFabric !== "All" ? 1 : 0) +
    (selectedOccasion !== "All" ? 1 : 0) +
    (priceRange !== "All" ? 1 : 0);

  return (
    <div>
      {/* 1. HERO BANNER WITH COLLECTION STORY */}
      <section className="relative min-h-[60vh] sm:min-h-[70vh] flex items-center justify-center overflow-hidden bg-charcoal-900 text-white">
        <div className="absolute inset-0 z-0">
          <Image
            src={collection.bannerImageUrl}
            alt={collection.title}
            fill
            priority
            className="object-cover object-top filter brightness-[0.72]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/95 via-charcoal-900/40 to-charcoal-900/30" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-28 sm:py-36">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 mb-5 text-[11px] font-sans uppercase tracking-widest text-tulip-200">
            <Sparkles className="w-3.5 h-3.5 text-tulip-300" />
            <span>{collection.category} Lookbook</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl font-light text-blush-50 tracking-tight leading-[1.08] mb-6">
            {collection.title}
          </h1>

          <p className="font-serif italic text-lg sm:text-2xl text-tulip-100/95 max-w-2xl mx-auto mb-5 leading-relaxed">
            &ldquo;{collection.storyQuote}&rdquo;
          </p>

          <p className="font-sans text-xs sm:text-sm text-white/85 max-w-2xl mx-auto font-light leading-relaxed">
            {collection.description}
          </p>
        </div>
      </section>

      {/* 2. TOOLBAR: FILTERS & SORT */}
      <div className="sticky top-[68px] sm:top-[74px] z-30 bg-blush-50/95 backdrop-blur-md border-b border-tulip-200/80 py-4 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* Left: Filter Drawer Trigger & Active count */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsFilterDrawerOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-tulip-200 text-charcoal-900 font-sans text-xs tracking-subtle font-medium hover:border-rose-400 hover:text-rose-600 transition-colors shadow-xs"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Filters</span>
              {activeFilterCount > 0 && (
                <span className="w-5 h-5 rounded-full bg-rose-500 text-white text-[10px] flex items-center justify-center font-bold">
                  {activeFilterCount}
                </span>
              )}
            </button>

            {activeFilterCount > 0 && (
              <button
                onClick={handleResetFilters}
                className="hidden sm:inline-flex items-center gap-1.5 text-xs font-sans text-rose-600 hover:text-deep-rose-800"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset</span>
              </button>
            )}

            <span className="hidden md:inline font-sans text-xs text-charcoal-500 font-light">
              Showing {filteredProducts.length} of {products.length} creations
            </span>
          </div>

          {/* Right: Sort Dropdown */}
          <div className="flex items-center gap-2">
            <span className="hidden sm:inline text-xs font-sans text-charcoal-500 uppercase tracking-wider">
              Sort:
            </span>
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="appearance-none bg-white border border-tulip-200 rounded-xl px-4 py-2 pr-9 font-sans text-xs text-charcoal-900 font-medium focus:outline-none focus:border-rose-500 shadow-xs cursor-pointer"
              >
                <option value="featured">Featured / Newest</option>
                {!isComingSoon && (
                  <>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                  </>
                )}
                <option value="popular">Most Desired</option>
              </select>
              <ChevronDown className="w-4 h-4 text-charcoal-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>
        </div>
      </div>

      {/* 3. PRODUCT GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        {filteredProducts.length === 0 ? (
          <div className="py-16 sm:py-20 text-center flex flex-col items-center">
            <div className="mb-6">
              <EmptySearchIllustration className="w-44 h-44 sm:w-52 sm:h-52" />
            </div>
            <h4 className="font-serif text-3xl sm:text-4xl text-charcoal-900 mb-3 font-normal">
              No matching dresses found
            </h4>
            <p className="font-sans text-sm text-charcoal-500 max-w-sm mx-auto mb-8 font-light leading-relaxed">
              We couldn't find creations matching all your filter specifications. Try adjusting fabric, size, or price preferences.
            </p>
            <div className="flex gap-3">
              <Button variant="primary" onClick={handleResetFilters} leftIcon={<RotateCcw className="w-4 h-4" />}>
                Reset Filter Criteria
              </Button>
            </div>
          </div>
        ) : (
          <>
            {/* 2 columns on mobile, 3 to 4 on desktop with 3:4 portrait aspect */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
              {displayedProducts.map((dress, idx) => (
                <DressCard
                  key={dress.id}
                  product={dress}
                  onQuickView={(p) => setQuickViewProduct(p)}
                  priority={idx < 4}
                />
              ))}
            </div>

            {/* Load More / Soft Skeleton loader */}
            {hasMore && (
              <div className="mt-16 text-center">
                {isLoadingMore ? (
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
                    <ProductCardSkeleton />
                    <ProductCardSkeleton />
                    <ProductCardSkeleton />
                    <ProductCardSkeleton />
                  </div>
                ) : (
                  <Button
                    variant="secondary"
                    size="lg"
                    onClick={handleLoadMore}
                    className="min-w-[200px]"
                  >
                    Load More Creations
                  </Button>
                )}
              </div>
            )}
          </>
        )}
      </section>

      {/* STUDIO MOODBOARD & LOOKBOOK NOTES SUB-SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 sm:pb-24">
        <div className="bg-white rounded-3xl sm:rounded-[2.5rem] border border-tulip-200 shadow-soft p-8 sm:p-14 space-y-10">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs uppercase tracking-widest text-rose-600 font-semibold mb-2 block font-sans">
              Behind the Design
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-charcoal-900">
              The {collection.title} Moodboard
            </h2>
            <p className="font-sans text-xs sm:text-sm text-charcoal-600 mt-2 leading-relaxed">
              Designed with love in our Mumbai studio, exploring comfortable drapery, flattering colors, and pure Indian silks.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="group rounded-2xl overflow-hidden bg-blush-50 border border-tulip-200">
              <div className="relative h-60 w-full overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=800&q=85"
                  alt="Draping on the Dress Form"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/70 to-transparent" />
                <span className="absolute bottom-3 left-4 text-white font-serif text-base font-medium">
                  Graceful Draping
                </span>
              </div>
              <p className="p-4 font-sans text-xs text-charcoal-600 leading-relaxed">
                Flowing mulberry silks tailored to follow your natural silhouette with lightweight comfort.
              </p>
            </div>

            <div className="group rounded-2xl overflow-hidden bg-blush-50 border border-tulip-200">
              <div className="relative h-60 w-full overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1502716119720-b23a93e5fe1b?auto=format&fit=crop&w=800&q=85"
                  alt="Textile Heritage & Loom Silks"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/70 to-transparent" />
                <span className="absolute bottom-3 left-4 text-white font-serif text-base font-medium">
                  Heirloom Weaves
                </span>
              </div>
              <p className="p-4 font-sans text-xs text-charcoal-600 leading-relaxed">
                Hand-selected organza, tussar silk, and zari borders sourced directly from master Indian weaving families.
              </p>
            </div>

            <div className="group rounded-2xl overflow-hidden bg-blush-50 border border-tulip-200">
              <div className="relative h-60 w-full overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=85"
                  alt="Salon Movement & Finishing"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/70 to-transparent" />
                <span className="absolute bottom-3 left-4 text-white font-serif text-base font-medium">
                  Movement & Comfort Check
                </span>
              </div>
              <p className="p-4 font-sans text-xs text-charcoal-600 leading-relaxed">
                Every dress is tested in movement to ensure complete comfort, whether you are dancing or sitting.
              </p>
            </div>
          </div>

          {/* Bespoke CTA Bar */}
          <div className="p-6 rounded-2xl bg-gradient-to-r from-tulip-100/80 via-rose-50 to-blush-50 border border-tulip-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-center sm:text-left">
              <span className="text-xs font-sans font-semibold text-rose-700 uppercase tracking-widest block mb-0.5">
                Custom Tailoring & Sizing
              </span>
              <p className="font-serif text-lg text-charcoal-900 font-medium">
                Want to customize any dress in this collection?
              </p>
              <p className="font-sans text-xs text-charcoal-600">
                We can easily adjust sleeves, necklines, lengths, and customize to your exact measurements.
              </p>
            </div>
            <Link href="/bespoke" className="shrink-0">
              <Button variant="primary">
                Request Custom Dress →
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* 4. SLIM FILTER DRAWER */}
      <Drawer
        isOpen={isFilterDrawerOpen}
        onClose={() => setIsFilterDrawerOpen(false)}
        title="Refine Collection"
        subtitle={`${filteredProducts.length} dresses available`}
        footer={
          <div className="flex gap-3">
            <Button
              variant="secondary"
              onClick={handleResetFilters}
              className="flex-1"
            >
              Reset
            </Button>
            <Button
              variant="primary"
              onClick={() => setIsFilterDrawerOpen(false)}
              className="flex-1"
            >
              Apply Filters
            </Button>
          </div>
        }
      >
        <div className="flex flex-col gap-8 text-left">
          {/* Size Filter */}
          <div>
            <h4 className="text-xs font-sans uppercase tracking-widest text-charcoal-900 font-semibold mb-3">
              Size
            </h4>
            <div className="grid grid-cols-4 gap-2">
              {SIZES.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`py-2 text-xs font-sans rounded-lg border transition-all ${
                    selectedSize === size
                      ? "bg-rose-500 text-white border-rose-500 font-semibold"
                      : "bg-white text-charcoal-700 border-tulip-200 hover:border-rose-300"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Fabric Filter */}
          <div>
            <h4 className="text-xs font-sans uppercase tracking-widest text-charcoal-900 font-semibold mb-3">
              Fabric
            </h4>
            <div className="flex flex-wrap gap-2">
              {FABRICS.map((fabric) => (
                <button
                  key={fabric}
                  onClick={() => setSelectedFabric(fabric)}
                  className={`px-3 py-1.5 text-xs font-sans rounded-full border transition-all ${
                    selectedFabric === fabric
                      ? "bg-deep-rose-800 text-white border-deep-rose-800 font-medium"
                      : "bg-white text-charcoal-700 border-tulip-200 hover:border-rose-300"
                  }`}
                >
                  {fabric}
                </button>
              ))}
            </div>
          </div>

          {/* Occasion Filter */}
          <div>
            <h4 className="text-xs font-sans uppercase tracking-widest text-charcoal-900 font-semibold mb-3">
              Occasion
            </h4>
            <div className="flex flex-wrap gap-2">
              {OCCASIONS.map((occ) => (
                <button
                  key={occ}
                  onClick={() => setSelectedOccasion(occ)}
                  className={`px-3 py-1.5 text-xs font-sans rounded-full border transition-all ${
                    selectedOccasion === occ
                      ? "bg-rose-500 text-white border-rose-500 font-medium"
                      : "bg-white text-charcoal-700 border-tulip-200 hover:border-rose-300"
                  }`}
                >
                  {occ}
                </button>
              ))}
            </div>
          </div>

          {/* Price Range Filter */}
          {!isComingSoon && (
            <div>
              <h4 className="text-xs font-sans uppercase tracking-widest text-charcoal-900 font-semibold mb-3">
                Price Range
              </h4>
              <div className="flex flex-col gap-2 font-sans text-xs text-charcoal-800">
                {[
                  { label: "All Prices", value: "All" },
                  { label: "Under ₹30,000", value: "under-30k" },
                  { label: "₹30,000 – ₹40,000", value: "30k-40k" },
                  { label: "Above ₹40,000", value: "above-40k" },
                ].map((opt) => (
                  <label
                    key={opt.value}
                    className="flex items-center gap-2.5 p-2 rounded-lg hover:bg-tulip-100/50 cursor-pointer"
                  >
                    <input
                      type="radio"
                      name="price"
                      checked={priceRange === opt.value}
                      onChange={() => setPriceRange(opt.value)}
                      className="accent-rose-500"
                    />
                    <span>{opt.label}</span>
                  </label>
                ))}
              </div>
            </div>
          )}
        </div>
      </Drawer>

      {/* 5. QUICK VIEW MODAL */}
      <QuickViewModal
        product={quickViewProduct}
        isOpen={!!quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
};
