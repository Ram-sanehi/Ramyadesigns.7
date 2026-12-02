"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/components/ui/Toast";
import { isComingSoon } from "@/lib/site-mode";
import { Price } from "@/components/price";
import { Address, Order } from "@/types";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ALTERATIONS_COPY } from "@/config/content";
import {
  ShieldCheck,
  Truck,
  CreditCard,
  MapPin,
  Plus,
  Check,
  ShoppingBag,
  ArrowRight,
  ArrowLeft,
  Lock,
  Banknote,
  AlertTriangle,
  RotateCcw,
  Sparkles,
} from "lucide-react";

// Helper to dynamically load external Razorpay checkout script
function loadRazorpayScript(): Promise<boolean> {
  return new Promise((resolve) => {
    if (typeof window !== "undefined" && (window as any).Razorpay) {
      resolve(true);
      return;
    }
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export default function CheckoutPage() {
  const {
    user,
    addresses,
    saveAddress,
    openAuthModal,
    continueAsGuest,
    isLoading: authLoading,
    isGuestCheckout,
    recordOrder,
  } = useAuth();
  const {
    items,
    itemCount,
    subtotalInr,
    shippingFeeInr,
    discountInr,
    finalTotalInr,
    appliedCoupon,
    clearCart,
    checkStock,
  } = useCart();
  const { toast } = useToast();
  const router = useRouter();

  // 3-step checkout state: 1 (Address), 2 (Summary), 3 (Payment)
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3>(1);

  // Address selection state
  const [selectedAddressId, setSelectedAddressId] = useState<string>("");
  const [showNewAddressForm, setShowNewAddressForm] = useState(false);

  // Address Form fields
  const [recipientName, setRecipientName] = useState("");
  const [phone, setPhone] = useState("");
  const [addressLine1, setAddressLine1] = useState("");
  const [addressLine2, setAddressLine2] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("Maharashtra");
  const [postalCode, setPostalCode] = useState("");
  const [pincodeError, setPincodeError] = useState("");

  // Payment Options & Status
  const [paymentMethod, setPaymentMethod] = useState<"razorpay" | "cod">("razorpay");
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [paymentError, setPaymentError] = useState<string | null>(null);
  const hasPromptedAuthRef = useRef(false);

  // Allow Cash on Delivery setting
  const ALLOW_COD = true;
  const COD_MAX_LIMIT = 50000;

  // Prompt sign-in once when neither authenticated nor checking out as guest
  useEffect(() => {
    if (!authLoading && !user && !isGuestCheckout && !hasPromptedAuthRef.current) {
      hasPromptedAuthRef.current = true;
      openAuthModal("/checkout");
    }
  }, [user, authLoading, isGuestCheckout, openAuthModal]);

  // Set default address
  useEffect(() => {
    if (addresses.length > 0 && !selectedAddressId) {
      const defaultAddr = addresses.find((a) => a.isDefault) || addresses[0];
      setSelectedAddressId(defaultAddr.id);
    } else if (addresses.length === 0) {
      setShowNewAddressForm(true);
    }
  }, [addresses, selectedAddressId]);

  // Pincode validation helper (6 numeric digits in India)
  const handlePincodeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/\D/g, "");
    setPostalCode(val);
    if (val.length === 6) {
      setPincodeError("");
    } else if (val.length > 0 && val.length < 6) {
      setPincodeError("Indian PIN code must be exactly 6 digits.");
    }
  };

  const handleSaveNewAddress = async (e: React.FormEvent) => {
    e.preventDefault();
    if (postalCode.length !== 6) {
      setPincodeError("Please enter a valid 6-digit Indian PIN code.");
      return;
    }

    try {
      const saved = await saveAddress({
        recipientName,
        phone,
        addressLine1,
        addressLine2,
        city,
        state,
        postalCode,
        isDefault: addresses.length === 0,
      });
      setSelectedAddressId(saved.id);
      setShowNewAddressForm(false);
      toast({ title: "Delivery Address Saved", type: "success" });
    } catch (err: any) {
      toast({ title: "Failed to save address", message: err.message, type: "error" });
    }
  };

  const selectedAddress = addresses.find((a) => a.id === selectedAddressId) || addresses[0];

  // STEP NAVIGATION
  const goToStep2 = () => {
    if (!selectedAddress && addresses.length === 0) {
      toast({ title: "Please choose or save a delivery address", type: "error" });
      return;
    }
    const stockCheck = checkStock();
    if (!stockCheck.ok) {
      toast({
        title: "Studio Stock Note",
        message: "Some items in your bag exceed available stock. Please review your bag.",
        type: "error",
      });
      return;
    }
    setCurrentStep(2);
    window.scrollTo({ top: 120, behavior: "smooth" });
  };

  const goToStep3 = () => {
    setCurrentStep(3);
    window.scrollTo({ top: 120, behavior: "smooth" });
  };

  // SECURE RAZORPAY PAYMENT TRIGGER
  const handleInitiatePayment = async () => {
    setPaymentError(null);
    setIsProcessingPayment(true);

    try {
      // 1. If Cash on Delivery selected
      if (paymentMethod === "cod") {
        const verifyRes = await fetch("/api/payments/verify", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            payment_method: "cod",
            customer_email: user?.email,
            customer_phone: selectedAddress?.phone,
            shipping_address: selectedAddress,
            items,
            subtotal_inr: subtotalInr,
            discount_inr: discountInr,
            shipping_fee_inr: shippingFeeInr,
            total_inr: finalTotalInr,
          }),
        });

        const data = await verifyRes.json();
        if (data.success) {
          const codOrder: Order = {
            id: "ord-" + Date.now(),
            orderNumber: data.orderNumber,
            userId: user?.id || "guest",
            items: items.map((it) => ({
              id: "item-" + it.id,
              productId: it.productId,
              productName: it.productName,
              slug: it.slug,
              image: it.image,
              size: it.size,
              color: it.color,
              unitPriceInr: it.priceInr,
              quantity: it.quantity,
              totalPriceInr: it.priceInr * it.quantity,
            })),
            subtotalInr,
            discountInr,
            shippingFeeInr,
            totalInr: finalTotalInr,
            shippingAddress: selectedAddress!,
            currentStatus: "placed",
            paymentStatus: "pending",
            paymentMethod: "cod",
            trackingCarrier: "Blue Dart Express Air",
            trackingNumber: "BDE-" + Math.floor(10000000 + Math.random() * 90000000),
            estimatedDelivery: new Date(Date.now() + 5 * 86400000).toISOString(),
            trackingEvents: [
              {
                id: "evt-" + Date.now(),
                status: "placed",
                title: "Order Placed (Cash on Delivery)",
                description: "Order placed. Preparing your dress in our studio.",
                location: "Ramya Designs Studio, Mumbai",
                timestamp: new Date().toISOString(),
              },
            ],
            createdAt: new Date().toISOString(),
          };
          recordOrder(codOrder);
          clearCart();
          router.push(`/checkout/success?orderNumber=${data.orderNumber}&method=cod`);
        } else {
          throw new Error(data.error || "COD Order failed");
        }
        return;
      }

      // 2. Server creates Razorpay Order (Secure calculation from database)
      const orderRes = await fetch("/api/checkout/razorpay-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((i) => ({ productId: i.productId, quantity: i.quantity })),
          couponCode: appliedCoupon?.code,
        }),
      });

      const orderData = await orderRes.json();
      if (!orderRes.ok || !orderData.success) {
        throw new Error(orderData.error || "Unable to initiate secure Razorpay order.");
      }

      // 3. Load client-side Razorpay SDK
      const scriptLoaded = await loadRazorpayScript();
      if (!scriptLoaded) {
        throw new Error("Razorpay SDK could not be loaded. Please check your internet connection.");
      }

      // 4. Configure & launch Razorpay Checkout Modal
      const options = {
        key: orderData.keyId,
        amount: orderData.amountInPaisa,
        currency: orderData.currency,
        name: "Ramya Designs",
        description: "Handcrafted Designer Dresses",
        image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=200&q=80",
        order_id: orderData.razorpayOrderId,
        prefill: {
          name: selectedAddress?.recipientName || user?.fullName || "",
          email: user?.email || "",
          contact: selectedAddress?.phone || user?.phone || "",
        },
        theme: {
          color: "#C2556F", // Ramya Designs signature Rose
        },
        handler: async function (response: any) {
          try {
            // 5. Verify signature on the server securely
            const verifyRes = await fetch("/api/payments/verify", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
                payment_method: "razorpay",
                customer_email: user?.email,
                customer_phone: selectedAddress?.phone,
                shipping_address: selectedAddress,
                items,
                subtotal_inr: subtotalInr,
                discount_inr: discountInr,
                shipping_fee_inr: shippingFeeInr,
                total_inr: finalTotalInr,
              }),
            });

            const verifyData = await verifyRes.json();
            if (verifyData.success) {
              const prepaidOrder: Order = {
                id: "ord-" + Date.now(),
                orderNumber: verifyData.orderNumber,
                userId: user?.id || "guest",
                items: items.map((it) => ({
                  id: "item-" + it.id,
                  productId: it.productId,
                  productName: it.productName,
                  slug: it.slug,
                  image: it.image,
                  size: it.size,
                  color: it.color,
                  unitPriceInr: it.priceInr,
                  quantity: it.quantity,
                  totalPriceInr: it.priceInr * it.quantity,
                })),
                subtotalInr,
                discountInr,
                shippingFeeInr,
                totalInr: finalTotalInr,
                shippingAddress: selectedAddress!,
                currentStatus: "placed",
                paymentStatus: "captured",
                paymentMethod: "razorpay",
                razorpayPaymentId: response.razorpay_payment_id,
                trackingCarrier: "Blue Dart Express Air",
                trackingNumber: "BDE-" + Math.floor(10000000 + Math.random() * 90000000),
                estimatedDelivery: new Date(Date.now() + 4 * 86400000).toISOString(),
                trackingEvents: [
                  {
                    id: "evt-" + Date.now(),
                    status: "placed",
                    title: "Order Placed & Payment Captured",
                    description: "Payment captured via Razorpay. Garment pattern assigned to master tailor.",
                    location: "Ramya Designs Studio, Mumbai",
                    timestamp: new Date().toISOString(),
                  },
                ],
                createdAt: new Date().toISOString(),
              };
              recordOrder(prepaidOrder);
              clearCart();
              router.push(
                `/checkout/success?orderNumber=${verifyData.orderNumber}&paymentId=${response.razorpay_payment_id}`
              );
            } else {
              setPaymentError(verifyData.error || "Payment verification failed.");
            }
          } catch (verErr: any) {
            setPaymentError(verErr.message || "Error validating transaction.");
          } finally {
            setIsProcessingPayment(false);
          }
        },
        modal: {
          ondismiss: function () {
            setIsProcessingPayment(false);
            setPaymentError("Payment was cancelled or closed. Your items in the bag are still saved.");
          },
        },
      };

      const razorpayInstance = new (window as any).Razorpay(options);
      razorpayInstance.on("payment.failed", function (response: any) {
        setIsProcessingPayment(false);
        setPaymentError(
          response.error?.description || "Transaction failed. Please try a different card or UPI ID."
        );
      });

      razorpayInstance.open();
    } catch (err: any) {
      setIsProcessingPayment(false);
      setPaymentError(err.message || "An error occurred initiating checkout.");
      toast({ title: "Checkout Error", message: err.message, type: "error" });
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-blush-50 flex items-center justify-center">
        <p className="font-serif text-2xl text-charcoal-900">Preparing Checkout...</p>
      </div>
    );
  }

  if (!user && !isGuestCheckout) {
    return (
      <div className="min-h-screen bg-blush-50 flex flex-col items-center justify-center p-6 text-center">
        <Lock className="w-12 h-12 text-rose-500 mb-4" />
        <h2 className="font-serif text-3xl text-charcoal-900 mb-2">
          Sign In or Check Out as Guest
        </h2>
        <p className="font-sans text-sm text-charcoal-600 max-w-md mb-6">
          Sign in to track your orders and saved dresses. You can also check out as a guest.
        </p>
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <Button variant="primary" onClick={() => openAuthModal("/checkout")} size="lg">
            Sign In to Complete Checkout
          </Button>
          <Button variant="ghost" onClick={continueAsGuest} size="lg">
            Continue as Guest
          </Button>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-blush-50 flex flex-col items-center justify-center p-6 text-center pt-28">
        <div className="w-20 h-20 rounded-full bg-tulip-100 flex items-center justify-center text-rose-500 mb-6 shadow-sm">
          <ShoppingBag className="w-10 h-10 stroke-[1.2]" />
        </div>
        <h2 className="font-serif text-3xl text-charcoal-900 mb-2">Your Bag is Empty</h2>
        <p className="font-sans text-sm text-charcoal-500 max-w-md mb-8 leading-relaxed">
          There are no dresses in your shopping bag to checkout. Please explore our collections and pick your favorite dress first.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full sm:w-auto">
          <Link href="/shop" className="w-full sm:w-auto">
            <Button
              variant="primary"
              size="lg"
              rightIcon={<ArrowRight className="w-4 h-4" />}
              className="w-full sm:w-auto sm:min-w-[220px] whitespace-nowrap"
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
    );
  }

  return (
    <div className="min-h-screen bg-blush-50 pb-28 pt-24 sm:pt-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 3-STEP PROGRESS INDICATOR */}
        <div className="max-w-3xl mx-auto mb-12">
          <div className="flex items-center justify-between relative">
            <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-tulip-200 -translate-y-1/2 z-0" />

            {/* Step 1 Pill */}
            <div
              className={`relative z-10 flex flex-col items-center gap-2 cursor-pointer ${
                currentStep >= 1 ? "text-rose-600 font-semibold" : "text-charcoal-400"
              }`}
              onClick={() => setCurrentStep(1)}
            >
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold font-sans transition-all ${
                  currentStep >= 1
                    ? "bg-rose-500 text-white shadow-soft"
                    : "bg-white border-2 border-tulip-200 text-charcoal-400"
                }`}
              >
                1
              </div>
              <span className="font-sans text-xs uppercase tracking-wider">Address</span>
            </div>

            {/* Step 2 Pill */}
            <div
              className={`relative z-10 flex flex-col items-center gap-2 cursor-pointer ${
                currentStep >= 2 ? "text-rose-600 font-semibold" : "text-charcoal-400"
              }`}
              onClick={() => selectedAddress && setCurrentStep(2)}
            >
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold font-sans transition-all ${
                  currentStep >= 2
                    ? "bg-rose-500 text-white shadow-soft"
                    : "bg-white border-2 border-tulip-200 text-charcoal-400"
                }`}
              >
                2
              </div>
              <span className="font-sans text-xs uppercase tracking-wider">Order Review</span>
            </div>

            {/* Step 3 Pill */}
            <div
              className={`relative z-10 flex flex-col items-center gap-2 cursor-pointer ${
                currentStep === 3 ? "text-rose-600 font-semibold" : "text-charcoal-400"
              }`}
              onClick={() => selectedAddress && setCurrentStep(3)}
            >
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold font-sans transition-all ${
                  currentStep === 3
                    ? "bg-rose-500 text-white shadow-soft"
                    : "bg-white border-2 border-tulip-200 text-charcoal-400"
                }`}
              >
                3
              </div>
              <span className="font-sans text-xs uppercase tracking-wider">Payment</span>
            </div>
          </div>
        </div>

        {/* Failed / Cancelled Payment Alert with Retry */}
        {paymentError && (
          <div className="max-w-4xl mx-auto mb-8 p-5 bg-rose-50 border border-rose-200 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-sm">
            <div className="flex items-center gap-3">
              <AlertTriangle className="w-6 h-6 text-rose-600 shrink-0" />
              <div>
                <span className="font-sans font-semibold text-sm text-charcoal-900 block">
                  Payment Incomplete
                </span>
                <p className="font-sans text-xs text-charcoal-600">{paymentError}</p>
              </div>
            </div>
            <Button
              variant="primary"
              size="sm"
              onClick={handleInitiatePayment}
              leftIcon={<RotateCcw className="w-3.5 h-3.5" />}
              className="shrink-0"
            >
              Retry Payment
            </Button>
          </div>
        )}

        {/* STEP 1: SHIPPING ADDRESS */}
        {currentStep === 1 && (
          <div className="max-w-4xl mx-auto bg-white rounded-3xl border border-tulip-200 shadow-soft p-6 sm:p-10">
            <div className="flex items-center justify-between mb-8 pb-4 border-b border-tulip-100">
              <div>
                <h3 className="font-serif text-3xl text-charcoal-900">Delivery Address</h3>
                <p className="font-sans text-xs text-charcoal-500 mt-1">
                  Choose your preferred home or delivery address across India.
                </p>
              </div>

              {addresses.length > 0 && !showNewAddressForm && (
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => setShowNewAddressForm(true)}
                  leftIcon={<Plus className="w-4 h-4" />}
                >
                  Add New
                </Button>
              )}
            </div>

            {/* Saved Addresses List */}
            {!showNewAddressForm && addresses.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                {addresses.map((addr) => {
                  const isSelected = selectedAddressId === addr.id;
                  return (
                    <div
                      key={addr.id}
                      onClick={() => setSelectedAddressId(addr.id)}
                      className={`p-5 rounded-2xl border-2 transition-all cursor-pointer flex flex-col justify-between ${
                        isSelected
                          ? "border-rose-500 bg-tulip-50/50 shadow-sm"
                          : "border-tulip-200 hover:border-rose-300 bg-white"
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-sans font-semibold text-sm text-charcoal-900">
                            {addr.recipientName}
                          </span>
                          {isSelected && (
                            <div className="w-5 h-5 rounded-full bg-rose-500 text-white flex items-center justify-center">
                              <Check className="w-3 h-3 stroke-[2.5]" />
                            </div>
                          )}
                        </div>
                        <p className="font-sans text-xs text-charcoal-600 leading-relaxed">
                          {addr.addressLine1}
                          {addr.addressLine2 && `, ${addr.addressLine2}`}
                        </p>
                        <p className="font-sans text-xs text-charcoal-600 font-medium">
                          {addr.city}, {addr.state} – {addr.postalCode}
                        </p>
                        <p className="font-sans text-xs text-charcoal-500 mt-2">
                          Contact: {addr.phone}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Add New Address Form with 6-digit Pincode Validation */}
            {showNewAddressForm && (
              <form onSubmit={handleSaveNewAddress} className="flex flex-col gap-4 mb-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input
                    label="Recipient Full Name"
                    placeholder="e.g. Priya Sharma"
                    value={recipientName}
                    onChange={(e) => setRecipientName(e.target.value)}
                    required
                  />
                  <Input
                    label="Mobile Number (for delivery updates)"
                    type="tel"
                    placeholder="+91 98765 43210"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                  />
                </div>

                <Input
                  label="Street Address / House / Suite"
                  placeholder="e.g. Flat 12B, Regency Towers"
                  value={addressLine1}
                  onChange={(e) => setAddressLine1(e.target.value)}
                  required
                />

                <Input
                  label="Area / Landmark (Optional)"
                  placeholder="e.g. Altamount Road, Cumballa Hill"
                  value={addressLine2}
                  onChange={(e) => setAddressLine2(e.target.value)}
                />

                <div className="grid grid-cols-3 gap-3">
                  <Input
                    label="City"
                    placeholder="Mumbai"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    required
                  />
                  <Input
                    label="State"
                    placeholder="Maharashtra"
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    required
                  />
                  <div className="flex flex-col">
                    <Input
                      label="Postal PIN"
                      maxLength={6}
                      placeholder="400026"
                      value={postalCode}
                      onChange={handlePincodeChange}
                      error={pincodeError}
                      required
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-3 pt-2">
                  {addresses.length > 0 && (
                    <Button
                      type="button"
                      variant="secondary"
                      onClick={() => setShowNewAddressForm(false)}
                    >
                      Cancel
                    </Button>
                  )}
                  <Button type="submit" variant="primary">
                    Save Address
                  </Button>
                </div>
              </form>
            )}

            <div className="flex justify-end pt-4 border-t border-tulip-100">
              <Button
                variant="primary"
                size="lg"
                onClick={goToStep2}
                rightIcon={<ArrowRight className="w-4 h-4" />}
                className="px-8 shadow-elevated"
              >
                Continue to Order Review
              </Button>
            </div>
          </div>
        )}

        {/* STEP 2: ORDER SUMMARY & PRICE BREAKDOWN */}
        {currentStep === 2 && (
          <div className="max-w-4xl mx-auto bg-white rounded-3xl border border-tulip-200 shadow-soft p-6 sm:p-10">
            <div className="flex items-center justify-between mb-8 pb-4 border-b border-tulip-100">
              <div>
                <h3 className="font-serif text-3xl text-charcoal-900">Order Summary</h3>
                <p className="font-sans text-xs text-charcoal-500 mt-1">
                  Inspect your dress items, custom measurements, and luxury price breakdown.
                </p>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setCurrentStep(1)}
                leftIcon={<ArrowLeft className="w-3.5 h-3.5" />}
              >
                Back to Address
              </Button>
            </div>

            {/* Selected Address Card */}
            <div className="p-4 rounded-2xl bg-tulip-50/70 border border-tulip-200 mb-8 flex items-start justify-between">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-rose-500 mt-0.5 shrink-0" />
                <div className="text-xs font-sans text-charcoal-700">
                  <span className="font-semibold text-charcoal-900 block">
                    Delivering to: {selectedAddress?.recipientName} ({selectedAddress?.phone})
                  </span>
                  <p className="mt-0.5">
                    {selectedAddress?.addressLine1}, {selectedAddress?.city},{" "}
                    {selectedAddress?.state} – {selectedAddress?.postalCode}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setCurrentStep(1)}
                className="text-xs font-sans text-rose-600 font-semibold hover:underline"
              >
                Change
              </button>
            </div>

            {/* Dress items */}
            <div className="divide-y divide-tulip-100 mb-8">
              {items.map((item) => (
                <div key={item.id} className="py-4 flex gap-4 items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="relative w-16 h-22 rounded-xl overflow-hidden bg-tulip-100/50 shrink-0 border border-tulip-200/60">
                      <Image
                        src={item.image}
                        alt={item.productName}
                        fill
                        className="object-cover object-top"
                      />
                    </div>
                    <div>
                      <h4 className="font-serif text-lg text-charcoal-900">
                        {item.productName}
                      </h4>
                      <p className="font-sans text-xs text-charcoal-500">
                        Size: <span className="font-semibold text-charcoal-800">{item.size}</span>{" "}
                        • Qty: {item.quantity}
                      </p>
                    </div>
                  </div>
                  <Price
                    amount={item.priceInr * item.quantity}
                    size="sm"
                    className={!isComingSoon ? "font-serif text-lg font-medium text-charcoal-900" : undefined}
                  />
                </div>
              ))}
            </div>

            {/* Atelier Keepsake Presentation Sub-section Photo Banner */}
            <div className="p-4 rounded-2xl bg-white border border-tulip-200 shadow-soft mb-6 flex flex-col sm:flex-row items-center gap-4">
              <div className="relative w-full sm:w-28 h-24 rounded-xl overflow-hidden shrink-0 border border-tulip-200">
                <Image
                  src="https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=400&q=80"
                  alt="Ramya Designs Keepsake Presentation"
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, 112px"
                />
              </div>
              <div className="space-y-1 font-sans text-xs">
                <div className="flex items-center gap-1.5 text-rose-600 font-semibold">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Complimentary Boutique Packaging Included</span>
                </div>
                <p className="text-charcoal-600">
                  Includes signature blush box, soft tissue wrap, and cotton garment bag. {ALTERATIONS_COPY}
                </p>
              </div>
            </div>

            {/* Comprehensive Price Breakdown */}
            <div className="p-6 rounded-2xl bg-blush-50 border border-tulip-200/90 mb-8 flex flex-col gap-3 font-sans text-xs text-charcoal-700">
              <div className="flex justify-between items-center">
                <span>Subtotal ({itemCount} dresses)</span>
                <Price
                  amount={subtotalInr}
                  size="sm"
                  className={!isComingSoon ? "font-medium text-charcoal-900" : undefined}
                />
              </div>

              {!isComingSoon && discountInr > 0 && (
                <div className="flex justify-between text-rose-600 font-semibold">
                  <span>Courtesy Discount ({appliedCoupon?.code})</span>
                  <span>
                    -<Price amount={discountInr} />
                  </span>
                </div>
              )}

              <div className="flex justify-between items-center">
                <span>Insured White Glove Courier</span>
                <span className="font-medium text-emerald-700 font-semibold">
                  {isComingSoon ? (
                    <Price size="sm" />
                  ) : shippingFeeInr === 0 ? (
                    "Complimentary"
                  ) : (
                    <Price amount={shippingFeeInr} />
                  )}
                </span>
              </div>

              {!isComingSoon && (
                <div className="flex justify-between text-charcoal-500">
                  <span>Estimated Luxury Tax (Included)</span>
                  <span>5% GST Included</span>
                </div>
              )}

              <div className="flex justify-between items-baseline pt-4 border-t border-tulip-200 text-sm">
                <span className="font-bold text-charcoal-900">Total Payable</span>
                <Price
                  amount={finalTotalInr}
                  size="lg"
                  className={!isComingSoon ? "font-serif text-3xl font-bold text-charcoal-900" : undefined}
                />
              </div>
            </div>

            <div className="flex justify-between items-center pt-4 border-t border-tulip-100">
              <Button
                variant="secondary"
                onClick={() => setCurrentStep(1)}
                leftIcon={<ArrowLeft className="w-4 h-4" />}
              >
                Back to Address
              </Button>
              <Button
                variant="primary"
                size="lg"
                onClick={goToStep3}
                rightIcon={<ArrowRight className="w-4 h-4" />}
                className="px-8 shadow-elevated"
              >
                Proceed to Payment
              </Button>
            </div>
          </div>
        )}

        {/* STEP 3: PAYMENT GATEWAY */}
        {currentStep === 3 && (
          <div className="max-w-4xl mx-auto bg-white rounded-3xl border border-tulip-200 shadow-soft p-6 sm:p-10">
            <div className="flex items-center justify-between mb-8 pb-4 border-b border-tulip-100">
              <div>
                <h3 className="font-serif text-3xl text-charcoal-900">Payment Selection</h3>
                <p className="font-sans text-xs text-charcoal-500 mt-1">
                  All transactions are 256-bit encrypted and processed via Razorpay.
                </p>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setCurrentStep(2)}
                leftIcon={<ArrowLeft className="w-3.5 h-3.5" />}
              >
                Back to Review
              </Button>
            </div>

            {/* Total Amount to Pay Banner */}
            <div className="p-5 rounded-2xl bg-gradient-to-r from-tulip-100/80 via-blush-100 to-tulip-200/50 border border-tulip-300 mb-8 flex items-center justify-between">
              <div>
                <span className="font-sans text-xs uppercase tracking-wider text-charcoal-600 font-semibold block">
                  Final Amount to Pay
                </span>
                <Price
                  amount={finalTotalInr}
                  size="lg"
                  className={!isComingSoon ? "font-serif text-3xl font-bold text-charcoal-900" : "mt-1"}
                />
              </div>
              <span className="text-xs font-sans text-emerald-800 bg-white/80 px-3 py-1 rounded-full font-medium shadow-xs">
                Insured Transaction
              </span>
            </div>

            {/* Payment Method Selector */}
            {!isComingSoon && (
              <div className="flex flex-col gap-4 mb-8">
                {/* Option 1: Razorpay Luxury Gateway (Default) */}
                <label
                  onClick={() => setPaymentMethod("razorpay")}
                  className={`p-5 rounded-2xl border-2 transition-all cursor-pointer flex items-center justify-between ${
                    paymentMethod === "razorpay"
                      ? "border-rose-500 bg-tulip-50/40 shadow-sm"
                      : "border-tulip-200 hover:border-rose-300 bg-white"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-white border border-tulip-200 flex items-center justify-center text-rose-600 shadow-xs">
                      <CreditCard className="w-6 h-6 stroke-[1.5]" />
                    </div>
                    <div>
                      <span className="font-sans font-semibold text-sm text-charcoal-900 block">
                        Razorpay Online Luxury Gateway
                      </span>
                      <p className="font-sans text-xs text-charcoal-600">
                        UPI (Google Pay, PhonePe, Paytm), Credit/Debit Cards, Netbanking & EMI
                      </p>
                    </div>
                  </div>
                  <div
                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      paymentMethod === "razorpay"
                        ? "border-rose-500 bg-rose-500 text-white"
                        : "border-charcoal-300"
                    }`}
                  >
                    {paymentMethod === "razorpay" && <Check className="w-3 h-3 stroke-[2.5]" />}
                  </div>
                </label>

                {/* Option 2: Cash on Delivery (COD) */}
                {ALLOW_COD && (
                  <label
                    onClick={() => {
                      if (finalTotalInr <= COD_MAX_LIMIT) {
                        setPaymentMethod("cod");
                      }
                    }}
                    className={`p-5 rounded-2xl border-2 transition-all cursor-pointer flex items-center justify-between ${
                      paymentMethod === "cod"
                        ? "border-rose-500 bg-tulip-50/40 shadow-sm"
                        : finalTotalInr > COD_MAX_LIMIT
                        ? "opacity-50 cursor-not-allowed border-gray-200 bg-gray-50"
                        : "border-tulip-200 hover:border-rose-300 bg-white"
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-white border border-tulip-200 flex items-center justify-center text-rose-600 shadow-xs">
                        <Banknote className="w-6 h-6 stroke-[1.5]" />
                      </div>
                      <div>
                        <span className="font-sans font-semibold text-sm text-charcoal-900 block">
                          Cash on Delivery (COD)
                        </span>
                        <p className="font-sans text-xs text-charcoal-600">
                          {finalTotalInr > COD_MAX_LIMIT
                            ? `Available for orders up to ₹${COD_MAX_LIMIT.toLocaleString("en-IN")}`
                            : "Pay with Cash or UPI upon insured white-glove arrival"}
                        </p>
                      </div>
                    </div>
                    <div
                      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                        paymentMethod === "cod"
                          ? "border-rose-500 bg-rose-500 text-white"
                          : "border-charcoal-300"
                      }`}
                    >
                      {paymentMethod === "cod" && <Check className="w-3 h-3 stroke-[2.5]" />}
                    </div>
                  </label>
                )}
              </div>
            )}

            {/* Final Action Button */}
            <div className="pt-6 border-t border-tulip-100 flex flex-col sm:flex-row items-center justify-between gap-4">
              <Button
                variant="secondary"
                onClick={() => setCurrentStep(2)}
                leftIcon={<ArrowLeft className="w-4 h-4" />}
              >
                Back to Review
              </Button>

              {isComingSoon ? (
                <Button
                  variant="primary"
                  size="lg"
                  disabled
                  className="w-full sm:w-auto px-10 py-4 opacity-60 cursor-not-allowed"
                >
                  Checkout Coming Soon
                </Button>
              ) : (
                <Button
                  variant="primary"
                  size="lg"
                  isLoading={isProcessingPayment}
                  onClick={handleInitiatePayment}
                  rightIcon={<ArrowRight className="w-4 h-4" />}
                  className="w-full sm:w-auto px-10 py-4 shadow-elevated"
                >
                  {paymentMethod === "cod" ? "Place COD Order" : "Proceed to Razorpay"}
                </Button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
