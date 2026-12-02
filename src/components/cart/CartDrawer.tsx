"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Drawer } from "@/components/ui/Drawer";
import { Button } from "@/components/ui/Button";
import { EmptyBagIllustration } from "@/components/ui/AtelierIllustrations";
import { useCart } from "@/context/CartContext";
import { ALL_PRODUCTS, PAIRS_WELL_WITH_ACCESSORIES } from "@/lib/data";
import { isComingSoon } from "@/lib/site-mode";
import { Price } from "@/components/price";
import { CartItem, DressSize } from "@/types";
import {
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  Tag,
  AlertTriangle,
  Truck,
  X,
} from "lucide-react";

function resolveItemColor(item: CartItem): { name: string; hex?: string } | null {
  const matchedProduct = ALL_PRODUCTS.find(
    (p) => p.id === item.productId || p.slug === item.slug
  );

  if (item.color) {
    const matchedSwatch = matchedProduct?.colors?.find(
      (c) => c.name.toLowerCase() === item.color?.toLowerCase()
    );
    return { name: item.color, hex: matchedSwatch?.hex };
  }

  if (matchedProduct?.colors?.[0]) {
    return {
      name: matchedProduct.colors[0].name,
      hex: matchedProduct.colors[0].hex,
    };
  }

  const matchedAccessory = PAIRS_WELL_WITH_ACCESSORIES.find(
    (a) => a.id === item.productId
  );
  if (matchedAccessory?.colorFamilies?.[0]) {
    const formatted = matchedAccessory.colorFamilies[0].replace(/\b\w/g, (c) =>
      c.toUpperCase()
    );
    return { name: formatted };
  }

  return null;
}

