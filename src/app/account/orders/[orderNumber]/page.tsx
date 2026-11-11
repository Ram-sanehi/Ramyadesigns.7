"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/components/ui/Toast";
import { formatINR } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { VerticalTrackingTimeline } from "@/components/account/VerticalTrackingTimeline";
import {
  Package,
  Truck,
  CheckCircle2,
  Clock,
  ArrowLeft,
  FileText,
  AlertTriangle,
  RotateCcw,
  Sparkles,
  MapPin,
  ExternalLink,
  Copy,
  Check,
  MessageCircle,
  Scissors,
  ShieldCheck,
  RotateCw,
  Phone,
  Mail,
  Download,
} from "lucide-react";
import { OrderStatus } from "@/types";

export default function OrderDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const orderNumber = params.orderNumber as string;
  const { getOrder, cancelOrder, requestReturn, reorderItems } = useAuth();
  const { toast } = useToast();

  const order = getOrder(orderNumber);

  const [copiedAwb, setCopiedAwb] = useState(false);
  const [isCancelModalOpen, setIsCancelModalOpen] = useState(false);
  const [cancelReason, setCancelReason] = useState("");
  const [isCancelling, setIsCancelling] = useState(false);

  const [isReturnModalOpen, setIsReturnModalOpen] = useState(false);
  const [returnType, setReturnType] = useState<"return" | "exchange">("exchange");
  const [returnReason, setReturnReason] = useState("Fit / Sizing Alteration");
  const [returnDetails, setReturnDetails] = useState("");
  const [isSubmittingReturn, setIsSubmittingReturn] = useState(false);

  const [isSupportModalOpen, setIsSupportModalOpen] = useState(false);

  if (!order) {
    return (
      <main className="min-h-screen pt-32 pb-24 bg-blush-50 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto text-center py-20 bg-white rounded-3xl border border-tulip-200 p-8 shadow-soft">
          <Package className="w-16 h-16 text-rose-300 mx-auto mb-4" />
          <h1 className="font-serif text-3xl text-charcoal-900 mb-2">Order Not Found</h1>
          <p className="font-sans text-sm text-charcoal-600 mb-6">
            We could not find an order matching reference <span className="font-mono font-semibold">#{orderNumber}</span>.
          </p>
          <Link href="/account/orders">
            <Button variant="primary" leftIcon={<ArrowLeft className="w-4 h-4" />}>
              View All Orders
            </Button>
          </Link>
        </div>
      </main>
    );
  }

  const handleCopyAwb = () => {
    const awb = order.trackingId || order.trackingNumber;
    if (awb) {
      navigator.clipboard.writeText(awb);
      setCopiedAwb(true);
      toast({ title: "Tracking Number Copied", message: awb, type: "success" });
      setTimeout(() => setCopiedAwb(false), 2000);
    }
  };

  const handleReorder = async () => {
    const res = await reorderItems(order.orderNumber);
    if (res.success) {
      toast({
        title: "Creations Added to Bag",
        message: `${res.itemCount} ${res.itemCount === 1 ? "dress" : "dresses"} from Order #${order.orderNumber} added to your bag.`,
        type: "success",
      });
    }
  };

  const handleCancelOrder = async () => {
    if (!cancelReason.trim()) {
      toast({ title: "Please state a reason for cancellation", type: "error" });
      return;
    }
    setIsCancelling(true);
    await cancelOrder(order.orderNumber, cancelReason);
    setIsCancelling(false);
    setIsCancelModalOpen(false);
    toast({
      title: "Order Cancellation Requested",
      message: "Our studio team has stopped tailoring. Any captured payments will be refunded in 3-5 business days.",
      type: "success",
    });
  };

  const handleRequestReturn = async () => {
    setIsSubmittingReturn(true);
    await requestReturn(order.orderNumber, returnReason, returnDetails, returnType);
    setIsSubmittingReturn(false);
    setIsReturnModalOpen(false);
    toast({
      title: returnType === "exchange" ? "Bespoke Exchange Lodged" : "Return & Alteration Lodged",
      message: "Our master tailor concierge will reach out within 24 hours to schedule complimentary doorstep pickup and measurements.",
      type: "success",
    });
  };

  const getStatusBadge = (status: OrderStatus) => {
    switch (status) {
      case "placed":
      case "confirmed":
        return (
          <span className="text-xs uppercase tracking-widest px-3 py-1 rounded-full bg-tulip-100 text-rose-700 font-semibold border border-tulip-200">
            Order Placed
          </span>
        );
      case "in_stitching_preparing":
      case "tailoring_in_progress":
        return (
          <span className="text-xs uppercase tracking-widest px-3 py-1 rounded-full bg-rose-50 text-rose-600 font-semibold border border-rose-200 flex items-center gap-1.5">
            <Scissors className="w-3.5 h-3.5 animate-pulse text-rose-500" />
            In Stitching / Preparing
          </span>
        );
      case "quality_check":
        return (
          <span className="text-xs uppercase tracking-widest px-3 py-1 rounded-full bg-amber-50 text-amber-800 font-semibold border border-amber-200">
            Quality Inspection
          </span>
        );
      case "shipped":
      case "out_for_delivery":
        return (
          <span className="text-xs uppercase tracking-widest px-3 py-1 rounded-full bg-blue-50 text-blue-700 font-semibold border border-blue-200 flex items-center gap-1.5">
            <Truck className="w-3.5 h-3.5" />
            Express Transit
          </span>
        );
      case "delivered":
        return (
          <span className="text-xs uppercase tracking-widest px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 font-semibold border border-emerald-200 flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            Delivered
          </span>
        );
      case "cancelled":
        return (
          <span className="text-xs uppercase tracking-widest px-3 py-1 rounded-full bg-gray-100 text-charcoal-500 font-semibold">
            Cancelled
          </span>
        );
      case "return_requested":
      case "returned":
        return (
          <span className="text-xs uppercase tracking-widest px-3 py-1 rounded-full bg-purple-50 text-purple-700 font-semibold border border-purple-200">
            Alteration / Exchange Requested
          </span>
        );
      case "refunded":
        return (
          <span className="text-xs uppercase tracking-widest px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 font-semibold">
            Refunded
          </span>
        );
      default:
        return null;
    }
  };

  const isShipped =
    order.currentStatus === "shipped" ||
    order.currentStatus === "out_for_delivery" ||
    order.currentStatus === "delivered";

  const canCancel =
    order.currentStatus === "placed" ||
    order.currentStatus === "confirmed" ||
    order.currentStatus === "in_stitching_preparing" ||
    order.currentStatus === "tailoring_in_progress";

  const canReturn =
    order.currentStatus === "delivered" && order.returnStatus !== "requested";

  const courierName = order.courierName || order.trackingCarrier || "Blue Dart Express Air";
  const awb = order.trackingId || order.trackingNumber;
  const externalTrackingLink =
    order.trackingUrl ||
    (awb
      ? `https://www.bluedart.com/tracking?awb=${awb}`
      : "https://www.bluedart.com");

  return (
    <main className="min-h-screen pt-28 pb-24 bg-blush-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Back Link */}
        <div className="mb-6 flex items-center justify-between">
          <Link
            href="/account/orders"
            className="inline-flex items-center gap-2 font-sans text-xs uppercase tracking-widest text-charcoal-600 hover:text-rose-600 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>All Customer Orders</span>
          </Link>

          <span className="text-xs font-mono text-charcoal-400">
            Ref: {order.orderNumber}
          </span>
        </div>

        {/* Order Header Card */}
        <div className="bg-white rounded-3xl border border-tulip-200/80 shadow-soft p-6 sm:p-8 mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-tulip-100">
            <div>
              <div className="flex items-center gap-3 flex-wrap">
                <h1 className="font-serif text-2xl sm:text-3xl text-charcoal-900 font-medium">
                  Order #{order.orderNumber}
                </h1>
                {getStatusBadge(order.currentStatus)}
              </div>
              <p className="font-sans text-xs text-charcoal-500 mt-1.5">
                Placed on{" "}
                {new Date(order.createdAt).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </p>
            </div>

            {/* Top Action Buttons */}
            <div className="flex items-center gap-2.5 flex-wrap">
              <Link href={`/account/orders/${order.orderNumber}/invoice`}>
                <Button variant="secondary" size="sm" leftIcon={<FileText className="w-4 h-4" />}>
                  Download Invoice (PDF)
                </Button>
              </Link>

              <Button
                variant="secondary"
                size="sm"
                onClick={handleReorder}
                leftIcon={<RotateCw className="w-4 h-4" />}
              >
                Reorder
              </Button>

              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsSupportModalOpen(true)}
                leftIcon={<MessageCircle className="w-4 h-4 text-emerald-600" />}
              >
                Support
              </Button>

              {canCancel && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsCancelModalOpen(true)}
                  className="text-rose-600 hover:bg-rose-50"
                >
                  Cancel Order
                </Button>
              )}

              {canReturn && (
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => setIsReturnModalOpen(true)}
                  leftIcon={<RotateCcw className="w-4 h-4" />}
                >
                  Request Return / Fit
                </Button>
              )}
            </div>
          </div>

          {/* Quick Notice if Cancelled or Return Requested */}
          {order.currentStatus === "cancelled" && (
            <div className="mt-6 p-4 rounded-2xl bg-rose-50 border border-rose-200 flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
              <div>
                <h4 className="font-serif text-base text-rose-900 font-medium">Order Cancelled</h4>
                <p className="font-sans text-xs text-rose-700 mt-0.5">
                  Reason: {order.cancelReason || order.cancellationReason || "Customer requested cancellation"}. Refund has been initiated.
                </p>
              </div>
            </div>
          )}

          {order.returnStatus === "requested" && (
            <div className="mt-6 p-4 rounded-2xl bg-purple-50 border border-purple-200 flex items-start gap-3">
              <RotateCcw className="w-5 h-5 text-purple-600 shrink-0 mt-0.5" />
              <div>
                <h4 className="font-serif text-base text-purple-900 font-medium">
                  {order.returnType === "exchange" ? "Bespoke Exchange in Progress" : "Return & Refund in Progress"}
                </h4>
                <p className="font-sans text-xs text-purple-700 mt-0.5">
                  Reason: {order.returnReason}. Our Mumbai studio team will call you to arrange doorstep courier pickup.
                </p>
              </div>
            </div>
          )}

          {/* Courier Banner if Shipped */}
          {isShipped && awb && (
            <div className="mt-6 p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-blue-50/80 via-blush-50 to-white border border-blue-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center shrink-0">
                  <Truck className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-sans uppercase tracking-wider text-charcoal-500 block">
                    Express Courier Assigned
                  </span>
                  <span className="font-serif text-base text-charcoal-900 font-medium">
                    {courierName}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3 flex-wrap">
                <div className="font-mono text-xs bg-white px-3 py-1.5 rounded-lg border border-blue-200 text-charcoal-800">
                  AWB: {awb}
                </div>
                <button
                  onClick={handleCopyAwb}
                  className="p-2 rounded-lg bg-white border border-blue-200 text-charcoal-600 hover:text-blue-700 transition-colors"
                  title="Copy AWB"
                >
                  {copiedAwb ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                </button>

                {/* External Track Shipment Link */}
                <a
                  href={externalTrackingLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-sans text-xs font-semibold shadow-xs transition-colors"
                >
                  <span>Track Shipment</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          )}
        </div>

        {/* 2-COLUMN MAIN CONTENT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT (7 cols): VERTICAL TRACKING TIMELINE & ITEMS */}
          <div className="lg:col-span-7 space-y-8">
            {/* Vertical Tracking Timeline Card */}
            <div className="bg-white rounded-3xl border border-tulip-200/80 shadow-soft p-6 sm:p-8">
              <div className="flex items-center justify-between mb-8 pb-4 border-b border-tulip-100">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-rose-500" />
                  <h2 className="font-serif text-xl text-charcoal-900 font-medium">
                    Vertical Tracking Timeline
                  </h2>
                </div>

                {order.estimatedDelivery && (
                  <span className="text-xs font-sans text-charcoal-500">
                    Est. Arrival:{" "}
                    <strong className="text-charcoal-900">
                      {new Date(order.estimatedDelivery).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                      })}
                    </strong>
                  </span>
                )}
              </div>

              {/* VERTICAL TIMELINE COMPONENT */}
              <VerticalTrackingTimeline
                currentStatus={order.currentStatus}
                statusHistory={order.trackingEvents || order.statusHistory || []}
                courierName={courierName}
                trackingId={awb}
                estimatedDelivery={order.estimatedDelivery}
              />
            </div>

            {/* Ordered Creations Card */}
            <div className="bg-white rounded-3xl border border-tulip-200/80 shadow-soft p-6 sm:p-8">
              <h2 className="font-serif text-xl text-charcoal-900 mb-6">
                Creations in this Order ({order.items.length})
              </h2>

              <div className="divide-y divide-tulip-100">
                {order.items.map((it) => (
                  <div key={it.id} className="py-5 first:pt-0 last:pb-0 flex gap-4 sm:gap-6">
                    <Link
                      href={`/product/${it.slug}`}
                      className="relative w-20 h-28 sm:w-24 sm:h-32 rounded-2xl overflow-hidden bg-tulip-100/40 border border-tulip-200/60 shrink-0 group"
                    >
                      <Image
                        src={it.image}
                        alt={it.productName}
                        fill
                        className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                      />
                    </Link>

                    <div className="flex-1 flex flex-col justify-between py-1">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <Link
                            href={`/product/${it.slug}`}
                            className="font-serif text-lg text-charcoal-900 hover:text-rose-600 transition-colors"
                          >
                            {it.productName}
                          </Link>
                          <span className="font-serif text-lg font-medium text-charcoal-900">
                            {formatINR(it.totalPriceInr)}
                          </span>
                        </div>
                        <div className="mt-1 flex items-center gap-3 text-xs font-sans text-charcoal-500">
                          <span>Size: <strong className="text-charcoal-800">{it.size}</strong></span>
                          <span>•</span>
                          <span>Qty: {it.quantity}</span>
                          <span>•</span>
                          <span>Unit: {formatINR(it.unitPriceInr)}</span>
                        </div>
                      </div>

                      <div className="mt-4 flex items-center gap-3">
                        <Link href={`/product/${it.slug}`}>
                          <span className="text-xs font-sans text-rose-600 hover:underline flex items-center gap-1 font-medium">
                            <span>View Dress Details</span>
                            <ExternalLink className="w-3 h-3" />
                          </span>
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT (5 cols): DELIVERY ADDRESS, PAYMENT, & SUPPORT */}
          <div className="lg:col-span-5 space-y-8">
            {/* Delivery Address Card */}
            <div className="bg-white rounded-3xl border border-tulip-200/80 shadow-soft p-6 sm:p-8">
              <h3 className="font-serif text-lg text-charcoal-900 mb-4 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-rose-500" />
                <span>Shipping Address</span>
              </h3>

              <div className="font-sans text-xs text-charcoal-600 space-y-1">
                <p className="font-semibold text-sm text-charcoal-900">
                  {order.shippingAddress.recipientName}
                </p>
                <p>{order.shippingAddress.addressLine1}</p>
                {order.shippingAddress.addressLine2 && <p>{order.shippingAddress.addressLine2}</p>}
                <p>
                  {order.shippingAddress.city}, {order.shippingAddress.state} –{" "}
                  {order.shippingAddress.postalCode}
                </p>
                <p className="pt-2 text-charcoal-500">
                  Phone: {order.shippingAddress.phone}
                </p>
              </div>
            </div>

            {/* Payment & Invoice Card */}
            <div className="bg-white rounded-3xl border border-tulip-200/80 shadow-soft p-6 sm:p-8">
              <h3 className="font-serif text-lg text-charcoal-900 mb-4 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-rose-500" />
                <span>Payment & Price Breakdown</span>
              </h3>

              <div className="space-y-3 font-sans text-xs pb-4 border-b border-tulip-100">
                <div className="flex justify-between text-charcoal-600">
                  <span>Subtotal</span>
                  <span className="font-medium text-charcoal-900">{formatINR(order.subtotalInr)}</span>
                </div>
                {order.discountInr > 0 && (
                  <div className="flex justify-between text-rose-600">
                    <span>Courtesy Privilege Discount</span>
                    <span>-{formatINR(order.discountInr)}</span>
                  </div>
                )}
                <div className="flex justify-between text-charcoal-600">
                  <span>Insured Express Delivery</span>
                  <span className="text-emerald-700 font-medium">Complimentary</span>
                </div>
                <div className="flex justify-between text-charcoal-600">
                  <span>GST (18% Included)</span>
                  <span>Included</span>
                </div>
              </div>

              <div className="pt-4 flex justify-between items-baseline mb-6">
                <span className="font-serif text-base text-charcoal-900">Total Paid</span>
                <span className="font-serif text-2xl font-bold text-charcoal-900">
                  {formatINR(order.totalInr)}
                </span>
              </div>

              <div className="p-3.5 rounded-2xl bg-blush-50 border border-tulip-200 text-xs font-sans text-charcoal-700">
                <span className="font-semibold block mb-0.5">
                  Payment: {order.paymentMethod === "cod" ? "Cash on Delivery" : "Razorpay Captured"}
                </span>
                {order.razorpayPaymentId && (
                  <span className="text-[11px] font-mono text-charcoal-500 block truncate">
                    ID: {order.razorpayPaymentId}
                  </span>
                )}
              </div>

              <div className="mt-6 pt-4 border-t border-tulip-100 flex items-center justify-between">
                <Link href={`/account/orders/${order.orderNumber}/invoice`}>
                  <Button variant="secondary" size="sm" leftIcon={<FileText className="w-4 h-4" />}>
                    View Tax Invoice
                  </Button>
                </Link>

                <Button
                  variant="primary"
                  size="sm"
                  onClick={handleReorder}
                  leftIcon={<RotateCw className="w-4 h-4" />}
                >
                  Reorder Dresses
                </Button>
              </div>
            </div>

            {/* Studio Support Card */}
            <div className="bg-white rounded-3xl border border-tulip-200/80 shadow-soft p-6 sm:p-8 text-center space-y-4">
              <div className="w-10 h-10 rounded-full bg-tulip-100 text-rose-600 flex items-center justify-center mx-auto">
                <MessageCircle className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-lg text-charcoal-900">
                Need Help with Your Order?
              </h3>
              <p className="font-sans text-xs text-charcoal-500 leading-relaxed">
                Our friendly studio team is available Tuesday to Sunday to assist with custom fit questions, delivery queries, and dress styling.
              </p>
              <Button
                variant="secondary"
                size="sm"
                className="w-full justify-center"
                onClick={() => setIsSupportModalOpen(true)}
              >
                Contact Concierge Support
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* MODAL: CANCEL ORDER */}
      <Modal
        isOpen={isCancelModalOpen}
        onClose={() => setIsCancelModalOpen(false)}
        title={`Cancel Order #${order.orderNumber}`}
      >
        <div className="space-y-4">
          <p className="font-sans text-xs text-charcoal-600 leading-relaxed">
            Cancellations are accepted prior to express courier handoff.
            Please let us know your reason:
          </p>
          <div>
            <label className="block text-xs font-sans font-medium text-charcoal-700 mb-1">
              Cancellation Reason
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
            <Button variant="ghost" size="sm" onClick={() => setIsCancelModalOpen(false)}>
              Keep Order
            </Button>
            <Button
              variant="primary"
              size="sm"
              isLoading={isCancelling}
              onClick={handleCancelOrder}
            >
              Confirm Cancellation
            </Button>
          </div>
        </div>
      </Modal>

      {/* MODAL: RETURN OR BESPOKE EXCHANGE */}
      <Modal
        isOpen={isReturnModalOpen}
        onClose={() => setIsReturnModalOpen(false)}
        title={`Return or Bespoke Exchange - #${order.orderNumber}`}
      >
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
              Select Request Reason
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
              <option value="Occasion date changed">Occasion date changed</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-sans font-medium text-charcoal-700 mb-1">
              Fit Notes or Custom Wishes (Optional)
            </label>
            <textarea
              rows={3}
              value={returnDetails}
              onChange={(e) => setReturnDetails(e.target.value)}
              placeholder="e.g. Hem needs to be raised by 2 inches; waist feels slightly snug."
              className="w-full px-3 py-2 text-xs rounded-xl border border-tulip-300 bg-white focus:outline-none focus:ring-2 focus:ring-rose-400"
            />
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <Button variant="ghost" size="sm" onClick={() => setIsReturnModalOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="primary"
              size="sm"
              isLoading={isSubmittingReturn}
              onClick={handleRequestReturn}
            >
              Submit Request
            </Button>
          </div>
        </div>
      </Modal>

      {/* MODAL: CONTACT STUDIO SUPPORT */}
      <Modal
        isOpen={isSupportModalOpen}
        onClose={() => setIsSupportModalOpen(false)}
        title={`Order Support - Order #${order.orderNumber}`}
      >
        <div className="space-y-4">
          <p className="font-sans text-xs text-charcoal-600 leading-relaxed">
            How would you like to connect with our studio support team regarding Order #{order.orderNumber}?
          </p>

          <div className="space-y-3">
            <a
              href={`https://wa.me/919214517402?text=Hello%20Ramya%20Designs%20Studio!%20I%20need%20assistance%20with%20Order%20%23${order.orderNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-3.5 rounded-2xl bg-rose-50 hover:bg-rose-100 border border-rose-200 transition-colors text-rose-900"
            >
              <MessageCircle className="w-5 h-5 text-rose-600 shrink-0" />
              <div className="text-left font-sans">
                <strong className="text-xs block">Chat on WhatsApp</strong>
                <span className="text-[11px] text-rose-700">Quick reply for sizing, status & changes</span>
              </div>
            </a>

            <a
              href="tel:+919214517402"
              className="flex items-center gap-3 p-3.5 rounded-2xl bg-blush-50 hover:bg-tulip-100/50 border border-tulip-200 transition-colors text-charcoal-900"
            >
              <Phone className="w-5 h-5 text-rose-600 shrink-0" />
              <div className="text-left font-sans">
                <strong className="text-xs block">Call Studio (+91 92145 17402)</strong>
                <span className="text-[11px] text-charcoal-500">Available Tue-Sun 11:00 AM - 7:30 PM</span>
              </div>
            </a>

            <a
              href={`mailto:contact@ramyadesigns.com?subject=Help with Order %23${order.orderNumber}`}
              className="flex items-center gap-3 p-3.5 rounded-2xl bg-blush-50 hover:bg-tulip-100/50 border border-tulip-200 transition-colors text-charcoal-900"
            >
              <Mail className="w-5 h-5 text-rose-600 shrink-0" />
              <div className="text-left font-sans">
                <strong className="text-xs block">Email Studio (contact@ramyadesigns.com)</strong>
                <span className="text-[11px] text-charcoal-500">Written queries answered within 12 hours</span>
              </div>
            </a>
          </div>

          <div className="flex justify-end pt-2">
            <Button variant="ghost" size="sm" onClick={() => setIsSupportModalOpen(false)}>
              Close
            </Button>
          </div>
        </div>
      </Modal>
    </main>
  );
}
