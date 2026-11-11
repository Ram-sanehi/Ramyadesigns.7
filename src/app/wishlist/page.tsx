"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useWishlist } from "@/context/WishlistContext";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/components/ui/Toast";
import { formatINR } from "@/lib/utils";
import { DressSize, WishlistItem } from "@/types";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Modal } from "@/components/ui/Modal";
import { EmptyWishlistIllustration } from "@/components/ui/AtelierIllustrations";
import {
  Heart,
  ShoppingBag,
  Trash2,
  ArrowRight,
  Sparkles,
  AlertCircle,
  LogIn,
  Tag,
  Check,
} from "lucide-react";

export default function WishlistPage() {
  const { items, itemCount, removeFromWishlist, moveToCart } = useWishlist();
  const { openCart } = useCart();
  const { toast } = useToast();

  const [selectedSizes, setSelectedSizes] = useState<Record<string, DressSize>>({});
  const [isAuthPromptOpen, setIsAuthPromptOpen] = useState(false);
  const [guestEmail, setGuestEmail] = useState("");
  const [isSyncing, setIsSyncing] = useState(false);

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

  const handleSimulateLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestEmail || !guestEmail.includes("@")) {
      toast({ title: "Please enter a valid email", type: "error" });
      return;
    }
    setIsSyncing(true);
    setTimeout(() => {
      setIsSyncing(false);
      setIsAuthPromptOpen(false);
      toast({
        title: "Wishlist Saved to Account",
        message: `Your selections are now safely synced to ${guestEmail}.`,
        type: "success",
      });
    }, 700);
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

        {/* Soft Guest Prompt Banner */}
        {items.length > 0 && (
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
                  Log in to save your wishlist permanently across devices and receive private price drop alerts.
                </p>
              </div>
            </div>

            <Button
              variant="secondary"
              size="sm"
              onClick={() => setIsAuthPromptOpen(true)}
              leftIcon={<LogIn className="w-3.5 h-3.5" />}
              className="shrink-0 self-end sm:self-center"
            >
              Log in to Save
            </Button>
          </div>
        )}

        {/* Empty State */}
        {items.length === 0 ? (
          <div className="max-w-md mx-auto py-16 sm:py-20 text-center flex flex-col items-center">
            <div className="mb-6">
              <EmptyWishlistIllustration className="w-48 h-48 sm:w-56 sm:h-56" />
            </div>
            <h3 className="font-serif text-3xl sm:text-4xl text-charcoal-900 mb-3 font-normal">
              Your Wishlist is Empty
            </h3>
            <p className="font-sans text-sm text-charcoal-500 mb-8 leading-relaxed font-light max-w-sm">
              Explore our dresses and click the heart icon on any design to save it to your wishlist.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto justify-center">
              <Link href="/shop">
                <Button
                  variant="primary"
                  size="lg"
                  rightIcon={<ArrowRight className="w-4 h-4" />}
                  className="w-full sm:w-auto shadow-elevated"
                >
                  Explore Studio Shop
                </Button>
              </Link>
              <Link href="/shop?category=Bridal">
                <Button variant="secondary" size="lg" className="w-full sm:w-auto">
                  Browse Bridal & Festive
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
                      className="relative aspect-[3/4] w-full block overflow-hidden bg-tulip-100/50"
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

                        {hasPriceDrop && (
                          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-600/90 backdrop-blur-md text-white text-[10px] font-sans font-semibold uppercase tracking-wider shadow-sm">
                            <Tag className="w-3 h-3" />
                            <span>Save {formatINR(priceDropAmount)}</span>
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
                      <div className="flex items-baseline gap-2 my-2.5">
                        <span className="font-serif text-xl font-medium text-charcoal-900">
                          {formatINR(item.discountedPriceInr || item.priceInr)}
                        </span>
                        {item.discountedPriceInr && (
                          <span className="font-sans text-xs text-charcoal-400 line-through">
                            {formatINR(item.priceInr)}
                          </span>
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

      {/* Guest Auth Modal for permanent saving */}
      <Modal
        isOpen={isAuthPromptOpen}
        onClose={() => setIsAuthPromptOpen(false)}
        title="Save Your Wishlist"
        subtitle="Create an account or enter your email to access your saved dresses on any phone, tablet, or desktop."
        maxWidth="md"
      >
        <form onSubmit={handleSimulateLogin} className="flex flex-col gap-4 mt-2">
          <div>
            <label className="text-xs font-sans uppercase tracking-wider font-semibold text-charcoal-700 block mb-1.5">
              Your Email Address
            </label>
            <input
              type="email"
              value={guestEmail}
              onChange={(e) => setGuestEmail(e.target.value)}
              placeholder="e.g. priya@example.com"
              className="w-full px-4 py-3 rounded-xl border border-rose-200 text-sm font-sans text-charcoal-900 focus:outline-none focus:border-rose-500"
              autoFocus
            />
          </div>

          <p className="text-xs font-sans text-charcoal-500 font-light">
            We will preserve all your saved dresses and alert you if items run low on stock.
          </p>

          <div className="flex justify-end gap-2.5 mt-2">
            <Button
              type="button"
              variant="secondary"
              onClick={() => setIsAuthPromptOpen(false)}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="primary"
              isLoading={isSyncing}
              rightIcon={<Check className="w-4 h-4" />}
            >
              Save Wishlist
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
