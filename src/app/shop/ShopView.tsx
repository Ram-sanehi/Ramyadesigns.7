"use client";

import React, { useState, useMemo, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import { ALL_PRODUCTS, ALL_COLLECTIONS, PORTFOLIO_ITEMS } from "@/lib/data";
import { Product, Collection, PortfolioItem, DressSize } from "@/types";
import { DressCard } from "@/components/products/DressCard";
import { QuickViewModal } from "@/components/products/QuickViewModal";
import { Drawer } from "@/components/ui/Drawer";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { ShopBespokeFaq } from "@/components/ui/ShopBespokeFaq";
import { isComingSoon } from "@/lib/site-mode";
import {
  SlidersHorizontal,
  ArrowUpDown,
  X,
  RotateCcw,
  Sparkles,
  Heart,
  MessageCircle,
  Maximize2,
  Calendar,
  Layers,
  ArrowRight,
  ChevronDown,
  ShoppingBag,
  Compass,
} from "lucide-react";

const CATEGORY_CHIPS = ["All", "Bridal", "Party Wear", "Festive", "Everyday"] as const;
type CategoryChip = (typeof CATEGORY_CHIPS)[number];

const SIZES: (string | DressSize)[] = ["All", "XS", "S", "M", "L", "XL", "Custom"];
const FABRICS = ["All", "Mulberry Silk", "Velvet", "Organza", "Chiffon", "Raw Silk", "Pure Linen"];

function isBridalFestiveParam(param: string | null): boolean {
  return (param || "").toLowerCase().replace(/[^a-z]+/g, " ").trim() === "bridal festive";
}

function matchesProductCategory(p: Product, category: Exclude<CategoryChip, "All">): boolean {
  if (category === "Bridal") {
    return (
      p.occasion === "Bridal" ||
      Boolean(p.tags?.some((t) => t.toLowerCase().includes("bridal"))) ||
      p.name.toLowerCase().includes("bridal") ||
      p.name.toLowerCase().includes("lehenga")
    );
  }
  if (category === "Party Wear") {
    return (
      p.occasion === "Party Wear" ||
      Boolean(p.tags?.some((t) => t.toLowerCase().includes("party"))) ||
      p.name.toLowerCase().includes("gown") ||
      p.name.toLowerCase().includes("midi")
    );
  }
  if (category === "Festive") {
    return (
      p.occasion === "Festive" ||
      Boolean(p.tags?.some((t) => t.toLowerCase().includes("festive"))) ||
      p.name.toLowerCase().includes("anarkali") ||
      p.name.toLowerCase().includes("velvet")
    );
  }
  return (
    p.occasion === "Casual" ||
    p.occasion === "Everyday" ||
    Boolean(p.tags?.some((t) => t.toLowerCase().includes("casual") || t.toLowerCase().includes("everyday"))) ||
    p.name.toLowerCase().includes("maxi") ||
    Boolean(p.fabric?.toLowerCase().includes("linen"))
  );
}

function matchesCollectionCategory(
  col: (typeof ALL_COLLECTIONS)[number],
  category: Exclude<CategoryChip, "All">
): boolean {
  const tag = (col.category || "").toLowerCase();
  if (category === "Bridal") return tag.includes("bridal") || col.slug.includes("trousseau");
  if (category === "Party Wear") return tag.includes("party") || col.slug.includes("gulmohar");
  if (category === "Festive") return tag.includes("festive") || col.slug.includes("velvet");
  return tag.includes("casual") || col.slug.includes("monsoon");
}

function matchesGalleryCategory(item: PortfolioItem, category: Exclude<CategoryChip, "All">): boolean {
  const cat = (item.category || "").toLowerCase();
  if (category === "Bridal") return cat.includes("bridal") || cat.includes("wedding");
  if (category === "Party Wear") return cat.includes("gown") || cat.includes("dress") || cat.includes("cocktail");
  if (category === "Festive") return cat.includes("festive") || cat.includes("embroidery") || cat.includes("zardozi");
  return cat.includes("casual") || cat.includes("resort");
}

export const ShopView: React.FC = () => {
  const searchParams = useSearchParams();
  const router = useRouter();

  // Active category chip from URL or state
  const initialCategoryParam = searchParams.get("category");
  const initialBridalFestive = isBridalFestiveParam(initialCategoryParam);
  const initialCategory: CategoryChip = initialBridalFestive
    ? "All"
    : CATEGORY_CHIPS.find(
        (c) => c.toLowerCase() === (initialCategoryParam || "").toLowerCase().replace("-", " ")
      ) || "All";

  // Active collection filter from URL
  const initialCollectionParam = searchParams.get("collection") || "All";

  const [activeChip, setActiveChip] = useState<CategoryChip>(initialCategory);
  const [isBridalFestive, setIsBridalFestive] = useState<boolean>(initialBridalFestive);
  const [selectedCollection, setSelectedCollection] = useState<string>(initialCollectionParam);
  const [activeTab, setActiveTab] = useState<"dresses" | "collections" | "gallery">(
    initialCollectionParam !== "All" ? "dresses" : "dresses"
  );

  // Secondary filters
  const [selectedSize, setSelectedSize] = useState<string>("All");
  const [selectedFabric, setSelectedFabric] = useState<string>("All");
  const [priceRange, setPriceRange] = useState<string>("All");
  const [sortBy, setSortBy] = useState<string>("featured");

  // Modals & Drawers
  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [selectedGalleryItem, setSelectedGalleryItem] = useState<PortfolioItem | null>(null);

  // Sync category and collection when URL searchParams change
  useEffect(() => {
    const cat = searchParams.get("category");
    if (cat) {
      if (isBridalFestiveParam(cat)) {
        setIsBridalFestive(true);
        setActiveChip("All");
      } else {
        setIsBridalFestive(false);
        const matched = CATEGORY_CHIPS.find(
          (c) => c.toLowerCase() === cat.toLowerCase().replace("-", " ")
        );
        if (matched) {
          setActiveChip(matched);
        }
      }
    } else {
      setIsBridalFestive(false);
      setActiveChip("All");
    }

    const colParam = searchParams.get("collection");
    if (colParam) {
      const matchedCol = ALL_COLLECTIONS.find(
        (c) =>
          c.slug.toLowerCase() === colParam.toLowerCase() ||
          c.id.toLowerCase() === colParam.toLowerCase() ||
          c.title.toLowerCase() === colParam.toLowerCase()
      );
      if (matchedCol) {
        setSelectedCollection(matchedCol.slug);
        setActiveTab("dresses");
      }
    } else {
      setSelectedCollection("All");
    }
  }, [searchParams]);

  // Selected Collection object
  const selectedCollectionObj = useMemo(() => {
    if (selectedCollection === "All") return null;
    return (
      ALL_COLLECTIONS.find(
        (c) =>
          c.slug.toLowerCase() === selectedCollection.toLowerCase() ||
          c.id.toLowerCase() === selectedCollection.toLowerCase() ||
          c.title.toLowerCase() === selectedCollection.toLowerCase()
      ) || null
    );
  }, [selectedCollection]);

  const handleChipClick = (chip: CategoryChip) => {
    setIsBridalFestive(false);
    setActiveChip(chip);
    setSelectedCollection("All");
    if (chip === "All") {
      router.push("/shop", { scroll: false });
    } else {
      router.push(`/shop?category=${encodeURIComponent(chip)}`, { scroll: false });
    }
  };

  const handleCollectionSelect = (colSlug: string) => {
    setSelectedCollection(colSlug);
    setActiveTab("dresses");
    if (colSlug === "All") {
      if (isBridalFestive) {
        router.push("/shop?category=bridal-festive", { scroll: false });
      } else if (activeChip === "All") {
        router.push("/shop", { scroll: false });
      } else {
        router.push(`/shop?category=${encodeURIComponent(activeChip)}`, { scroll: false });
      }
    } else {
      router.push(`/shop?collection=${encodeURIComponent(colSlug)}`, { scroll: false });
    }
  };

  // Filtered Products
  const filteredProducts = useMemo(() => {
    return ALL_PRODUCTS.filter((p) => {
      // 1. Collection filter (exact collection matching)
      if (selectedCollectionObj) {
        const matchesCollection =
          p.collectionId === selectedCollectionObj.id ||
          p.collectionName?.toLowerCase() === selectedCollectionObj.title.toLowerCase();
        if (!matchesCollection) return false;
      }

      // 2. Category chip / bridal-festive match (when no specific collection is chosen)
      if (!selectedCollectionObj) {
        if (isBridalFestive) {
          if (!matchesProductCategory(p, "Bridal") && !matchesProductCategory(p, "Festive")) {
            return false;
          }
        } else if (activeChip !== "All") {
          if (!matchesProductCategory(p, activeChip)) return false;
        }
      }

      // 3. Fabric match
      if (selectedFabric !== "All" && (!p.fabric || !p.fabric.toLowerCase().includes(selectedFabric.toLowerCase()))) {
        return false;
      }

      // 4. Price match
      const price = p.discountedPriceInr || p.basePriceInr;
      if (priceRange === "under-30k" && price >= 30000) return false;
      if (priceRange === "30k-40k" && (price < 30000 || price > 40000)) return false;
      if (priceRange === "above-40k" && price <= 40000) return false;

      return true;
    }).sort((a, b) => {
      const priceA = a.discountedPriceInr || a.basePriceInr;
      const priceB = b.discountedPriceInr || b.basePriceInr;
      if (sortBy === "price-low") return priceA - priceB;
      if (sortBy === "price-high") return priceB - priceA;
      if (sortBy === "popular") return (b.stockCount || 0) - (a.stockCount || 0);
      return 0;
    });
  }, [selectedCollectionObj, isBridalFestive, activeChip, selectedFabric, priceRange, sortBy]);

  // Filtered Collections matching the chip
  const filteredCollections = useMemo(() => {
    if (isBridalFestive) {
      return ALL_COLLECTIONS.filter(
        (col) => matchesCollectionCategory(col, "Bridal") || matchesCollectionCategory(col, "Festive")
      );
    }
    if (activeChip === "All") return ALL_COLLECTIONS;
    return ALL_COLLECTIONS.filter((col) => matchesCollectionCategory(col, activeChip));
  }, [isBridalFestive, activeChip]);

  // Filtered Gallery items matching the chip
  const filteredGallery = useMemo(() => {
    if (isBridalFestive) {
      return PORTFOLIO_ITEMS.filter(
        (item) => matchesGalleryCategory(item, "Bridal") || matchesGalleryCategory(item, "Festive")
      );
    }
    if (activeChip === "All") return PORTFOLIO_ITEMS;
    return PORTFOLIO_ITEMS.filter((item) => matchesGalleryCategory(item, activeChip));
  }, [isBridalFestive, activeChip]);

  const activeFiltersCount =
    (selectedCollection !== "All" ? 1 : 0) +
    (selectedFabric !== "All" ? 1 : 0) +
    (selectedSize !== "All" ? 1 : 0) +
    (priceRange !== "All" ? 1 : 0);

  const handleResetFilters = () => {
    setSelectedCollection("All");
    setSelectedSize("All");
    setSelectedFabric("All");
    setPriceRange("All");
    setSortBy("featured");
    if (isBridalFestive) {
      router.push("/shop?category=bridal-festive", { scroll: false });
    } else if (activeChip === "All") {
      router.push("/shop", { scroll: false });
    } else {
      router.push(`/shop?category=${encodeURIComponent(activeChip)}`, { scroll: false });
    }
  };

  return (
    <div className="min-h-screen bg-blush-50 pt-24 sm:pt-28 pb-24 text-charcoal-900">
      {/* 1. SHOP HEADER & EDITORIAL HERO */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-8 sm:pb-12 text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-tulip-100/80 border border-tulip-200 text-rose-700 font-sans text-xs uppercase tracking-widest font-semibold mb-3">
          <Sparkles className="w-3.5 h-3.5 text-rose-500" />
          <span>Ramya Designs Shop</span>
          <Sparkles className="w-3.5 h-3.5 text-rose-500" />
        </div>

        <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-charcoal-900 font-normal tracking-tight mb-4 leading-tight">
          Handcrafted Dresses & Custom Outfits
        </h1>
        <p className="font-sans text-xs sm:text-sm text-charcoal-600 max-w-2xl mx-auto leading-relaxed font-light">
          Each piece is lovingly tailored in India with pure Mulberry silks, soft organza, velvet, and delicate embroidery. Made to celebrate your unique fit and joyous occasions.
        </p>

        {/* 2. EXACT 5 FILTER CHIPS (All, Bridal, Party Wear, Festive, Everyday) */}
        <div className="mt-8 flex items-center justify-center">
          <div className="flex items-center gap-2 sm:gap-3 overflow-x-auto pb-2 px-2 max-w-full no-scrollbar">
            {CATEGORY_CHIPS.map((chip) => {
              const isActive = !isBridalFestive && activeChip === chip;
              return (
                <button
                  key={chip}
                  onClick={() => handleChipClick(chip)}
                  className={`px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-sans whitespace-nowrap transition-all duration-300 shadow-xs border ${
                    isActive
                      ? "bg-rose-500 border-rose-500 text-white font-semibold shadow-soft scale-105"
                      : "bg-white/90 border-tulip-200 text-charcoal-700 hover:bg-tulip-100/70 hover:border-tulip-300"
                  }`}
                >
                  {chip === "All" ? "All Designs" : chip}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3. SECTION TABS (Dresses, Collections, Design Gallery) */}
        <div className="mt-6 flex items-center justify-center gap-2 border-b border-tulip-200/70 max-w-lg mx-auto">
          {[
            { id: "dresses", label: `Dresses (${filteredProducts.length})` },
            { id: "collections", label: `Lookbooks (${filteredCollections.length})` },
            { id: "gallery", label: `Custom Gallery (${filteredGallery.length})` },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`pb-2.5 px-3 text-xs sm:text-sm font-serif transition-colors relative ${
                activeTab === tab.id
                  ? "text-rose-600 font-semibold"
                  : "text-charcoal-500 hover:text-charcoal-800"
              }`}
            >
              {tab.label}
              {activeTab === tab.id && (
                <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-rose-500 rounded-full" />
              )}
            </button>
          ))}
        </div>
      </section>

      {/* 4. MAIN CONTENT AREA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* VIEW 1: DRESSES CATALOG */}
        {activeTab === "dresses" && (
          <div className="space-y-6">
            {/* Filter Toolbar (Sort & Refine) */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-tulip-200/60">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-sans text-charcoal-500">
                  Showing <strong className="text-charcoal-900 font-semibold">{filteredProducts.length}</strong> styles
                  {selectedCollectionObj ? (
                    <span>
                      {" "}in <span className="text-rose-600 font-medium">{selectedCollectionObj.title}</span>
                    </span>
                  ) : isBridalFestive ? (
                    <span>
                      {" "}in <span className="text-rose-600 font-medium">Bridal & Festive</span>
                    </span>
                  ) : activeChip !== "All" ? (
                    <span>
                      {" "}in <span className="text-rose-600 font-medium">{activeChip}</span>
                    </span>
                  ) : null}
                </span>

                {selectedCollectionObj && (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-tulip-100 text-rose-700 text-xs font-medium border border-tulip-200">
                    <span>{selectedCollectionObj.title}</span>
                    <button
                      onClick={() => handleCollectionSelect("All")}
                      className="hover:text-rose-900 ml-0.5"
                      aria-label="Remove collection filter"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}

                {isBridalFestive && !selectedCollectionObj && (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-tulip-100 text-rose-700 text-xs font-medium border border-tulip-200">
                    <span>Bridal &amp; Festive</span>
                    <button
                      onClick={() => handleChipClick("All")}
                      className="hover:text-rose-900 ml-0.5"
                      aria-label="Remove Bridal & Festive filter"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}
              </div>

              <div className="flex items-center gap-3">
                {/* Sort dropdown */}
                <div className="relative inline-block text-xs font-sans">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="bg-white pl-3 pr-8 py-2 rounded-xl border border-tulip-200 text-charcoal-800 focus:outline-none focus:ring-2 focus:ring-rose-400 cursor-pointer shadow-xs appearance-none text-xs"
                  >
                    <option value="featured">Sort: Featured</option>
                    {!isComingSoon && (
                      <>
                        <option value="price-low">Price: Low to High</option>
                        <option value="price-high">Price: High to Low</option>
                      </>
                    )}
                    <option value="popular">Most Loved</option>
                  </select>
                  <ChevronDown className="w-3.5 h-3.5 absolute right-2.5 top-1/2 -translate-y-1/2 text-charcoal-400 pointer-events-none" />
                </div>

                {/* Filter button */}
                <button
                  onClick={() => setIsFilterDrawerOpen(true)}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-sans transition-all ${
                    activeFiltersCount > 0
                      ? "bg-rose-50 border-rose-300 text-rose-700 font-medium"
                      : "bg-white border-tulip-200 text-charcoal-700 hover:bg-tulip-50 shadow-xs"
                  }`}
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  <span>Filters</span>
                  {activeFiltersCount > 0 && (
                    <span className="w-4 h-4 rounded-full bg-rose-500 text-white text-[10px] flex items-center justify-center font-bold">
                      {activeFiltersCount}
                    </span>
                  )}
                </button>
              </div>
            </div>

            {/* Product Grid */}
            {filteredProducts.length === 0 ? (
              <div className="py-20 text-center bg-white/70 rounded-3xl border border-tulip-200 p-8 shadow-soft">
                <ShoppingBag className="w-12 h-12 text-rose-300 mx-auto mb-3" />
                <h3 className="font-serif text-2xl text-charcoal-900 mb-1">No Dresses Found</h3>
                <p className="font-sans text-xs text-charcoal-500 max-w-sm mx-auto mb-6">
                  We couldn't find any designs matching your selected filters in{" "}
                  {isBridalFestive ? "Bridal & Festive" : activeChip}.
                </p>
                <Button variant="secondary" size="sm" onClick={handleResetFilters}>
                  Clear All Filters
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
                {filteredProducts.map((dress) => (
                  <DressCard
                    key={dress.id}
                    product={dress}
                    onQuickView={(p) => setQuickViewProduct(p)}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {/* VIEW 2: COLLECTIONS & LOOKBOOKS */}
        {activeTab === "collections" && (
          <div className="space-y-10">
            <div className="text-center max-w-xl mx-auto mb-8">
              <span className="text-[11px] font-sans uppercase tracking-widest text-rose-500 font-semibold block mb-1">
                Seasonal Lookbooks
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl text-charcoal-900">
                Explore Themed Stories
              </h2>
              <p className="font-sans text-xs text-charcoal-600 mt-1">
                Curated harmonies of color, pure silk textiles, and hand-embroidered silhouettes.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10">
              {filteredCollections.map((col) => (
                <div
                  key={col.id}
                  className="group bg-white rounded-3xl border border-tulip-200/80 shadow-soft overflow-hidden hover:shadow-elevated transition-all flex flex-col"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-tulip-100">
                    <Image
                      src={col.bannerImageUrl}
                      alt={col.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                      sizes="(max-width: 768px) 100vw, 600px"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/85 via-charcoal-900/30 to-transparent" />
                    <div className="absolute top-4 right-4 z-10 px-3 py-1 rounded-full bg-black/45 backdrop-blur-xs border border-white/20 text-[11px] font-sans text-white font-medium">
                      {col.itemCount} {col.itemCount === 1 ? "Design" : "Designs"}
                    </div>
                    <div className="absolute bottom-4 left-4 right-4 text-white">
                      <span className="text-[10px] font-sans uppercase tracking-widest px-2.5 py-1 rounded-full bg-white/20 backdrop-blur-xs font-semibold inline-block mb-1">
                        {col.category}
                      </span>
                      <h3 className="font-serif text-2xl font-normal drop-shadow-sm">
                        {col.title}
                      </h3>
                    </div>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                    <p className="font-sans text-xs text-charcoal-600 leading-relaxed font-light">
                      {col.description}
                    </p>

                    <div className="flex items-center justify-between pt-2 border-t border-tulip-100">
                      <button
                        onClick={() => handleCollectionSelect(col.slug)}
                        className="text-xs font-sans text-rose-600 font-medium hover:underline flex items-center gap-1"
                      >
                        <span>View Matching Dresses ({col.itemCount})</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>

                      <a
                        href={`https://wa.me/919214517402?text=Hello%20Ramya%20Designs%20Studio!%20I%20love%20the%20${encodeURIComponent(col.title)}%20lookbook%20and%20would%20love%20to%20discuss%20a%20dress.`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-sans text-charcoal-600 hover:text-rose-600 flex items-center gap-1"
                      >
                        <MessageCircle className="w-3.5 h-3.5 text-rose-500" />
                        <span>Inquire Look</span>
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* VIEW 3: PAST DESIGN GALLERY (Merged Portfolio) */}
        {activeTab === "gallery" && (
          <div className="space-y-10">
            <div className="text-center max-w-xl mx-auto mb-8">
              <span className="text-[11px] font-sans uppercase tracking-widest text-rose-500 font-semibold block mb-1">
                Custom Creations & Archives
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl text-charcoal-900">
                Loved & Stitched for Clients
              </h2>
              <p className="font-sans text-xs text-charcoal-600 mt-1">
                Explore one-of-a-kind dresses handcrafted for past weddings and celebrations. Loved something here? Tap any piece to order a custom dress like it.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
              {filteredGallery.map((item) => (
                <div
                  key={item.id}
                  onClick={() => setSelectedGalleryItem(item)}
                  className="group relative rounded-2xl overflow-hidden bg-white border border-tulip-200/80 shadow-soft cursor-pointer hover:shadow-elevated transition-all flex flex-col"
                >
                  <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#FFF8F8]">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 768px) 50vw, 300px"
                    />
                    <div className="absolute inset-0 bg-charcoal-900/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="px-3 py-1.5 rounded-full bg-white text-rose-600 font-sans text-xs font-medium shadow-sm flex items-center gap-1">
                        <Maximize2 className="w-3.5 h-3.5" /> Inspect
                      </span>
                    </div>
                  </div>
                  <div className="p-3.5 text-left">
                    <span className="text-[10px] font-sans text-rose-600 font-semibold uppercase tracking-wider block">
                      {item.category}
                    </span>
                    <h3 className="font-serif text-sm text-charcoal-900 font-medium truncate mt-0.5">
                      {item.title}
                    </h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 4.5. SHOP & BESPOKE FAQ */}
        <ShopBespokeFaq
          title="Shopping & Custom Orders FAQ"
          subtitle="Quick answers about shipping times, made-to-order alterations, sizing assistance, and payment options."
        />
      </section>

      {/* 5. FILTER DRAWER */}
      <Drawer
        isOpen={isFilterDrawerOpen}
        onClose={() => setIsFilterDrawerOpen(false)}
        title="Refine Dresses"
      >
        <div className="space-y-6 text-xs font-sans">
          {/* Collection Filter */}
          <div>
            <label className="block text-[11px] uppercase tracking-wider text-charcoal-500 font-semibold mb-2">
              Collection
            </label>
            <div className="flex flex-col gap-1.5">
              <button
                onClick={() => handleCollectionSelect("All")}
                className={`py-2 px-3 rounded-xl border text-left flex items-center justify-between transition-all ${
                  selectedCollection === "All"
                    ? "bg-rose-500 border-rose-500 text-white font-semibold shadow-xs"
                    : "bg-white border-tulip-200 text-charcoal-700 hover:bg-tulip-50"
                }`}
              >
                <span>All Collections</span>
                <span className="text-[11px] opacity-80">{ALL_PRODUCTS.length} designs</span>
              </button>
              {ALL_COLLECTIONS.map((c) => {
                const isSelected = selectedCollection === c.slug || selectedCollection === c.id;
                return (
                  <button
                    key={c.id}
                    onClick={() => handleCollectionSelect(c.slug)}
                    className={`py-2 px-3 rounded-xl border text-left flex items-center justify-between transition-all ${
                      isSelected
                        ? "bg-rose-500 border-rose-500 text-white font-semibold shadow-xs"
                        : "bg-white border-tulip-200 text-charcoal-700 hover:bg-tulip-50"
                    }`}
                  >
                    <span>{c.title}</span>
                    <span className="text-[11px] opacity-80">
                      {c.itemCount} {c.itemCount === 1 ? "design" : "designs"}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Size Filter */}
          <div>
            <label className="block text-[11px] uppercase tracking-wider text-charcoal-500 font-semibold mb-2">
              Size
            </label>
            <div className="grid grid-cols-4 gap-2">
              {SIZES.map((sz) => (
                <button
                  key={sz}
                  onClick={() => setSelectedSize(sz)}
                  className={`py-2 px-3 rounded-xl border text-center transition-all ${
                    selectedSize === sz
                      ? "bg-rose-500 border-rose-500 text-white font-semibold shadow-xs"
                      : "bg-white border-tulip-200 text-charcoal-700 hover:bg-tulip-50"
                  }`}
                >
                  {sz}
                </button>
              ))}
            </div>
          </div>

          {/* Fabric Filter */}
          <div>
            <label className="block text-[11px] uppercase tracking-wider text-charcoal-500 font-semibold mb-2">
              Fabric
            </label>
            <div className="flex flex-wrap gap-2">
              {FABRICS.map((fb) => (
                <button
                  key={fb}
                  onClick={() => setSelectedFabric(fb)}
                  className={`py-1.5 px-3 rounded-full border text-xs transition-all ${
                    selectedFabric === fb
                      ? "bg-rose-500 border-rose-500 text-white font-semibold shadow-xs"
                      : "bg-white border-tulip-200 text-charcoal-700 hover:bg-tulip-50"
                  }`}
                >
                  {fb}
                </button>
              ))}
            </div>
          </div>

          {/* Price Range */}
          {!isComingSoon && (
            <div>
              <label className="block text-[11px] uppercase tracking-wider text-charcoal-500 font-semibold mb-2">
                Price Range
              </label>
              <div className="flex flex-col gap-2">
                {[
                  { id: "All", label: "All Prices" },
                  { id: "under-30k", label: "Under ₹30,000" },
                  { id: "30k-40k", label: "₹30,000 - ₹40,000" },
                  { id: "above-40k", label: "Above ₹40,000" },
                ].map((opt) => (
                  <label
                    key={opt.id}
                    className="flex items-center gap-2.5 p-2 rounded-xl hover:bg-blush-50 cursor-pointer text-charcoal-700"
                  >
                    <input
                      type="radio"
                      name="priceRange"
                      checked={priceRange === opt.id}
                      onChange={() => setPriceRange(opt.id)}
                      className="accent-rose-500"
                    />
                    <span>{opt.label}</span>
                  </label>
                ))}
              </div>
            </div>
          )}

          <div className="pt-4 border-t border-tulip-100 flex items-center gap-3">
            <Button
              variant="secondary"
              size="sm"
              onClick={handleResetFilters}
              className="flex-1 justify-center"
            >
              Reset
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={() => setIsFilterDrawerOpen(false)}
              className="flex-1 justify-center"
            >
              Apply ({filteredProducts.length})
            </Button>
          </div>
        </div>
      </Drawer>

      {/* 6. QUICK VIEW MODAL */}
      <QuickViewModal
        product={quickViewProduct}
        isOpen={Boolean(quickViewProduct)}
        onClose={() => setQuickViewProduct(null)}
      />

      {/* 7. GALLERY ITEM DETAIL MODAL */}
      <Modal
        isOpen={Boolean(selectedGalleryItem)}
        onClose={() => setSelectedGalleryItem(null)}
        title={selectedGalleryItem?.title || "Design Showcase"}
        maxWidth="lg"
      >
        {selectedGalleryItem && (
          <div className="space-y-4 font-sans text-xs">
            <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden border border-tulip-200">
              <Image
                src={selectedGalleryItem.image}
                alt={selectedGalleryItem.title}
                fill
                className="object-cover"
              />
            </div>

            <div>
              <span className="text-[10px] uppercase tracking-wider text-rose-600 font-semibold block">
                {selectedGalleryItem.category} • Year {selectedGalleryItem.year}
              </span>
              <p className="text-xs text-charcoal-600 leading-relaxed mt-2 font-light">
                {selectedGalleryItem.description}
              </p>
            </div>

            <div className="p-3.5 rounded-2xl bg-blush-50 border border-tulip-200 flex items-center justify-between">
              <div>
                <span className="font-semibold text-charcoal-900 block text-xs">Love this design?</span>
                <span className="text-[11px] text-charcoal-500">Ramya can tailor a similar outfit in your size & color preference.</span>
              </div>
              <a
                href={`https://wa.me/919214517402?text=Hello%20Ramya%20Designs%20Studio!%20I%20saw%20the%20${encodeURIComponent(selectedGalleryItem.title)}%20in%20your%20design%20gallery%20and%20would%20love%20to%20order%20a%20dress%20like%20this.`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="primary" size="sm" leftIcon={<MessageCircle className="w-3.5 h-3.5" />}>
                  Chat on WhatsApp
                </Button>
              </a>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
