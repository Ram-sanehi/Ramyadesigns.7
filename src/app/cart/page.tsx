"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { isComingSoon } from "@/lib/site-mode";
import { Price } from "@/components/price";
import { DressSize } from "@/types";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EmptyBagIllustration } from "@/components/ui/AtelierIllustrations";
import { ALTERATIONS_COPY } from "@/config/content";
import {
  Trash2,
  Plus,
  Minus,
  ShoppingBag,
  ArrowRight,
  Tag,
  ShieldCheck,
  Truck,
  RotateCcw,
  Sparkles,
  AlertTriangle,
  X,
  Scissors,
} from "lucide-react";

export default function CartPage() {
  const {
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

  const handleProceedToCheckout = (e: React.MouseEvent) => {
    const stockResult = checkStock();
    if (!stockResult.ok) {
      e.preventDefault();
      setStockIssues(stockResult.issues);
      return;
    }
    setStockIssues([]);
  };

  return (
    <div className="min-h-screen bg-blush-50 pb-28 pt-24 sm:pt-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Shopping Bag"
          title="Your Shopping Bag"
          subtitle="Review your chosen dresses, confirm your size or measurements, and proceed to checkout."
          flourishVariant="rose"
        />

        {/* Free Shipping Progress Alert */}
        {!isComingSoon && items.length > 0 && (
          <div className="max-w-4xl mx-auto mb-10 p-4 bg-tulip-100/70 rounded-2xl border border-tulip-200">
            <div className="flex items-center justify-between text-xs sm:text-sm font-sans text-charcoal-800 mb-2 font-medium">
              <span>
                {remainingForFreeShipping <= 0
                  ? "✨ You've unlocked Free Express Delivery across India!"
                  : (
                    <>
                      Add <Price amount={remainingForFreeShipping} /> more to enjoy Free Delivery
                    </>
                  )}
              </span>
              <span className="font-serif text-sm">
                {Math.round(progressToFreeShipping)}%
              </span>
            </div>
            <div className="w-full h-2 bg-rose-200/60 rounded-full overflow-hidden">
              <div
                className="h-full bg-rose-500 rounded-full transition-all duration-700"
                style={{ width: `${progressToFreeShipping}%` }}
              />
            </div>
          </div>
        )}

        {items.length === 0 ? (
          /* Empty Bag State */
          <div className="max-w-xl mx-auto py-16 sm:py-20 text-center flex flex-col items-center">
            <div className="mb-6">
              <EmptyBagIllustration className="w-48 h-48 sm:w-56 sm:h-56" />
            </div>
            <h3 className="font-serif text-3xl sm:text-4xl text-charcoal-900 mb-3 font-normal">
              Your Bag is Empty
            </h3>
            <p className="font-sans text-sm text-charcoal-500 mb-8 leading-relaxed font-light max-w-sm">
              You haven't added any dresses to your bag yet. Discover our handmade collections and find your favorite outfit.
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
          /* Cart Grid */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* LEFT 8 COLS: ITEMS LIST */}
            <div className="lg:col-span-8 flex flex-col gap-6">
              {/* Stock Warning Notice */}
              {stockIssues.length > 0 && (
                <div className="p-4 bg-amber-50 border border-amber-200 rounded-2xl text-xs sm:text-sm text-amber-900 flex items-start gap-3 shadow-xs">
                  <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-sm">Stock Notice:</p>
                    {stockIssues.map((issue, idx) => (
                      <p key={idx} className="mt-1">
                        • {issue.productName} ({issue.size}): You requested {issue.requested}, but only {issue.available} are currently available. Please adjust your quantity.
                      </p>
                    ))}
                  </div>
                </div>
              )}

              {/* Items Card List */}
              <div className="bg-white rounded-3xl border border-tulip-200 shadow-soft divide-y divide-tulip-100 overflow-hidden">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="p-6 sm:p-8 flex flex-col sm:flex-row gap-6 items-start sm:items-center justify-between"
                  >
                    {/* Thumbnail & Title */}
                    <div className="flex gap-4 sm:gap-6 items-center flex-1">
                      <Link
                        href={`/product/${item.slug}`}
                        className="relative aspect-[4/5] w-24 sm:w-28 rounded-2xl overflow-hidden bg-[#FFF8F8] shrink-0 border border-tulip-200"
                      >
                        <Image
                          src={item.image}
                          alt={item.productName}
                          fill
                          className="object-cover object-top"
                        />
                      </Link>

                      <div className="flex flex-col gap-1.5">
                        <Link
                          href={`/product/${item.slug}`}
                          className="font-serif text-xl sm:text-2xl text-charcoal-900 hover:text-rose-600 transition-colors"
                        >
                          {item.productName}
                        </Link>

                        {/* Size Selection */}
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-sans text-charcoal-600">
                          <div className="flex items-center gap-2">
                            <span className="font-medium">Tailored Size:</span>
                            <select
                              value={item.size}
                              onChange={(e) =>
                                updateItemSize(item.id, e.target.value as DressSize)
                              }
                              className="bg-white border border-rose-200 rounded-lg px-2.5 py-1 text-xs font-medium text-charcoal-900 focus:outline-none focus:border-rose-500 shadow-xs"
                            >
                              {SIZES.map((sz) => (
                                <option key={sz} value={sz}>
                                  {sz}
                                </option>
                              ))}
                            </select>

                            {item.size === "Custom" && (
                              <span className="text-[10px] uppercase font-sans tracking-wider text-rose-600 font-semibold bg-tulip-100 px-2 py-0.5 rounded-full">
                                Bespoke
                              </span>
                            )}
                          </div>

                          {item.color && (
                            <span className="font-sans text-xs text-charcoal-600">
                              Color:{" "}
                              <span className="font-medium text-charcoal-900">
                                {item.color}
                              </span>
                            </span>
                          )}
                        </div>

                        {/* Unit price */}
                        <span className="font-sans text-xs text-charcoal-500 flex items-center gap-1.5">
                          <span>Unit Price:</span>
                          <Price amount={item.priceInr} size="sm" />
                        </span>
                      </div>
                    </div>

                    {/* Quantity & Item Subtotal */}
                    <div className="flex sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto gap-4 pt-4 sm:pt-0 border-t sm:border-t-0 border-tulip-100">
                      <Price
                        amount={item.priceInr * item.quantity}
                        size="md"
                        className={!isComingSoon ? "font-serif text-2xl font-normal text-charcoal-900" : undefined}
                      />

                      <div className="flex items-center gap-3">
                        <div className="flex items-center border border-rose-200 rounded-xl bg-white shadow-xs">
                          <button
                            onClick={() =>
                              updateQuantity(item.id, item.quantity - 1)
                            }
                            className="p-2 text-charcoal-600 hover:text-rose-600 hover:bg-tulip-50 transition-colors rounded-l-xl"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-4 text-xs font-sans font-semibold text-charcoal-900">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              updateQuantity(item.id, item.quantity + 1)
                            }
                            className="p-2 text-charcoal-600 hover:text-rose-600 hover:bg-tulip-50 transition-colors rounded-r-xl"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <button
                          onClick={() => removeItem(item.id)}
                          className="p-2 text-charcoal-400 hover:text-red-500 transition-colors rounded-full hover:bg-red-50"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Atelier Assurance Badges */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <div className="p-4 rounded-2xl bg-white border border-tulip-200/80 flex items-center gap-3 shadow-xs">
                  <Truck className="w-5 h-5 text-rose-500 shrink-0" />
                  <div className="text-xs font-sans">
                    <span className="font-semibold text-charcoal-900 block">
                      Insured Delivery
                    </span>
                    <span className="text-charcoal-500">
                      White glove courier service
                    </span>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-white border border-tulip-200/80 flex items-center gap-3 shadow-xs">
                  <Scissors className="w-5 h-5 text-rose-500 shrink-0" />
                  <div className="text-xs font-sans">
                    <span className="font-semibold text-charcoal-900 block">
                      Master Tailoring
                    </span>
                    <span className="text-charcoal-500">
                      {ALTERATIONS_COPY}
                    </span>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-white border border-tulip-200/80 flex items-center gap-3 shadow-xs">
                  <RotateCcw className="w-5 h-5 text-rose-500 shrink-0" />
                  <div className="text-xs font-sans">
                    <span className="font-semibold text-charcoal-900 block">
                      7-Day Exchange
                    </span>
                    <span className="text-charcoal-500">
                      Hassle-free size exchange
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT 4 COLS: ORDER SUMMARY & CHECKOUT */}
            <div className="lg:col-span-4 flex flex-col gap-6">
              <div className="bg-white rounded-3xl border border-tulip-200 shadow-soft p-6 sm:p-8">
                <h3 className="font-serif text-2xl text-charcoal-900 mb-6">
                  Order Summary
                </h3>

                {/* Subtotal breakdown */}
                <div className="flex flex-col gap-3 font-sans text-xs text-charcoal-700 pb-6 border-b border-tulip-100">
                  <div className="flex justify-between items-center">
                    <span>Subtotal ({itemCount} items)</span>
                    <Price
                      amount={subtotalInr}
                      size="sm"
                      className={!isComingSoon ? "font-medium text-charcoal-900" : undefined}
                    />
                  </div>

                  {!isComingSoon && discountInr > 0 && (
                    <div className="flex justify-between text-rose-600 font-medium">
                      <span>Courtesy Discount ({appliedCoupon?.code})</span>
                      <span>
                        -<Price amount={discountInr} />
                      </span>
                    </div>
                  )}

                  <div className="flex justify-between items-center">
                    <span>Insured Shipping Estimate</span>
                    <span className="font-medium text-charcoal-900">
                      {isComingSoon ? (
                        <Price size="sm" />
                      ) : shippingFeeInr === 0 ? (
                        <span className="text-emerald-700 font-semibold">
                          Complimentary
                        </span>
                      ) : (
                        <Price amount={shippingFeeInr} />
                      )}
                    </span>
                  </div>
                </div>

                {/* Total */}
                <div className="flex justify-between items-baseline py-6 border-b border-tulip-100">
                  <span className="font-sans text-sm font-semibold text-charcoal-900">
                    Estimated Total
                  </span>
                  <div className="text-right">
                    <Price
                      amount={finalTotalInr}
                      size="lg"
                      className={!isComingSoon ? "font-serif text-3xl font-bold text-charcoal-900" : undefined}
                    />
                    {!isComingSoon && (
                      <span className="block text-[11px] font-sans text-charcoal-400 mt-0.5">
                        INR • Inclusive of all taxes
                      </span>
                    )}
                  </div>
                </div>

                {/* Coupon Code Section */}
                <div className="py-6 border-b border-tulip-100">
                  <span className="text-xs font-sans uppercase tracking-wider text-charcoal-800 font-semibold block mb-2">
                    Invitation / Coupon Code
                  </span>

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
                        <Tag className="w-3.5 h-3.5 absolute left-3 top-3.5 text-charcoal-400" />
                        <input
                          type="text"
                          value={couponInput}
                          onChange={(e) => setCouponInput(e.target.value)}
                          placeholder="e.g. RAMYA10"
                          className="w-full pl-9 pr-3 py-2.5 text-xs font-sans bg-white rounded-xl border border-rose-200 text-charcoal-900 uppercase placeholder:text-charcoal-400 focus:outline-none focus:border-rose-500"
                        />
                      </div>
                      <Button type="submit" variant="secondary" size="sm">
                        Apply
                      </Button>
                    </form>
                  )}

                  {couponFeedback && !appliedCoupon && (
                    <p
                      className={`text-[11px] font-sans mt-2 ${
                        couponFeedback.success ? "text-emerald-700" : "text-red-500"
                      }`}
                    >
                      {couponFeedback.message}
                    </p>
                  )}
                </div>

                {/* Checkout CTA */}
                <div className="pt-6">
                  {isComingSoon ? (
                    <Button
                      variant="primary"
                      size="lg"
                      disabled
                      className="w-full justify-center py-4 text-sm font-semibold opacity-60 cursor-not-allowed"
                    >
                      Checkout Coming Soon
                    </Button>
                  ) : (
                    <Link
                      href="/checkout"
                      onClick={handleProceedToCheckout}
                      className="block"
                    >
                      <Button
                        variant="primary"
                        size="lg"
                        rightIcon={<ArrowRight className="w-4 h-4" />}
                        className="w-full justify-center py-4 text-sm font-semibold shadow-elevated"
                      >
                        Proceed to Checkout
                      </Button>
                    </Link>
                  )}

                  <p className="text-center text-[11px] font-sans text-charcoal-400 mt-3">
                    {isComingSoon
                      ? "Online ordering and pricing will be available soon."
                      : "Sign in at checkout or continue as a guest."}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* SIGNATURE GIFT PACKAGING SUB-SECTION */}
        {items.length > 0 && (
          <section className="mt-16 max-w-4xl mx-auto">
            <div className="bg-white rounded-3xl border border-tulip-200 shadow-soft overflow-hidden">
              <div className="grid grid-cols-1 md:grid-cols-12 items-center">
                <div className="md:col-span-5 relative h-56 md:h-full min-h-[220px]">
                  <Image
                    src="https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=800&q=85"
                    alt="Signature Ramya Designs Keepsake Gift Box"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 400px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/60 md:hidden to-transparent" />
                  <span className="absolute bottom-3 left-4 md:hidden text-white font-serif text-sm font-medium">
                    Signature Gift Box & Packaging
                  </span>
                </div>
                <div className="md:col-span-7 p-6 sm:p-8 space-y-3 font-sans">
                  <div className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-widest text-rose-600 font-semibold bg-rose-50 px-2.5 py-1 rounded-full border border-rose-200">
                    <Sparkles className="w-3 h-3" />
                    <span>Included with Every Order</span>
                  </div>
                  <h3 className="font-serif text-2xl text-charcoal-900 font-medium">
                    Signature Keepsake Gift Box
                  </h3>
                  <p className="text-xs text-charcoal-600 leading-relaxed">
                    Your dress arrives wrapped in soft tissue paper, nested in our blush keepsake gift box, and accompanied by a breathable cotton garment dust bag and satin hanger.
                  </p>
                  <div className="flex items-center gap-4 pt-2 text-[11px] text-charcoal-500 font-medium">
                    <span className="flex items-center gap-1">
                      <Truck className="w-3.5 h-3.5 text-rose-500" />
                      Insured Express Transit
                    </span>
                    <span className="flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                      Tamper-Sealed
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
