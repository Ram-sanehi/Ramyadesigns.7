"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useAuth } from "@/context/AuthContext";
import { formatINR } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Modal } from "@/components/ui/Modal";
import { useToast } from "@/components/ui/Toast";
import {
  Search,
  Filter,
  Package,
  Truck,
  Scissors,
  CheckCircle2,
  FileText,
  ExternalLink,
  ChevronDown,
  Sparkles,
  MapPin,
  Clock,
  RotateCcw,
  Eye,
  AlertCircle,
  CreditCard,
  DollarSign,
  Phone,
  Mail,
  ShieldCheck,
  Send,
} from "lucide-react";
import { OrderStatus, Order, OrderStatusHistory } from "@/types";

const STATUS_OPTIONS: { value: OrderStatus; label: string }[] = [
  { value: "placed", label: "1. Placed / Reserved" },
  { value: "confirmed", label: "2. Confirmed & Assigned" },
  { value: "in_stitching_preparing", label: "3. In Stitching / Preparing" },
  { value: "quality_check", label: "4. Quality Inspection" },
  { value: "shipped", label: "5. Shipped (In Transit)" },
  { value: "out_for_delivery", label: "6. Out for Delivery" },
  { value: "delivered", label: "7. Delivered & Signed" },
  { value: "cancelled", label: "Cancelled" },
  { value: "return_requested", label: "Return / Exchange Requested" },
  { value: "returned", label: "Returned to Studio" },
  { value: "refunded", label: "Refunded via Gateway" },
];

const CARRIER_PRESETS = [
  "Blue Dart Express Air",
  "Delhivery Luxury Surface",
  "DTDC Premier Express",
  "DHL Express Worldwide",
];

