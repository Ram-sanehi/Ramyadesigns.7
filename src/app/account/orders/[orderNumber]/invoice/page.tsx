"use client";

import React, { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { useParams } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { formatINR } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Printer, ArrowLeft, Download, Sparkles, ShieldCheck } from "lucide-react";

export default function OrderInvoicePage() {
  const params = useParams();
  const orderNumber = params.orderNumber as string;
  const { getOrder } = useAuth();
  const order = getOrder(orderNumber);

  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  if (!order) {
    return (
      <main className="min-h-screen pt-32 pb-24 bg-blush-50 px-4 text-center">
        <h1 className="font-serif text-2xl text-charcoal-900 mb-2">Invoice Not Available</h1>
        <p className="font-sans text-xs text-charcoal-600 mb-6">Order #{orderNumber} could not be located.</p>
        <Link href="/account">
          <Button variant="primary">Return to Account</Button>
        </Link>
      </main>
    );
  }

  // Calculate taxes (18% GST breakdown)
  const taxableSubtotal = Math.round(order.totalInr / 1.18);
  const gstTotal = order.totalInr - taxableSubtotal;
  const cgst = Math.round(gstTotal / 2);
  const sgst = gstTotal - cgst;

  return (
    <main className="min-h-screen bg-gray-100/70 py-8 px-4 sm:px-6 print:p-0 print:bg-white text-charcoal-900">
      {/* Top Action Bar (Hidden during Print) */}
      <div className="max-w-4xl mx-auto mb-6 flex items-center justify-between print:hidden">
        <Link
          href={`/account/orders/${order.orderNumber}`}
          className="inline-flex items-center gap-2 font-sans text-xs uppercase tracking-widest text-charcoal-600 hover:text-rose-600"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Order #{order.orderNumber}</span>
        </Link>

        <div className="flex items-center gap-3">
          <Button
            variant="primary"
            size="sm"
            onClick={handlePrint}
            leftIcon={<Printer className="w-4 h-4" />}
          >
            Print / Save as PDF
          </Button>
        </div>
      </div>

      {/* Luxury Invoice Paper Container */}
      <div className="max-w-4xl mx-auto bg-white border border-tulip-200/80 rounded-2xl sm:rounded-3xl shadow-soft p-8 sm:p-14 print:border-none print:shadow-none print:p-8 print:max-w-full">
        {/* Invoice Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start gap-6 pb-8 border-b border-tulip-200">
          <div className="flex items-center gap-4">
            <div className="relative w-16 h-16 rounded-full overflow-hidden border border-tulip-200 shadow-soft bg-white shrink-0">
              <Image
                src="/logo-circle.png"
                alt="Ramya Designs Logo"
                fill
                className="object-cover"
              />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-0.5">
                <span className="font-serif text-3xl sm:text-4xl tracking-wider text-charcoal-900 font-medium uppercase">
                  Ramya Designs
                </span>
              </div>
              <p className="font-sans text-[11px] uppercase tracking-widest text-rose-600 font-semibold mb-1">
                Ramya Designs Studio
              </p>
              <div className="font-sans text-xs text-charcoal-500 leading-relaxed">
                <p>Studio 4, Kala Ghoda Arts Enclave, Mumbai 400001</p>
                <p>GSTIN: 27AABCR1234F1Z8 • contact@ramyadesigns.com</p>
              </div>
            </div>
          </div>

          <div className="sm:text-right">
            <span className="inline-block text-xs uppercase font-sans tracking-widest font-bold px-3 py-1 bg-tulip-100 text-rose-800 rounded-full mb-3">
              Tax Invoice
            </span>
            <div className="font-sans text-xs text-charcoal-600 space-y-1">
              <p>
                <strong className="text-charcoal-900">Invoice No:</strong> INV-{order.orderNumber}
              </p>
              <p>
                <strong className="text-charcoal-900">Date:</strong>{" "}
                {new Date(order.createdAt).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </p>
              <p>
                <strong className="text-charcoal-900">Order Ref:</strong> #{order.orderNumber}
              </p>
              <p>
                <strong className="text-charcoal-900">Payment:</strong>{" "}
                {order.paymentMethod === "cod" ? "Cash on Delivery" : "Prepaid (Razorpay)"}
              </p>
            </div>
          </div>
        </div>

        {/* Bill To & Ship To Details */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 py-8 border-b border-tulip-100">
          <div>
            <span className="text-[11px] font-sans uppercase tracking-widest font-semibold text-rose-600 block mb-2">
              Billed & Shipped To
            </span>
            <div className="font-sans text-xs text-charcoal-700 leading-relaxed">
              <p className="font-semibold text-sm text-charcoal-900">
                {order.shippingAddress.recipientName}
              </p>
              <p>{order.shippingAddress.addressLine1}</p>
              {order.shippingAddress.addressLine2 && <p>{order.shippingAddress.addressLine2}</p>}
              <p>
                {order.shippingAddress.city}, {order.shippingAddress.state} –{" "}
                {order.shippingAddress.postalCode}
              </p>
              <p className="text-charcoal-500 mt-1">Phone: {order.shippingAddress.phone}</p>
            </div>
          </div>

          <div className="sm:text-right">
            <span className="text-[11px] font-sans uppercase tracking-widest font-semibold text-rose-600 block mb-2">
              Delivery Logistics
            </span>
            <div className="font-sans text-xs text-charcoal-700 leading-relaxed">
              <p>
                <strong className="text-charcoal-900">Carrier:</strong>{" "}
                {order.courierName || order.trackingCarrier || "Blue Dart Express Air"}
              </p>
              <p>
                <strong className="text-charcoal-900">Airway Bill (AWB):</strong>{" "}
                {order.trackingId || order.trackingNumber || "Assigned upon dispatch"}
              </p>
              <p>
                <strong className="text-charcoal-900">Place of Supply:</strong> {order.shippingAddress.state} (India)
              </p>
            </div>
          </div>
        </div>

        {/* Itemized Table */}
        <div className="py-8 overflow-x-auto">
          <table className="w-full min-w-[520px] sm:min-w-0 text-left font-sans text-xs">
            <thead>
              <tr className="border-b border-tulip-200 text-charcoal-500 uppercase tracking-wider text-[10px]">
                <th className="py-3 font-semibold">Item & Craft Description</th>
                <th className="py-3 font-semibold text-center">Size</th>
                <th className="py-3 font-semibold text-center">Qty</th>
                <th className="py-3 font-semibold text-right">Unit Rate (₹)</th>
                <th className="py-3 font-semibold text-right">Net Amount (₹)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-tulip-100">
              {order.items.map((it, idx) => (
                <tr key={it.id || idx}>
                  <td className="py-4 pr-4">
                    <span className="font-serif text-sm font-medium text-charcoal-900 block">
                      {it.productName}
                    </span>
                    <span className="text-[11px] text-charcoal-500">
                      Handcrafted made-to-measure dress
                    </span>
                  </td>
                  <td className="py-4 text-center font-medium text-charcoal-800">{it.size}</td>
                  <td className="py-4 text-center text-charcoal-700">{it.quantity}</td>
                  <td className="py-4 text-right text-charcoal-700">{formatINR(it.unitPriceInr)}</td>
                  <td className="py-4 text-right font-medium text-charcoal-900">
                    {formatINR(it.totalPriceInr)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Financial Summary */}
        <div className="border-t border-tulip-200 pt-6 flex flex-col sm:flex-row justify-between gap-8">
          {/* Authenticity Certificate Note */}
          <div className="max-w-sm">
            <div className="flex items-center gap-2 text-rose-700 font-serif text-sm font-medium mb-1.5">
              <ShieldCheck className="w-4 h-4 text-rose-500" />
              <span>Studio Craftsmanship Authenticity</span>
            </div>
            <p className="font-sans text-[11px] text-charcoal-500 leading-relaxed">
              Every creation is patterned, sewn, and quality-inspected by master artisans in our Mumbai studio.
              All fabrics are guaranteed pure silks and heritage natural textiles.
            </p>
          </div>

          {/* Totals Calculation */}
          <div className="w-full sm:w-72 font-sans text-xs space-y-2.5">
            <div className="flex justify-between text-charcoal-600">
              <span>Gross Total:</span>
              <span className="font-medium text-charcoal-900">{formatINR(order.subtotalInr)}</span>
            </div>
            {order.discountInr > 0 && (
              <div className="flex justify-between text-rose-600">
                <span>Courtesy Privilege Discount:</span>
                <span>-{formatINR(order.discountInr)}</span>
              </div>
            )}
            <div className="flex justify-between text-charcoal-600">
              <span>CGST (9%):</span>
              <span>{formatINR(cgst)}</span>
            </div>
            <div className="flex justify-between text-charcoal-600">
              <span>SGST (9%):</span>
              <span>{formatINR(sgst)}</span>
            </div>
            <div className="flex justify-between text-charcoal-600">
              <span>Insured Luxury Delivery:</span>
              <span className="text-emerald-700 font-medium">Complimentary</span>
            </div>

            <div className="border-t border-tulip-200 pt-3 flex justify-between items-baseline">
              <span className="font-serif text-base font-bold text-charcoal-900">Grand Total:</span>
              <span className="font-serif text-2xl font-bold text-rose-700">
                {formatINR(order.totalInr)}
              </span>
            </div>
          </div>
        </div>

        {/* Footer Note */}
        <div className="mt-12 pt-8 border-t border-tulip-100 text-center font-sans text-[11px] text-charcoal-400">
          <p className="font-serif italic text-charcoal-600 mb-1">
            "Designed with love. Worn with grace."
          </p>
          <p>This is a computer-generated luxury tax invoice. No signature required.</p>
        </div>
      </div>
    </main>
  );
}