export const CartDrawer: React.FC = () => {
  const {
    isCartOpen,
    closeCart,
    items,
    itemCount,
    subtotalInr,
    discountInr,
    finalTotalInr,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
    updateQuantity,
    updateItemSize,
    removeItem,
    checkStock,
  } = useCart();

  const [couponInput, setCouponInput] = useState("");
  const [couponFeedback, setCouponFeedback] = useState<{
    success: boolean;
    message: string;
  } | null>(null);
  const [stockIssues, setStockIssues] = useState<
    { productName: string; size: string; requested: number; available: number }[]
  >([]);

  const SIZES: DressSize[] = ["XS", "S", "M", "L", "XL", "Custom"];

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput) return;
    const res = applyCoupon(couponInput);
    setCouponFeedback(res);
    if (res.success) setCouponInput("");
  };

  const handleCheckoutClick = (e: React.MouseEvent) => {
    const stockResult = checkStock();
    if (!stockResult.ok) {
      e.preventDefault();
      setStockIssues(stockResult.issues);
      return;
    }
    setStockIssues([]);
    closeCart();
  };

  return (
    <Drawer
      isOpen={isCartOpen}
      onClose={closeCart}
      title="Your Shopping Bag"
      subtitle={
        itemCount > 0
          ? `${itemCount} handcrafted item${itemCount > 1 ? "s" : ""}`
          : "Your bag is currently empty"
      }
      footer={
        items.length > 0 ? (
          <div className="flex flex-col gap-3">
            {/* Stock Notice if any */}
            {stockIssues.length > 0 && (
              <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-900 flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold">Stock Notice:</p>
                  {stockIssues.map((issue, idx) => (
                    <p key={idx} className="mt-0.5">
                      {issue.productName} ({issue.size}): only {issue.available} available.
                    </p>
                  ))}
                </div>
              </div>
            )}

            {/* Price Calculations & Delivery Line */}
            <div className="flex flex-col gap-1.5 text-xs font-sans text-charcoal-700">
              <div className="flex items-baseline justify-between">
                <span className="text-sm font-semibold text-charcoal-900">Subtotal</span>
                <Price
                  amount={subtotalInr}
                  size="md"
                  className={!isComingSoon ? "font-serif text-xl font-bold text-charcoal-900" : undefined}
                />
              </div>

              {!isComingSoon && discountInr > 0 && (
                <div className="flex justify-between text-rose-600 font-medium">
                  <span>Discount ({appliedCoupon?.code})</span>
                  <span>
                    -<Price amount={discountInr} />
                  </span>
                </div>
              )}

              {!isComingSoon && discountInr > 0 && (
                <div className="flex items-baseline justify-between pt-1 border-t border-tulip-200/70">
                  <span className="font-semibold text-charcoal-900">Estimated Total</span>
                  <Price
                    amount={finalTotalInr}
                    size="md"
                    className="font-serif text-lg font-bold text-charcoal-900"
                  />
                </div>
              )}

              <div className="flex items-center gap-1.5 text-emerald-700 font-medium pt-0.5">
                <Truck className="w-3.5 h-3.5 shrink-0" />
                <span>Free delivery across India</span>
              </div>
            </div>

            {/* Full-Width Primary Checkout Button */}
            {isComingSoon ? (
              <Button
                variant="primary"
                size="lg"
                disabled
                className="w-full justify-center opacity-60 cursor-not-allowed"
              >
                Checkout Coming Soon
              </Button>
            ) : (
              <Link
                href="/checkout"
                onClick={handleCheckoutClick}
                className="block w-full"
              >
                <Button
                  variant="primary"
                  size="lg"
                  className="w-full justify-center shadow-elevated"
                  rightIcon={<ArrowRight className="w-4 h-4" />}
                >
                  Checkout
                </Button>
              </Link>
            )}

            {/* Secondary Bag & Assistance Links */}
            <div className="flex items-center justify-between gap-3 pt-0.5">
              <Link
                href="/cart"
                onClick={closeCart}
                className="text-xs font-sans font-medium text-charcoal-700 hover:text-rose-600 underline underline-offset-4 transition-colors"
              >
                View Full Bag
              </Link>
              <a
                href="https://wa.me/919214517402?text=Hello%20Ramya%20Designs%20Studio!%20I'm%20reviewing%20my%20bag%20and%20had%20a%20question%20before%20placing%20my%20order."
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-rose-600 hover:text-rose-700 font-sans inline-flex items-center gap-1"
              >
                <span>Need help? Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        ) : null
      }
    >
      {/* Cart Items List */}
      {items.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <div className="mb-4">
            <EmptyBagIllustration className="w-36 h-36" />
          </div>
          <h4 className="font-serif text-2xl text-charcoal-900 mb-2 font-normal">
            Your Bag is Empty
          </h4>
          <p className="font-sans text-xs text-charcoal-500 max-w-xs mb-6 font-light leading-relaxed">
            Find your favorite handcrafted dress for your next wedding, festival, or celebration.
          </p>
          <div className="flex flex-col items-center gap-2.5 w-full sm:w-auto">
            <Link href="/shop" onClick={closeCart} className="w-full sm:w-auto">
              <Button
                variant="primary"
                size="sm"
                className="w-full sm:w-auto sm:min-w-[220px] whitespace-nowrap"
              >
                Explore Shop
              </Button>
            </Link>
            <Link
              href="/shop?category=bridal-festive"
              onClick={closeCart}
              className="w-full sm:w-auto"
            >
              <Button
                variant="secondary"
                size="sm"
                className="w-full sm:w-auto sm:min-w-[220px] whitespace-nowrap"
              >
                Browse Bridal &amp; Festive
              </Button>
            </Link>
          </div>
        </div>
      ) : (
        <div className="flex flex-col divide-y divide-tulip-100/80">
          {items.map((item) => {
            const resolvedColor = resolveItemColor(item);
            return (
              <div key={item.id} className="py-4 first:pt-0 last:pb-0 flex gap-4">
                {/* Product Thumbnail */}
                <Link
                  href={`/product/${item.slug}`}
                  onClick={closeCart}
                  className="relative aspect-[4/5] w-20 rounded-xl overflow-hidden bg-[#FFF8F8] shrink-0 border border-tulip-200/50"
                >
                  <Image
                    src={item.image}
                    alt={item.productName}
                    fill
                    className="object-cover object-top"
                    sizes="80px"
                  />
                </Link>

                {/* Product Info */}
                <div className="flex-1 flex flex-col justify-between min-w-0">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        href={`/product/${item.slug}`}
                        onClick={closeCart}
                        className="font-serif text-base font-normal text-charcoal-900 hover:text-rose-600 transition-colors line-clamp-1"
                      >
                        {item.productName}
                      </Link>
                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        className="text-charcoal-400 hover:text-red-500 transition-colors p-0.5 shrink-0"
                        aria-label={`Remove ${item.productName}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Size & Color Metadata */}
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 mt-1.5">
                      <div className="flex items-center gap-1.5">
                        <label
                          htmlFor={`drawer-size-${item.id}`}
                          className="text-xs font-sans text-charcoal-500"
                        >
                          Size:
                        </label>
                        <select
                          id={`drawer-size-${item.id}`}
                          aria-label={`Size for ${item.productName}`}
                          value={item.size}
                          onChange={(e) =>
                            updateItemSize(item.id, e.target.value as DressSize)
                          }
                          className="text-xs font-sans font-medium text-charcoal-800 bg-white border border-rose-200 rounded-md px-2 py-0.5 focus:outline-none focus:border-rose-500"
                        >
                          {SIZES.map((sz) => (
                            <option key={sz} value={sz}>
                              {sz}
                            </option>
                          ))}
                        </select>

                        {item.size === "Custom" && (
                          <span className="text-[10px] font-sans text-rose-600 font-semibold uppercase tracking-wider">
                            Bespoke
                          </span>
                        )}
                      </div>

                      {resolvedColor && (
                        <div className="flex items-center gap-1.5 text-xs font-sans text-charcoal-500">
                          <span>Color:</span>
                          {resolvedColor.hex && (
                            <span
                              className="w-3 h-3 rounded-full border border-black/15 inline-block shrink-0"
                              style={{ backgroundColor: resolvedColor.hex }}
                              aria-hidden="true"
                            />
                          )}
                          <span className="font-medium text-charcoal-800">
                            {resolvedColor.name}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Quantity Controls & Price */}
                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center border border-rose-200/90 rounded-md bg-white">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="p-1.5 text-charcoal-600 hover:text-rose-600 hover:bg-tulip-50 transition-colors"
                        aria-label={`Decrease quantity of ${item.productName}`}
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span
                        aria-label="Quantity"
                        className="px-3 text-xs font-sans font-medium text-charcoal-900"
                      >
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-1.5 text-charcoal-600 hover:text-rose-600 hover:bg-tulip-50 transition-colors"
                        aria-label={`Increase quantity of ${item.productName}`}
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <Price
                      amount={item.priceInr * item.quantity}
                      size="sm"
                      className={!isComingSoon ? "font-serif text-base font-normal text-charcoal-900" : undefined}
                    />
                  </div>
                </div>
              </div>
            );
          })}

          {/* Coupon Code Strip */}
          <div className="pt-5 mt-4">
            {appliedCoupon ? (
              <div className="p-3 bg-tulip-100/70 rounded-xl border border-tulip-300 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Tag className="w-4 h-4 text-rose-600" />
                  <div>
                    <span className="text-xs font-sans font-semibold text-rose-800">
                      {appliedCoupon.code}
                    </span>
                    <p className="text-[11px] font-sans text-charcoal-600">
                      {appliedCoupon.description}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={removeCoupon}
                  className="p-1 text-charcoal-400 hover:text-charcoal-700"
                  aria-label="Remove coupon"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <form onSubmit={handleApplyCoupon} className="flex gap-2">
                <div className="relative flex-1">
                  <Tag className="w-3.5 h-3.5 absolute left-3 top-3 text-charcoal-400" />
                  <input
                    type="text"
                    aria-label="Coupon code"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder="Coupon code (e.g. RAMYA10)"
                    className="w-full pl-9 pr-3 py-2 text-xs font-sans bg-white rounded-xl border border-rose-200 text-charcoal-900 placeholder:text-charcoal-400 focus:outline-none focus:border-rose-500 uppercase"
                  />
                </div>
                <Button type="submit" variant="secondary" size="sm">
                  Apply
                </Button>
              </form>
            )}
            {couponFeedback && !appliedCoupon && (
              <p
                className={`text-[11px] font-sans mt-1.5 ${
                  couponFeedback.success ? "text-emerald-700" : "text-red-500"
                }`}
              >
                {couponFeedback.message}
              </p>
            )}
          </div>
        </div>
      )}
    </Drawer>
  );
};