export default function AdminOrdersPage() {
  const { orders, updateOrderStatus } = useAuth();
  const { toast } = useToast();

  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  // View Details Modal State
  const [inspectingOrder, setInspectingOrder] = useState<Order | null>(null);

  // Courier Assignment Modal State
  const [courierModalOrder, setCourierModalOrder] = useState<Order | null>(null);
  const [carrierInput, setCarrierInput] = useState("Blue Dart Express Air");
  const [awbInput, setAwbInput] = useState("");

  // Refund Modal State
  const [refundingOrder, setRefundingOrder] = useState<Order | null>(null);
  const [refundAmount, setRefundAmount] = useState<number>(0);
  const [refundReason, setRefundReason] = useState("Satisfied Return Inspection - Approved for Full Gateway Reversal");

  // Filter orders
  const filteredOrders = orders.filter((ord) => {
    const matchesSearch =
      ord.orderNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ord.shippingAddress?.recipientName
        ?.toLowerCase()
        .includes(searchQuery.toLowerCase()) ||
      ord.shippingAddress?.phone?.includes(searchQuery) ||
      ord.shippingAddress?.city?.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus =
      statusFilter === "all" ||
      ord.currentStatus === statusFilter ||
      (statusFilter === "returns" &&
        (ord.currentStatus === "return_requested" ||
          ord.currentStatus === "returned" ||
          ord.currentStatus === "refunded"));

    return matchesSearch && matchesStatus;
  });

  const handleStatusChange = async (orderNumber: string, newStatus: OrderStatus) => {
    await updateOrderStatus(orderNumber, newStatus);
    toast({
      title: "Order Phase Advanced",
      message: `Order #${orderNumber} transitioned to "${newStatus.replace(/_/g, " ")}" & customer notified via Email & WhatsApp.`,
      type: "success",
    });
  };

  const handleOpenCourierModal = (order: Order) => {
    setCourierModalOrder(order);
    setCarrierInput(order.courierName || order.trackingCarrier || "Blue Dart Express Air");
    setAwbInput(order.trackingId || order.trackingNumber || `BDE-${Math.floor(10000000 + Math.random() * 90000000)}`);
  };

  const handleSaveCourier = async () => {
    if (!courierModalOrder) return;
    const trackingUrl = `https://www.bluedart.com/tracking?awb=${awbInput}`;
    await updateOrderStatus(
      courierModalOrder.orderNumber,
      courierModalOrder.currentStatus,
      carrierInput,
      awbInput,
      trackingUrl
    );
    toast({
      title: "Courier Assigned & Notified",
      message: `Carrier ${carrierInput} (AWB: ${awbInput}) saved. Tracking link dispatched to customer.`,
      type: "success",
    });
    setCourierModalOrder(null);
  };

  const handleOpenRefundModal = (order: Order) => {
    setRefundingOrder(order);
    setRefundAmount(order.totalInr);
  };

  const handleProcessRefund = async () => {
    if (!refundingOrder) return;
    await updateOrderStatus(refundingOrder.orderNumber, "refunded");
    toast({
      title: "Refund Processed",
      message: `Refund of ${formatINR(refundAmount)} recorded for #${refundingOrder.orderNumber}. Gateway reversal receipt dispatched.`,
      type: "success",
    });
    setRefundingOrder(null);
  };

  const getStatusBadge = (status: OrderStatus) => {
    switch (status) {
      case "placed":
      case "confirmed":
        return (
          <span className="text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-tulip-100 text-rose-700 font-semibold border border-tulip-200">
            Placed
          </span>
        );
      case "in_stitching_preparing":
        return (
          <span className="text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-rose-50 text-rose-600 font-semibold border border-rose-200">
            In Stitching
          </span>
        );
      case "quality_check":
        return (
          <span className="text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-amber-50 text-amber-800 font-semibold border border-amber-200">
            Inspection
          </span>
        );
      case "shipped":
      case "out_for_delivery":
        return (
          <span className="text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 font-semibold border border-blue-200">
            In Transit
          </span>
        );
      case "delivered":
        return (
          <span className="text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 font-semibold border border-emerald-200">
            Delivered
          </span>
        );
      case "cancelled":
        return (
          <span className="text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-gray-100 text-charcoal-400 font-semibold">
            Cancelled
          </span>
        );
      case "return_requested":
        return (
          <span className="text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-purple-100 text-purple-700 font-semibold border border-purple-200">
            Return Req.
          </span>
        );
      case "returned":
        return (
          <span className="text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-purple-50 text-purple-800 font-semibold border border-purple-200">
            Returned to Studio
          </span>
        );
      case "refunded":
        return (
          <span className="text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-rose-100 text-rose-800 font-semibold border border-rose-200">
            Refunded
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl text-charcoal-900 font-medium">
            Order Fulfilment Console
          </h1>
          <p className="font-sans text-xs text-charcoal-500 mt-1">
            Dispatch bespoke dresses, update real-time tailoring phases, assign express couriers, and manage returns & refunds.
          </p>
        </div>
      </div>

      {/* Search & Filter Toolbar */}
      <div className="bg-white rounded-3xl border border-tulip-200/80 shadow-soft p-4 sm:p-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-charcoal-400" />
          <input
            type="text"
            placeholder="Search by #order, customer name, phone, city..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-xs font-sans rounded-xl border border-tulip-200 bg-white focus:outline-none focus:ring-2 focus:ring-rose-400"
          />
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-1 md:pb-0 font-sans text-xs">
          {[
            { id: "all", label: "All Orders" },
            { id: "placed", label: "Placed" },
            { id: "in_stitching_preparing", label: "In Stitching" },
            { id: "quality_check", label: "Inspection" },
            { id: "shipped", label: "In Transit" },
            { id: "delivered", label: "Delivered" },
            { id: "returns", label: "Returns & Refunds" },
            { id: "cancelled", label: "Cancelled" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setStatusFilter(tab.id)}
              className={`px-3 py-1.5 rounded-full text-xs font-sans whitespace-nowrap transition-colors ${
                statusFilter === tab.id
                  ? "bg-rose-500 text-white font-medium shadow-xs"
                  : "bg-gray-100 text-charcoal-600 hover:bg-tulip-100/60"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Orders Fulfilment Table */}
      <div className="bg-white rounded-3xl border border-tulip-200/80 shadow-soft overflow-hidden">
        {filteredOrders.length === 0 ? (
          <div className="p-16 text-center">
            <Package className="w-12 h-12 text-rose-300 mx-auto mb-3" />
            <h3 className="font-serif text-xl text-charcoal-900 mb-1">No Orders Found</h3>
            <p className="font-sans text-xs text-charcoal-500">
              No orders matched your current search or filter query.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left font-sans text-xs">
              <thead className="bg-blush-50/70 border-b border-tulip-100 text-charcoal-500 uppercase text-[10px] tracking-wider">
                <tr>
                  <th className="py-3.5 px-6 font-semibold">Order #</th>
                  <th className="py-3.5 px-4 font-semibold">Customer & Destination</th>
                  <th className="py-3.5 px-4 font-semibold">Items</th>
                  <th className="py-3.5 px-4 font-semibold">Total</th>
                  <th className="py-3.5 px-4 font-semibold">Current Phase</th>
                  <th className="py-3.5 px-4 font-semibold">Advance Lifecycle</th>
                  <th className="py-3.5 px-6 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-tulip-100/60">
                {filteredOrders.map((ord) => {
                  const isReturnRequested = ord.currentStatus === "return_requested";
                  const isReturned = ord.currentStatus === "returned";

                  return (
                    <tr key={ord.id} className="hover:bg-blush-50/40 transition-colors">
                      {/* Order Number & Date */}
                      <td className="py-4 px-6 font-medium text-charcoal-900">
                        <button
                          onClick={() => setInspectingOrder(ord)}
                          className="hover:text-rose-600 transition-colors font-mono font-bold block text-left"
                        >
                          #{ord.orderNumber}
                        </button>
                        <span className="block text-[10px] text-charcoal-400 font-sans mt-0.5">
                          {new Date(ord.createdAt).toLocaleDateString("en-IN", {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          })}
                        </span>
                      </td>

                      {/* Customer & Destination */}
                      <td className="py-4 px-4 text-charcoal-700">
                        <span className="font-medium text-charcoal-900 block">
                          {ord.shippingAddress?.recipientName || "Valued Customer"}
                        </span>
                        <div className="flex items-center gap-1 text-[11px] text-charcoal-500">
                          <MapPin className="w-3 h-3 text-rose-500 shrink-0" />
                          <span>
                            {ord.shippingAddress?.city}, {ord.shippingAddress?.state}
                          </span>
                        </div>
                      </td>

                      {/* Items Preview */}
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-1.5">
                          {ord.items.slice(0, 2).map((item, idx) => (
                            <div
                              key={idx}
                              className="relative w-8 h-10 rounded-lg overflow-hidden bg-tulip-100 shrink-0 border border-tulip-200"
                              title={`${item.productName} (Size: ${item.size})`}
                            >
                              <Image
                                src={item.image}
                                alt={item.productName}
                                fill
                                className="object-cover"
                              />
                            </div>
                          ))}
                          {ord.items.length > 2 && (
                            <span className="text-[10px] text-charcoal-500 font-medium">
                              +{ord.items.length - 2}
                            </span>
                          )}
                        </div>
                      </td>

                      {/* Amount & Payment Status */}
                      <td className="py-4 px-4">
                        <span className="font-medium text-charcoal-900 block">
                          {formatINR(ord.totalInr)}
                        </span>
                        <span className="text-[10px] text-emerald-700 font-medium uppercase tracking-wider block">
                          {ord.paymentStatus === "refunded" ? "Refunded" : "Paid (Razorpay)"}
                        </span>
                      </td>

                      {/* Status Badge */}
                      <td className="py-4 px-4">{getStatusBadge(ord.currentStatus)}</td>

                      {/* Advance Status Dropdown */}
                      <td className="py-4 px-4">
                        <select
                          value={ord.currentStatus}
                          onChange={(e) =>
                            handleStatusChange(ord.orderNumber, e.target.value as OrderStatus)
                          }
                          className="px-2.5 py-1.5 rounded-xl border border-tulip-200 bg-white text-xs font-sans text-charcoal-800 focus:outline-none focus:ring-2 focus:ring-rose-400"
                        >
                          {STATUS_OPTIONS.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                              {opt.label}
                            </option>
                          ))}
                        </select>
                      </td>

                      {/* Actions */}
                      <td className="py-4 px-6 text-right">
                        <div className="flex items-center justify-end gap-2">
                          {/* Inspect Details */}
                          <button
                            onClick={() => setInspectingOrder(ord)}
                            className="p-1.5 text-charcoal-600 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                            title="Inspect Order Details"
                          >
                            <Eye className="w-4 h-4" />
                          </button>

                          {/* Courier Assignment */}
                          <button
                            onClick={() => handleOpenCourierModal(ord)}
                            className="p-1.5 text-charcoal-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                            title="Assign Courier & Tracking ID"
                          >
                            <Truck className="w-4 h-4" />
                          </button>

                          {/* Handle Returns & Refunds */}
                          {(isReturnRequested || isReturned) && (
                            <Button
                              variant="secondary"
                              size="sm"
                              onClick={() => handleOpenRefundModal(ord)}
                              className="text-[10px] py-1 px-2 text-rose-700 border-rose-300 bg-rose-50 hover:bg-rose-100"
                              leftIcon={<RotateCcw className="w-3 h-3" />}
                            >
                              Process Refund
                            </Button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* VIEW ORDER DETAILS MODAL */}
      <Modal
        isOpen={Boolean(inspectingOrder)}
        onClose={() => setInspectingOrder(null)}
        title={`Order Dossier #${inspectingOrder?.orderNumber}`}
        size="lg"
      >
        {inspectingOrder && (
          <div className="space-y-6 font-sans text-xs">
            {/* Top Overview Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3 rounded-2xl bg-blush-50 border border-tulip-200">
                <span className="text-[10px] uppercase tracking-wider text-charcoal-400 font-semibold block mb-1">
                  Placed On
                </span>
                <span className="text-xs font-medium text-charcoal-800">
                  {new Date(inspectingOrder.createdAt).toLocaleString("en-IN", {
                    dateStyle: "medium",
                    timeStyle: "short",
                  })}
                </span>
              </div>

              <div className="p-3 rounded-2xl bg-blush-50 border border-tulip-200">
                <span className="text-[10px] uppercase tracking-wider text-charcoal-400 font-semibold block mb-1">
                  Payment Status
                </span>
                <span className="text-xs font-medium text-emerald-800 flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  {inspectingOrder.paymentStatus?.toUpperCase()} (Razorpay)
                </span>
              </div>

              <div className="p-3 rounded-2xl bg-blush-50 border border-tulip-200">
                <span className="text-[10px] uppercase tracking-wider text-charcoal-400 font-semibold block mb-1">
                  Courier Tracking
                </span>
                <span className="text-xs font-medium text-charcoal-800 truncate block">
                  {inspectingOrder.courierName || "Not yet assigned"}
                </span>
              </div>
            </div>

            {/* Garments Ordered */}
            <div>
              <h4 className="font-serif text-sm font-medium text-charcoal-900 mb-3">
                Tailored Creactions ({inspectingOrder.items.length})
              </h4>
              <div className="space-y-2.5">
                {inspectingOrder.items.map((it) => (
                  <div
                    key={it.id}
                    className="p-3 rounded-2xl bg-white border border-tulip-100 flex items-center justify-between gap-3 shadow-xs"
                  >
                    <div className="flex items-center gap-3">
                      <div className="relative w-12 h-16 rounded-xl overflow-hidden bg-tulip-100 shrink-0 border border-tulip-200">
                        <Image src={it.image} alt={it.productName} fill className="object-cover" />
                      </div>
                      <div>
                        <span className="font-serif text-sm text-charcoal-900 font-medium block">
                          {it.productName}
                        </span>
                        <div className="flex items-center gap-2 text-[11px] text-charcoal-500 mt-0.5">
                          <span>Size: <strong className="text-rose-700">{it.size}</strong></span>
                          <span>•</span>
                          <span>Qty: {it.quantity}</span>
                        </div>
                        {it.customMeasurements && (
                          <span className="text-[10px] text-amber-700 bg-amber-50 px-2 py-0.5 rounded mt-1 inline-block">
                            Custom Fitted: Bust {it.customMeasurements.bust}", Waist {it.customMeasurements.waist}", Hips {it.customMeasurements.hips}"
                          </span>
                        )}
                      </div>
                    </div>
                    <span className="font-medium text-charcoal-900">
                      {formatINR(it.totalPriceInr || it.unitPriceInr * it.quantity)}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Shipping Address & Pricing Breakdown */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-blush-50/70 border border-tulip-200">
                <span className="text-[10px] uppercase tracking-wider text-charcoal-500 font-semibold block mb-2">
                  Delivery Destination
                </span>
                <span className="font-serif text-sm font-medium text-charcoal-900 block mb-1">
                  {inspectingOrder.shippingAddress?.recipientName}
                </span>
                <p className="text-charcoal-600 text-xs leading-relaxed">
                  {inspectingOrder.shippingAddress?.addressLine1}
                  {inspectingOrder.shippingAddress?.addressLine2 && `, ${inspectingOrder.shippingAddress?.addressLine2}`}
                  <br />
                  {inspectingOrder.shippingAddress?.city}, {inspectingOrder.shippingAddress?.state} - {inspectingOrder.shippingAddress?.postalCode}
                  <br />
                  Phone: {inspectingOrder.shippingAddress?.phone}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-blush-50/70 border border-tulip-200 space-y-1.5">
                <span className="text-[10px] uppercase tracking-wider text-charcoal-500 font-semibold block mb-2">
                  Financial Settlement
                </span>
                <div className="flex justify-between text-charcoal-600">
                  <span>Subtotal</span>
                  <span>{formatINR(inspectingOrder.subtotalInr)}</span>
                </div>
                {inspectingOrder.discountInr > 0 && (
                  <div className="flex justify-between text-emerald-700">
                    <span>Privilege Savings</span>
                    <span>-{formatINR(inspectingOrder.discountInr)}</span>
                  </div>
                )}
                <div className="flex justify-between text-charcoal-600">
                  <span>White-Glove Shipping</span>
                  <span>{inspectingOrder.shippingFeeInr === 0 ? "Complimentary" : formatINR(inspectingOrder.shippingFeeInr)}</span>
                </div>
                <div className="flex justify-between font-bold text-charcoal-900 pt-2 border-t border-tulip-200 text-sm">
                  <span>Total Settled</span>
                  <span>{formatINR(inspectingOrder.totalInr)}</span>
                </div>
              </div>
            </div>

            {/* Status History Rail */}
            <div>
              <span className="text-[10px] uppercase tracking-wider text-charcoal-500 font-semibold block mb-2">
                Studio Milestones Log
              </span>
              <div className="p-4 rounded-2xl bg-white border border-tulip-200 max-h-40 overflow-y-auto space-y-2">
                {(inspectingOrder.trackingEvents || inspectingOrder.statusHistory || []).map((evt, idx) => (
                  <div key={idx} className="flex items-start justify-between text-[11px] pb-2 border-b border-tulip-50 last:border-0 last:pb-0">
                    <div>
                      <span className="font-semibold text-charcoal-800">{evt.title}</span>
                      <span className="text-charcoal-500 block">{evt.description}</span>
                    </div>
                    <span className="text-charcoal-400 font-mono text-[10px]">
                      {new Date(evt.timestamp || evt.createdAt || "").toLocaleDateString("en-IN", {
                        month: "short",
                        day: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-tulip-100">
              <Link
                href={`/account/orders/${inspectingOrder.orderNumber}`}
                target="_blank"
                className="text-xs text-rose-600 hover:underline flex items-center gap-1 font-medium"
              >
                <span>Open Customer View</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </Link>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setInspectingOrder(null)}
              >
                Close Details
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* COURIER & TRACKING ASSIGNMENT MODAL */}
      <Modal
        isOpen={Boolean(courierModalOrder)}
        onClose={() => setCourierModalOrder(null)}
        title="Assign Courier & Tracking ID"
      >
        <div className="space-y-4 font-sans text-xs">
          <p className="text-charcoal-600">
            Assign the express logistics carrier and AWB tracking number for Order{" "}
            <strong>#{courierModalOrder?.orderNumber}</strong>. Saving this will instantly update the customer's vertical tracking timeline and dispatch notifications.
          </p>

          <div>
            <label className="block text-[11px] uppercase tracking-wider text-charcoal-600 font-semibold mb-1">
              Carrier Partner
            </label>
            <select
              value={carrierInput}
              onChange={(e) => setCarrierInput(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-tulip-200 bg-white text-xs font-sans focus:outline-none focus:ring-2 focus:ring-rose-400 mb-2"
            >
              {CARRIER_PRESETS.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            <Input
              type="text"
              value={carrierInput}
              onChange={(e) => setCarrierInput(e.target.value)}
              placeholder="Or enter custom carrier name"
            />
          </div>

          <div>
            <label className="block text-[11px] uppercase tracking-wider text-charcoal-600 font-semibold mb-1">
              AWB / Airway Bill Tracking Number *
            </label>
            <Input
              type="text"
              value={awbInput}
              onChange={(e) => setAwbInput(e.target.value)}
              placeholder="e.g. BDE-84920194"
              required
            />
          </div>

          <div className="pt-4 border-t border-tulip-100 flex items-center justify-end gap-3">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setCourierModalOrder(null)}
            >
              Cancel
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={handleSaveCourier}
              leftIcon={<Send className="w-3.5 h-3.5" />}
            >
              Save & Dispatch Tracking
            </Button>
          </div>
        </div>
      </Modal>

      {/* PROCESS REFUND MODAL */}
      <Modal
        isOpen={Boolean(refundingOrder)}
        onClose={() => setRefundingOrder(null)}
        title="Process Return & Gateway Refund"
      >
        <div className="space-y-4 font-sans text-xs">
          <div className="p-3 rounded-2xl bg-rose-50 border border-rose-200 text-rose-900">
            <span className="font-semibold block mb-0.5">
              Confirming Refund for Order #{refundingOrder?.orderNumber}
            </span>
            <span className="text-[11px] text-rose-700">
              Customer requested return for: "{refundingOrder?.returnReason || "Size & fit preference"}"
            </span>
          </div>

          <div>
            <label className="block text-[11px] uppercase tracking-wider text-charcoal-600 font-semibold mb-1">
              Refund Amount (₹)
            </label>
            <Input
              type="number"
              max={refundingOrder?.totalInr || 0}
              value={refundAmount}
              onChange={(e) => setRefundAmount(Number(e.target.value))}
            />
          </div>

          <div>
            <label className="block text-[11px] uppercase tracking-wider text-charcoal-600 font-semibold mb-1">
              Studio Settlement Notes
            </label>
            <textarea
              rows={2}
              value={refundReason}
              onChange={(e) => setRefundReason(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-tulip-200 bg-white text-xs font-sans focus:outline-none focus:ring-2 focus:ring-rose-400"
            />
          </div>

          <div className="pt-4 border-t border-tulip-100 flex items-center justify-end gap-3">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setRefundingOrder(null)}
            >
              Cancel
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={handleProcessRefund}
              className="bg-rose-700 hover:bg-rose-800 text-white"
              leftIcon={<RotateCcw className="w-3.5 h-3.5" />}
            >
              Authorize & Issue Refund
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
