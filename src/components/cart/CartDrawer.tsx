"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Drawer } from "@/components/ui/Drawer";
import { Button } from "@/components/ui/Button";
import { EmptyBagIllustration } from "@/components/ui/AtelierIllustrations";
import { useCart } from "@/context/CartContext";
import { formatINR } from "@/lib/utils";
import { DressSize } from "@/types";
import {
  Trash2,
  Plus,
  Minus,
  ShoppingBag,
  ArrowRight,
  Tag,
  AlertTriangle,
  X,
  Check,
} from "lucide-react";

export const CartDrawer: React.FC = () => {
  const {
    isCartOpen,
    closeCart,
    items,
    itemCount,
    subtotalInr,
    shippingFeeInr,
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

  const FREE_SHIPPING_THRESHOLD = 15000;
  const progressToFreeShipping = Math.min(
    100,
    (subtotalInr / FREE_SHIPPING_THRESHOLD) * 100
  );
  const remainingForFreeShipping = FREE_SHIPPING_THRESHOLD - subtotalInr;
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
          ? `${itemCount} handcrafted dress${itemCount > 1 ? "es" : ""}`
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

            {/* Price Calculations */}
            <div className="flex flex-col gap-1.5 text-xs font-sans text-charcoal-700">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-medium text-charcoal-900">
                  {formatINR(subtotalInr)}
                </span>
              </div>

              {discountInr > 0 && (
                <div className="flex justify-between text-rose-600 font-medium">
                  <span>Discount ({appliedCoupon?.code})</span>
                  <span>-{formatINR(discountInr)}</span>
                </div>
              )}

              <div className="flex justify-between">
                <span>Shipping</span>
                <span className="font-medium text-charcoal-900">
                  {shippingFeeInr === 0 ? (
                    <span className="text-emerald-700 font-semibold">
                      Free Delivery
                    </span>
                  ) : (
                    formatINR(shippingFeeInr)
                  )}
                </span>
              </div>

              <div className="flex justify-between pt-2 border-t border-tulip-200/80 text-sm">
                <span className="font-semibold text-charcoal-900">Estimated Total</span>
                <span className="font-serif text-xl font-bold text-charcoal-900">
                  {formatINR(finalTotalInr)}
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2.5 mt-1">
              <Link href="/cart" onClick={closeCart} className="flex-1">
                <Button variant="secondary" className="w-full">
                  View Full Bag
                </Button>
              </Link>
              <Link
                href="/checkout"
                onClick={handleCheckoutClick}
                className="flex-1"
              >
                <Button
                  variant="primary"
                  className="w-full"
                  rightIcon={<ArrowRight className="w-4 h-4" />}
                >
                  Checkout
                </Button>
              </Link>
            </div>

            {/* WhatsApp Assistance */}
            <div className="text-center pt-1">
              <a
                href="https://wa.me/919214517402?text=Hello%20Ramya%20Designs%20Studio!%20I'm%20reviewing%20my%20bag%20and%20had%20a%20question%20before%20placing%20my%20order."
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-rose-600 hover:text-rose-700 font-sans inline-flex items-center gap-1.5"
              >
                <span>Need help with your order? Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        ) : null
      }
    >
      {/* Free Shipping Progress Indicator */}
      {items.length > 0 && (
        <div className="mb-6 p-3.5 bg-tulip-100/60 rounded-xl border border-tulip-200/80">
          <div className="flex items-center justify-between text-xs font-sans text-charcoal-800 mb-1.5 font-medium">
            <span>
              {remainingForFreeShipping <= 0
                ? "✨ Free Express Delivery Unlocked!"
                : `Add ${formatINR(remainingForFreeShipping)} more for Free Shipping`}
            </span>
          </div>
          <div className="w-full h-1.5 bg-rose-200/50 rounded-full overflow-hidden">
            <div
              className="h-full bg-rose-500 rounded-full transition-all duration-500"
              style={{ width: `${progressToFreeShipping}%` }}
            />
          </div>
        </div>
      )}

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
          <div className="flex flex-col gap-2 w-full max-w-xs">
            <Link href="/shop" onClick={closeCart} className="w-full">
              <Button variant="primary" size="sm" className="w-full">
                Explore Boutique Shop
              </Button>
            </Link>
            <Link href="/shop?category=Bridal" onClick={closeCart} className="w-full">
              <Button variant="secondary" size="sm" className="w-full">
                View Bridal & Festive
              </Button>
            </Link>
          </div>
        </div>
      ) : (
        <div className="flex flex-col divide-y divide-tulip-100/80">
          {items.map((item) => (
            <div key={item.id} className="py-4 first:pt-0 last:pb-0 flex gap-4">
              {/* Product Thumbnail */}
              <div className="relative w-20 h-28 rounded-xl overflow-hidden bg-tulip-100/50 shrink-0 border border-tulip-200/50">
                <Image
                  src={item.image}
                  alt={item.productName}
                  fill
                  className="object-cover object-top"
                  sizes="80px"
                />
              </div>

              {/* Product Info */}
              <div className="flex-1 flex flex-col justify-between">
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
                      onClick={() => removeItem(item.id)}
                      className="text-charcoal-400 hover:text-red-500 transition-colors p-0.5"
                      aria-label="Remove item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Size Selector in Drawer */}
                  <div className="flex items-center gap-2 mt-1.5">
                    <span className="text-xs font-sans text-charcoal-500">
                      Size:
                    </span>
                    <select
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
                </div>

                {/* Price & Quantity Controls */}
                <div className="flex items-center justify-between mt-3">
                  <div className="flex items-center border border-rose-200/90 rounded-md bg-white">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="p-1.5 text-charcoal-600 hover:text-rose-600 hover:bg-tulip-50 transition-colors"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="px-3 text-xs font-sans font-medium text-charcoal-900">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="p-1.5 text-charcoal-600 hover:text-rose-600 hover:bg-tulip-50 transition-colors"
                      aria-label="Increase quantity"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <span className="font-serif text-base font-normal text-charcoal-900">
                    {formatINR(item.priceInr * item.quantity)}
                  </span>
                </div>
              </div>
            </div>
          ))}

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
