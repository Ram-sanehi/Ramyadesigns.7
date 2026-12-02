"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useAuth } from "@/context/AuthContext";
import { formatINR } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { useToast } from "@/components/ui/Toast";
import { EmptyOrdersIllustration } from "@/components/ui/AtelierIllustrations";
import {
  Package,
  Truck,
  Scissors,
  CheckCircle2,
  FileText,
  RotateCcw,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  RotateCw,
  MessageCircle,
  AlertTriangle,
  Clock,
  ExternalLink,
} from "lucide-react";
import { OrderStatus, Order } from "@/types";
import { ALTERATIONS_COPY } from "@/config/content";

export default function CustomerOrdersListPage() {
  const { orders, reorderItems, cancelOrder, requestReturn } = useAuth();
  const { toast } = useToast();

  const [activeFilter, setActiveFilter] = useState<"all" | "active" | "delivered" | "cancelled">("all");

  // Cancellation modal state
  const [cancellingOrder, setCancellingOrder] = useState<Order | null>(null);
  const [cancelReason, setCancelReason] = useState("");
  const [isCancelling, setIsCancelling] = useState(false);

  // Return modal state
  const [returningOrder, setReturningOrder] = useState<Order | null>(null);
  const [returnType, setReturnType] = useState<"return" | "exchange">("exchange");
  const [returnReason, setReturnReason] = useState("Fit / Sizing Alteration");
  const [returnDetails, setReturnDetails] = useState("");
  const [isSubmittingReturn, setIsSubmittingReturn] = useState(false);

  // Filter orders
  const filteredOrders = orders.filter((ord) => {
    if (activeFilter === "all") return true;
    if (activeFilter === "active") {
      return (
        ord.currentStatus === "placed" ||
        ord.currentStatus === "confirmed" ||
        ord.currentStatus === "in_stitching_preparing" ||
        ord.currentStatus === "tailoring_in_progress" ||
        ord.currentStatus === "quality_check" ||
        ord.currentStatus === "shipped" ||
        ord.currentStatus === "out_for_delivery"
      );
    }
    if (activeFilter === "delivered") {
      return ord.currentStatus === "delivered";
    }
    if (activeFilter === "cancelled") {
      return (
        ord.currentStatus === "cancelled" ||
        ord.currentStatus === "return_requested" ||
        ord.currentStatus === "returned" ||
        ord.currentStatus === "refunded"
      );
    }
    return true;
  });

  const handleReorder = async (ord: Order) => {
    const res = await reorderItems(ord.orderNumber);
    if (res.success) {
      toast({
        title: "Creations Added to Bag",
        message: `${res.itemCount} ${res.itemCount === 1 ? "dress" : "dresses"} from Order #${ord.orderNumber} added to your bag.`,
        type: "success",
      });
    }
  };

  const handleConfirmCancel = async () => {
    if (!cancellingOrder) return;
    if (!cancelReason.trim()) {
      toast({ title: "Please select or state a reason", type: "error" });
      return;
    }
    setIsCancelling(true);
    await cancelOrder(cancellingOrder.orderNumber, cancelReason);
    setIsCancelling(false);
    setCancellingOrder(null);
    toast({
      title: "Order Cancellation Confirmed",
      message: "Your order has been cancelled. Any payments made will be refunded within 3-5 business days.",
      type: "success",
    });
  };

  const handleConfirmReturn = async () => {
    if (!returningOrder) return;
    setIsSubmittingReturn(true);
    await requestReturn(
      returningOrder.orderNumber,
      returnReason,
      returnDetails,
      returnType
    );
    setIsSubmittingReturn(false);
    setReturningOrder(null);
    toast({
      title: returnType === "exchange" ? "Exchange Requested" : "Return Requested",
      message: "Our team will contact you within 24 hours to arrange doorstep pickup.",
      type: "success",
    });
  };

  const getStatusBadge = (status: OrderStatus) => {
    switch (status) {
      case "placed":
      case "confirmed":
        return (
          <span className="text-[11px] uppercase tracking-wider px-3 py-1 rounded-full bg-tulip-100 text-rose-700 font-semibold border border-tulip-200">
            Order Placed
          </span>
        );
      case "in_stitching_preparing":
      case "tailoring_in_progress":
        return (
          <span className="text-[11px] uppercase tracking-wider px-3 py-1 rounded-full bg-rose-50 text-rose-600 font-semibold border border-rose-200 flex items-center gap-1.5">
            <Scissors className="w-3.5 h-3.5 animate-pulse text-rose-500" />
            In Stitching / Preparing
          </span>
        );
      case "quality_check":
        return (
          <span className="text-[11px] uppercase tracking-wider px-3 py-1 rounded-full bg-amber-50 text-amber-800 font-semibold border border-amber-200">
            Quality Inspection
          </span>
        );
      case "shipped":
      case "out_for_delivery":
        return (
          <span className="text-[11px] uppercase tracking-wider px-3 py-1 rounded-full bg-blue-50 text-blue-700 font-semibold border border-blue-200 flex items-center gap-1.5">
            <Truck className="w-3.5 h-3.5" />
            Shipped & In Transit
          </span>
        );
      case "delivered":
        return (
          <span className="text-[11px] uppercase tracking-wider px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 font-semibold border border-emerald-200 flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            Delivered
          </span>
        );
      case "cancelled":
        return (
          <span className="text-[11px] uppercase tracking-wider px-3 py-1 rounded-full bg-gray-100 text-charcoal-400 font-semibold">
            Cancelled
          </span>
        );
      case "return_requested":
      case "returned":
        return (
          <span className="text-[11px] uppercase tracking-wider px-3 py-1 rounded-full bg-purple-100 text-purple-700 font-semibold border border-purple-200">
            Return / Alteration
          </span>
        );
      case "refunded":
        return (
          <span className="text-[11px] uppercase tracking-wider px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 font-semibold">
            Refunded
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <main className="min-h-screen pt-32 pb-24 bg-blush-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Breadcrumb Navigation */}
        <div className="mb-6 flex items-center justify-between">
          <Link
            href="/account"
            className="inline-flex items-center gap-2 font-sans text-xs uppercase tracking-widest text-charcoal-600 hover:text-rose-600 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Account Portal</span>
          </Link>
          <span className="text-xs font-sans text-charcoal-400">
            {orders.length} Total Orders Placed
          </span>
        </div>

        {/* Page Title */}
        <div className="mb-8">
          <h1 className="font-serif text-3xl sm:text-4xl text-charcoal-900 font-medium">
            Your Orders & Tailoring Timeline
          </h1>
          <p className="font-sans text-xs sm:text-sm text-charcoal-500 mt-1">
            Track made-to-measure tailoring progress, download invoices, request alterations, and reorder.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-2 sm:gap-3 overflow-x-auto pb-2 mb-8">
          {[
            { id: "all", label: `All Orders (${orders.length})` },
            { id: "active", label: "In Production & Transit" },
            { id: "delivered", label: "Delivered" },
            { id: "cancelled", label: "Cancelled & Returns" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveFilter(tab.id as any)}
              className={`px-4 py-2 rounded-full font-sans text-xs tracking-subtle transition-all whitespace-nowrap ${
                activeFilter === tab.id
                  ? "bg-rose-500 text-white font-medium shadow-soft"
                  : "bg-white text-charcoal-600 border border-tulip-200/80 hover:bg-tulip-50"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Orders List Container */}
        {filteredOrders.length === 0 ? (
          <div className="bg-white rounded-3xl border border-tulip-200 shadow-soft p-12 sm:p-16 text-center flex flex-col items-center">
            <div className="mb-4">
              <EmptyOrdersIllustration className="w-44 h-44 sm:w-52 sm:h-52" />
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl text-charcoal-900 mb-2 font-normal">
              No Orders Found
            </h3>
            <p className="font-sans text-xs sm:text-sm text-charcoal-500 max-w-sm mx-auto mb-8 font-light leading-relaxed">
              You currently have no orders matching this filter. Explore our dresses to discover handmade styles.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full sm:w-auto">
              <Link href="/shop" className="w-full sm:w-auto">
                <Button
                  variant="primary"
                  size="md"
                  className="w-full sm:w-auto sm:min-w-[220px] whitespace-nowrap"
                >
                  Explore Shop
                </Button>
              </Link>
              <Link href="/shop?category=bridal-festive" className="w-full sm:w-auto">
                <Button
                  variant="secondary"
                  size="md"
                  className="w-full sm:w-auto sm:min-w-[220px] whitespace-nowrap"
                >
                  Browse Bridal &amp; Festive
                </Button>
              </Link>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {filteredOrders.map((ord) => {
              const canCancel =
                ord.currentStatus === "placed" ||
                ord.currentStatus === "confirmed" ||
                ord.currentStatus === "in_stitching_preparing" ||
                ord.currentStatus === "tailoring_in_progress";

              const canReturn =
                ord.currentStatus === "delivered" &&
                ord.returnStatus !== "requested";

              return (
                <div
                  key={ord.id}
                  className="bg-white rounded-3xl border border-tulip-200/80 shadow-soft p-6 sm:p-8 transition-all hover:shadow-hover"
                >
                  {/* Top Bar: Order Number, Date, Status, Total */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-tulip-100 gap-4">
                    <div>
                      <div className="flex items-center gap-3 flex-wrap">
                        <Link
                          href={`/account/orders/${ord.orderNumber}`}
                          className="font-serif text-2xl text-charcoal-900 font-medium hover:text-rose-600 transition-colors"
                        >
                          Order #{ord.orderNumber}
                        </Link>
                        {getStatusBadge(ord.currentStatus)}
                      </div>
                      <p className="font-sans text-xs text-charcoal-500 mt-1">
                        Placed on{" "}
                        {new Date(ord.createdAt).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                        })}
                      </p>
                    </div>

                    <div className="sm:text-right">
                      <span className="font-serif text-2xl font-bold text-charcoal-900 block">
                        {formatINR(ord.totalInr)}
                      </span>
                      <span className="text-[11px] font-sans text-emerald-700 font-medium">
                        {ord.paymentMethod === "cod" ? "Cash on Delivery" : "Payment Verified (Razorpay)"}
                      </span>
                    </div>
                  </div>

                  {/* Garment Items Thumbnails */}
                  <div className="py-6 divide-y divide-tulip-100/60">
                    {ord.items.map((it) => (
                      <div key={it.id} className="py-4 first:pt-0 last:pb-0 flex gap-4 sm:gap-6 items-center">
                        <Link
                          href={`/product/${it.slug}`}
                          className="relative w-16 h-22 sm:w-20 sm:h-26 rounded-2xl overflow-hidden bg-tulip-100 shrink-0 border border-tulip-200/70"
                        >
                          <Image src={it.image} alt={it.productName} fill className="object-cover object-top" />
                        </Link>

                        <div className="flex-1 min-w-0">
                          <Link
                            href={`/product/${it.slug}`}
                            className="font-serif text-base sm:text-lg text-charcoal-900 hover:text-rose-600 transition-colors block truncate"
                          >
                            {it.productName}
                          </Link>
                          <div className="flex items-center gap-3 font-sans text-xs text-charcoal-500 mt-1">
                            <span>Size: <strong className="text-charcoal-800">{it.size}</strong></span>
                            <span>•</span>
                            <span>Qty: {it.quantity}</span>
                            <span>•</span>
                            <span>{formatINR(it.totalPriceInr)}</span>
                          </div>
                        </div>

                        <span className="font-serif text-base font-medium text-charcoal-900 hidden sm:block">
                          {formatINR(it.totalPriceInr)}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Courier & Action Bar */}
                  <div className="pt-6 border-t border-tulip-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    {/* Courier Snippet if Available */}
                    <div>
                      {ord.courierName || ord.trackingCarrier ? (
                        <div className="flex items-center gap-2 text-xs font-sans text-charcoal-600">
                          <Truck className="w-4 h-4 text-rose-500" />
                          <span>
                            {ord.courierName || ord.trackingCarrier}:{" "}
                            <strong className="font-mono text-charcoal-900">
                              {ord.trackingId || ord.trackingNumber}
                            </strong>
                          </span>
                        </div>
                      ) : (
                        <span className="text-xs font-sans text-charcoal-500 flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-rose-400" />
                          <span>Studio tailoring scheduled</span>
                        </span>
                      )}
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-2 flex-wrap">
                      <Link href={`/account/orders/${ord.orderNumber}`}>
                        <Button
                          variant="primary"
                          size="sm"
                          rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
                        >
                          Track Timeline
                        </Button>
                      </Link>

                      <Link href={`/account/orders/${ord.orderNumber}/invoice`}>
                        <Button
                          variant="secondary"
                          size="sm"
                          leftIcon={<FileText className="w-3.5 h-3.5" />}
                        >
                          Invoice (PDF)
                        </Button>
                      </Link>

                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => handleReorder(ord)}
                        leftIcon={<RotateCw className="w-3.5 h-3.5" />}
                      >
                        Reorder
                      </Button>

                      {canCancel && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setCancellingOrder(ord)}
                          className="text-rose-600 hover:bg-rose-50"
                        >
                          Cancel
                        </Button>
                      )}

                      {canReturn && (
                        <Button
                          variant="secondary"
                          size="sm"
                          onClick={() => setReturningOrder(ord)}
                          leftIcon={<RotateCcw className="w-3.5 h-3.5" />}
                        >
                          Return / Exchange
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* BOUTIQUE FIT CARE & ALTERATION GUARANTEE SUB-SECTION */}
        <section className="mt-14 bg-white rounded-3xl border border-tulip-200 shadow-soft overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-12 items-center">
            <div className="md:col-span-4 relative h-48 md:h-full min-h-[180px]">
              <Image
                src="https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=800&q=85"
                alt="Signature Keepsake Box and Safe Delivery"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 350px"
              />
            </div>
            <div className="md:col-span-8 p-6 sm:p-8 space-y-2 font-sans">
              <span className="text-[11px] uppercase tracking-widest text-rose-600 font-semibold block">
                Studio Guarantee
              </span>
              <h3 className="font-serif text-xl sm:text-2xl text-charcoal-900 font-medium">
                7-Day Easy Alterations
              </h3>
              <p className="text-xs text-charcoal-600 leading-relaxed">
                Every dress is crafted to perfection—{ALTERATIONS_COPY} If your garment requires refinement around the bust, waist, or hemline, our studio arranges doorstep courier pickup.
              </p>
              <div className="pt-2 flex items-center gap-4 text-xs font-medium text-rose-600">
                <a
                  href="https://wa.me/919214517402?text=Hello%20Ramya%20Designs%20Studio!%20I%20need%20assistance%20with%20my%20recent%20order."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:underline"
                >
                  <MessageCircle className="w-4 h-4 text-rose-600" />
                  <span>Connect with Studio Support on WhatsApp →</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* MODAL: CANCEL ORDER */}
      <Modal
        isOpen={!!cancellingOrder}
        onClose={() => setCancellingOrder(null)}
        title={`Cancel Order #${cancellingOrder?.orderNumber}`}
      >
        {cancellingOrder && (
          <div className="space-y-4">
            <p className="font-sans text-xs text-charcoal-600 leading-relaxed">
              Cancellations are accepted prior to express courier handoff.
              Please let us know your reason:
            </p>
            <div>
              <label className="block text-xs font-sans font-medium text-charcoal-700 mb-1">
                Reason for Cancellation
              </label>
              <select
                value={cancelReason}
                onChange={(e) => setCancelReason(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl border border-tulip-300 bg-white focus:outline-none focus:ring-2 focus:ring-rose-400"
              >
                <option value="">Select a reason</option>
                <option value="Event date changed">Event date changed</option>
                <option value="Re-ordering with custom measurements">Re-ordering with custom measurements</option>
                <option value="Ordered another silhouette">Ordered another silhouette</option>
                <option value="Personal reasons">Personal reasons</option>
              </select>
            </div>

            <div className="flex justify-end gap-3 pt-4">
              <Button variant="ghost" size="sm" onClick={() => setCancellingOrder(null)}>
                Keep Order
              </Button>
              <Button
                variant="primary"
                size="sm"
                isLoading={isCancelling}
                onClick={handleConfirmCancel}
              >
                Confirm Cancellation
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* MODAL: RETURN OR EXCHANGE */}
      <Modal
        isOpen={!!returningOrder}
        onClose={() => setReturningOrder(null)}
        title={`Return or Bespoke Exchange - Order #${returningOrder?.orderNumber}`}
      >
        {returningOrder && (
          <div className="space-y-4">
            <div className="flex gap-4 p-1 rounded-xl bg-blush-50 border border-tulip-200">
              <button
                type="button"
                onClick={() => setReturnType("exchange")}
                className={`flex-1 py-2 text-xs font-sans font-medium rounded-lg transition-colors ${
                  returnType === "exchange"
                    ? "bg-rose-500 text-white shadow-xs"
                    : "text-charcoal-600 hover:text-charcoal-900"
                }`}
              >
                Complimentary Exchange / Fit Alter
              </button>
              <button
                type="button"
                onClick={() => setReturnType("return")}
                className={`flex-1 py-2 text-xs font-sans font-medium rounded-lg transition-colors ${
                  returnType === "return"
                    ? "bg-rose-500 text-white shadow-xs"
                    : "text-charcoal-600 hover:text-charcoal-900"
                }`}
              >
                Return & Full Refund
              </button>
            </div>

            <div>
              <label className="block text-xs font-sans font-medium text-charcoal-700 mb-1">
                Reason
              </label>
              <select
                value={returnReason}
                onChange={(e) => setReturnReason(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl border border-tulip-300 bg-white focus:outline-none focus:ring-2 focus:ring-rose-400"
              >
                <option value="Fit / Sizing Alteration (Waist, bust, or hem adjust)">
                  Fit / Sizing Alteration (Waist, bust, or hem adjust)
                </option>
                <option value="Style exchange for another collection piece">
                  Style exchange for another collection piece
                </option>
                <option value="Fabric color preference">Fabric color preference</option>
                <option value="Occasion cancelled">Occasion cancelled</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-sans font-medium text-charcoal-700 mb-1">
                Fit Notes or Alteration Details
              </label>
              <textarea
                rows={3}
                value={returnDetails}
                onChange={(e) => setReturnDetails(e.target.value)}
                placeholder="e.g. Hem needs to be raised 1.5 inches; waist adjustment needed."
                className="w-full px-3 py-2 text-xs rounded-xl border border-tulip-300 bg-white focus:outline-none focus:ring-2 focus:ring-rose-400"
              />
            </div>

            <div className="flex justify-end gap-3 pt-4">
              <Button variant="ghost" size="sm" onClick={() => setReturningOrder(null)}>
                Cancel
              </Button>
              <Button
                variant="primary"
                size="sm"
                isLoading={isSubmittingReturn}
                onClick={handleConfirmReturn}
              >
                Submit Request
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </main>
  );
}
