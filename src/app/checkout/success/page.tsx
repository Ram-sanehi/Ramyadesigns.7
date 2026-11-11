"use client";

import React, { useEffect, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import confetti from "canvas-confetti";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  CheckCircle2,
  Package,
  Clock,
  Truck,
  ShieldCheck,
  ArrowRight,
  Sparkles,
  ShoppingBag,
} from "lucide-react";

function SuccessContent() {
  const searchParams = useSearchParams();
  const orderNumber = searchParams.get("orderNumber") || `RD-${new Date().getFullYear()}-1049`;
  const paymentId = searchParams.get("paymentId");
  const isCod = searchParams.get("method") === "cod";

  // Trigger luxury rose and gold confetti shower on mount
  useEffect(() => {
    try {
      const duration = 2.5 * 1000;
      const end = Date.now() + duration;

      const frame = () => {
        confetti({
          particleCount: 3,
          angle: 60,
          spread: 55,
          origin: { x: 0 },
          colors: ["#F4C2D0", "#C2556F", "#8E2F4A", "#D4AF37", "#FFF7F8"],
        });
        confetti({
          particleCount: 3,
          angle: 120,
          spread: 55,
          origin: { x: 1 },
          colors: ["#F4C2D0", "#C2556F", "#8E2F4A", "#D4AF37", "#FFF7F8"],
        });

        if (Date.now() < end) {
          requestAnimationFrame(frame);
        }
      };
      frame();
    } catch (e) {
      console.log("Confetti animation completed");
    }
  }, []);

  return (
    <div className="min-h-screen bg-blush-50 pb-28 pt-24 sm:pt-28">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Animated Check Icon */}
        <div className="w-20 h-20 rounded-full bg-tulip-100/80 text-rose-600 flex items-center justify-center mx-auto mb-6 shadow-soft animate-scale-in">
          <CheckCircle2 className="w-10 h-10 stroke-[1.5]" />
        </div>

        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-100/70 text-rose-700 text-xs font-sans tracking-widest uppercase font-semibold mb-4">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Order Confirmed!</span>
          <Sparkles className="w-3.5 h-3.5" />
        </div>

        <h1 className="font-serif text-4xl sm:text-6xl font-light text-charcoal-900 tracking-tight leading-tight mb-4">
          Thank you for choosing Ramya Designs
        </h1>

        <p className="font-sans text-sm sm:text-base text-charcoal-600 max-w-xl mx-auto font-light leading-relaxed mb-8">
          Your dress order has been received by our studio tailors. We will stitch and package your dress with loving care.
        </p>

        {/* Order Reference Card */}
        <div className="bg-white rounded-3xl border border-tulip-200/90 shadow-soft p-6 sm:p-8 text-left mb-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-tulip-100 gap-4">
            <div>
              <span className="text-xs font-sans uppercase tracking-widest text-charcoal-500 font-semibold block">
                Order Reference Number
              </span>
              <span className="font-serif text-2xl sm:text-3xl text-charcoal-900 font-medium">
                {orderNumber}
              </span>
            </div>

            <div className="sm:text-right">
              <span className="text-xs font-sans uppercase tracking-widest text-charcoal-500 font-semibold block">
                Payment Status
              </span>
              <span className="font-sans text-xs font-semibold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full inline-block mt-0.5">
                {isCod ? "Cash on Delivery (Pending)" : "Verified & Captured (Razorpay)"}
              </span>
              {paymentId && (
                <p className="font-mono text-[11px] text-charcoal-400 mt-1">
                  ID: {paymentId}
                </p>
              )}
            </div>
          </div>

          {/* Timeline */}
          <div className="py-6">
            <span className="text-xs font-sans uppercase tracking-widest font-semibold text-charcoal-800 block mb-4">
              Order Progress
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs font-sans">
              <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 flex items-center sm:flex-col gap-2.5 text-left sm:text-center">
                <CheckCircle2 className="w-5 h-5 text-rose-600 shrink-0" />
                <div>
                  <span className="font-semibold block">1. Confirmed</span>
                  <span className="text-[11px] text-rose-600">Order recorded</span>
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-tulip-50 border border-tulip-200 text-charcoal-800 flex items-center sm:flex-col gap-2.5 text-left sm:text-center">
                <Clock className="w-5 h-5 text-rose-500 shrink-0 animate-pulse" />
                <div>
                  <span className="font-semibold block">2. Tailoring</span>
                  <span className="text-[11px] text-charcoal-500">Pattern cutting</span>
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-gray-50 border border-gray-200 text-charcoal-400 flex items-center sm:flex-col gap-2.5 text-left sm:text-center">
                <ShieldCheck className="w-5 h-5 text-gray-400 shrink-0" />
                <div>
                  <span className="font-semibold block">3. Inspection</span>
                  <span className="text-[11px] text-gray-400">Hand finishing</span>
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-gray-50 border border-gray-200 text-charcoal-400 flex items-center sm:flex-col gap-2.5 text-left sm:text-center">
                <Truck className="w-5 h-5 text-gray-400 shrink-0" />
                <div>
                  <span className="font-semibold block">4. Delivery</span>
                  <span className="text-[11px] text-gray-400">Insured courier</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href={`/account/orders/${orderNumber}`}>
            <Button
              variant="primary"
              size="lg"
              rightIcon={<ArrowRight className="w-4 h-4" />}
              className="w-full sm:w-auto shadow-elevated"
            >
              Track Live Order Timeline
            </Button>
          </Link>

          <Link href="/account/orders">
            <Button variant="secondary" size="lg" className="w-full sm:w-auto">
              View All Orders
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function CheckoutSuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-blush-50 flex items-center justify-center">
          <p className="font-serif text-2xl text-charcoal-900">Loading Order Confirmation...</p>
        </div>
      }
    >
      <SuccessContent />
    </Suspense>
  );
}
