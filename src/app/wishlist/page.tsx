"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useWishlist } from "@/context/WishlistContext";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/components/ui/Toast";
import { getDiscountPercentage } from "@/lib/utils";
import { isComingSoon } from "@/lib/site-mode";
import { Price } from "@/components/price";
import { DressSize, WishlistItem } from "@/types";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EmptyWishlistIllustration } from "@/components/ui/AtelierIllustrations";
import { SaleBadge } from "@/components/products/SaleBadge";
import {
  ShoppingBag,
  Trash2,
  ArrowRight,
  Sparkles,
  AlertCircle,
  LogIn,
  Tag,
  CheckCircle2,
} from "lucide-react";

export default function WishlistPage() {
  const { items, removeFromWishlist, moveToCart } = useWishlist();
  const { openCart } = useCart();
  const { user, isLoading: authLoading, openAuthModal } = useAuth();
  const { toast } = useToast();

  const [selectedSizes, setSelectedSizes] = useState<Record<string, DressSize>>({});

  const SIZES: DressSize[] = ["XS", "S", "M", "L", "XL", "Custom"];

  const handleSizeChange = (productId: string, size: DressSize) => {
    setSelectedSizes((prev) => ({ ...prev, [productId]: size }));
  };

  const handleMoveToBag = (item: WishlistItem) => {
    const chosenSize = selectedSizes[item.productId] || "M";
    moveToCart(item, chosenSize);
    toast({
      title: "Moved to Bag",
      message: `${item.name} (Size ${chosenSize}) is now in your bag.`,
      type: "success",
    });
    openCart();
  };

  const handleRemove = (productId: string, name: string) => {
    removeFromWishlist(productId);
    toast({
      title: "Removed from Wishlist",
      message: `${name} has been removed.`,
      type: "info",
    });
  };

  return (
    <div className="min-h-screen bg-blush-50 pb-28 pt-24 sm:pt-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Curated Pieces"
          title="Your Private Wishlist"
          subtitle="Your personal lookbook of bespoke dresses and gowns. Keep track of limited releases and pieces you adore."
          flourishVariant="diamond"
        />

        {/* Guest Prompt or Account Sync Status Banner */}
        {items.length > 0 && !authLoading && (
          user ? (
            <div className="max-w-4xl mx-auto mb-10 p-5 rounded-2xl bg-gradient-to-r from-emerald-50/90 via-white to-tulip-50/70 border border-emerald-200/80 shadow-soft flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <span className="font-serif text-base sm:text-lg text-charcoal-900 block font-normal">
                    Wishlist synced to your account
                  </span>
                  <p className="font-sans text-xs text-charcoal-600 font-light">
                    Saved for {user.fullName || user.email || user.phone}. Your curated dresses stay linked to your account across visits.
                  </p>
                </div>
              </div>

              <Link href="/account" className="shrink-0 self-end sm:self-center">
                <Button variant="secondary" size="sm">
                  View Account
                </Button>
              </Link>
            </div>
          ) : (
            <div className="max-w-4xl mx-auto mb-10 p-5 rounded-2xl bg-gradient-to-r from-tulip-100/90 via-blush-100 to-rose-100/70 border border-tulip-200/90 shadow-soft flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/80 text-rose-600 flex items-center justify-center shrink-0 shadow-xs">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <span className="font-serif text-base sm:text-lg text-charcoal-900 block font-normal">
                    You are viewing your guest wishlist
                  </span>
                  <p className="font-sans text-xs text-charcoal-600 font-light">
                    Saved locally in your browser. Log in to sync your wishlist to your account.
                  </p>
                </div>
              </div>

              <Button
                variant="secondary"
                size="sm"
                onClick={() => openAuthModal("/wishlist")}
                leftIcon={<LogIn className="w-3.5 h-3.5" />}
                className="shrink-0 self-end sm:self-center whitespace-nowrap"
              >
                Log In to Save
              </Button>
            </div>
          )
        )}

        {/* Empty State */}
        {items.length === 0 ? (
          <div className="max-w-xl mx-auto py-16 sm:py-20 text-center flex flex-col items-center">
            <div className="mb-6">
              <EmptyWishlistIllustration className="w-48 h-48 sm:w-56 sm:h-56" />
            </div>
            <h3 className="font-serif text-3xl sm:text-4xl text-charcoal-900 mb-3 font-normal">
              Your Wishlist is Empty
            </h3>
            <p className="font-sans text-sm text-charcoal-500 mb-8 leading-relaxed font-light max-w-sm">
              Explore our dresses and click the heart icon on any design to save it to your wishlist.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full sm:w-auto">
              <Link href="/shop" className="w-full sm:w-auto">
                <Button
                  variant="primary"
                  size="lg"
                  rightIcon={<ArrowRight className="w-4 h-4" />}
                  className="w-full sm:w-auto sm:min-w-[220px] whitespace-nowrap shadow-elevated"
                >
                  Explore Shop
                </Button>
              </Link>
              <Link href="/shop?category=bridal-festive" className="w-full sm:w-auto">
                <Button
                  variant="secondary"
                  size="lg"
                  className="w-full sm:w-auto sm:min-w-[220px] whitespace-nowrap"
                >
                  Browse Bridal &amp; Festive
                </Button>
              </Link>
            </div>
          </div>
        ) : (
          /* Wishlist Grid */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
            {items.map((item) => {
              const currentSize = selectedSizes[item.productId] || "M";
              const isLowStock = (item.stockCount ?? 4) <= 2;
              const hasPriceDrop =
                item.discountedPriceInr &&
                item.discountedPriceInr < item.priceInr;
              const priceDropAmount = hasPriceDrop
                ? item.priceInr - (item.discountedPriceInr || 0)
                : 0;

              return (
                <div
                  key={item.productId}
                  className="group relative flex flex-col justify-between bg-white rounded-3xl overflow-hidden border border-tulip-200/90 shadow-soft hover:shadow-card transition-all duration-500"
                >
                  <div>
                    {/* Portrait Image Container */}
                    <Link
                      href={`/product/${item.slug}`}
                      className="relative aspect-[4/5] w-full block overflow-hidden bg-[#FFF8F8]"
                    >
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-106"
                      />

                      {/* Remove Button on Top Right */}
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          handleRemove(item.productId, item.name);
                        }}
                        className="absolute top-3.5 right-3.5 z-10 w-8 h-8 rounded-full bg-white/90 backdrop-blur-md text-charcoal-500 hover:text-red-500 hover:bg-white flex items-center justify-center transition-colors shadow-xs"
                        aria-label="Remove from wishlist"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>

                      {/* Low Stock or Price Drop Badges */}
                      <div className="absolute top-3.5 left-3.5 z-10 flex flex-col gap-1.5 items-start">
                        {isLowStock && (
                          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/90 backdrop-blur-md text-white text-[10px] font-sans font-semibold uppercase tracking-wider shadow-sm">
                            <AlertCircle className="w-3 h-3" />
                            <span>Only {item.stockCount} Left</span>
                          </div>
                        )}

                        {!isComingSoon && hasPriceDrop && (
                          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-600/90 backdrop-blur-md text-white text-[10px] font-sans font-semibold uppercase tracking-wider shadow-sm">
                            <Tag className="w-3 h-3" />
                            <span>
                              Save <Price amount={priceDropAmount} />
                            </span>
                          </div>
                        )}
                      </div>
                    </Link>

                    {/* Product Details */}
                    <div className="p-5 text-left">
                      <Link
                        href={`/product/${item.slug}`}
                        className="font-serif text-xl text-charcoal-900 group-hover:text-rose-600 transition-colors line-clamp-1"
                      >
                        {item.name}
                      </Link>

                      {item.tagline && (
                        <p className="font-sans text-xs text-charcoal-500 font-light mt-0.5 line-clamp-1">
                          {item.tagline}
                        </p>
                      )}

                      {/* Pricing */}
                      <div className="flex flex-wrap items-center gap-2 my-2.5">
                        <Price
                          amount={
                            !isComingSoon &&
                            getDiscountPercentage(item.priceInr, item.discountedPriceInr) !== null
                              ? item.discountedPriceInr!
                              : item.priceInr
                          }
                          size="md"
                          className={!isComingSoon ? "font-serif text-xl font-medium text-charcoal-900" : undefined}
                        />
                        {!isComingSoon &&
                          getDiscountPercentage(item.priceInr, item.discountedPriceInr) !== null && (
                            <>
                              <span className="font-sans text-xs text-charcoal-400 line-through">
                                <Price amount={item.priceInr} />
                              </span>
                              <SaleBadge
                                basePriceInr={item.priceInr}
                                discountedPriceInr={item.discountedPriceInr}
                              />
                            </>
                          )}
                      </div>

                      {/* Size Picker for Move to Cart */}
                      <div className="mt-3 pt-3 border-t border-tulip-100">
                        <span className="text-[11px] font-sans text-charcoal-500 uppercase tracking-wider block mb-1.5">
                          Choose Size:
                        </span>
                        <div className="grid grid-cols-6 gap-1">
                          {SIZES.map((sz) => (
                            <button
                              key={sz}
                              onClick={() => handleSizeChange(item.productId, sz)}
                              className={`py-1 text-[11px] font-sans font-medium rounded-md border transition-all ${
                                currentSize === sz
                                  ? "bg-rose-500 text-white border-rose-500 shadow-xs"
                                  : "bg-white text-charcoal-700 border-tulip-200 hover:border-rose-300"
                              }`}
                            >
                              {sz}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="p-5 pt-0">
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => handleMoveToBag(item)}
                      leftIcon={<ShoppingBag className="w-4 h-4" />}
                      className="w-full justify-center shadow-soft"
                    >
                      Move to Bag
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
