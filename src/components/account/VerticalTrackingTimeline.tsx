"use client";

import React from "react";
import {
  Check,
  Clock,
  Sparkles,
  Scissors,
  Truck,
  CheckCircle2,
  AlertTriangle,
  RotateCcw,
  MapPin,
  Package,
} from "lucide-react";
import { OrderStatus, OrderStatusHistory } from "@/types";
import { ALTERATIONS_COPY } from "@/config/content";

interface VerticalTrackingTimelineProps {
  currentStatus: OrderStatus;
  statusHistory?: OrderStatusHistory[];
  courierName?: string;
  trackingId?: string;
  estimatedDelivery?: string;
}

interface StageDefinition {
  key: OrderStatus;
  label: string;
  subtitle: string;
  defaultNote: string;
}

const STANDARD_STAGES: StageDefinition[] = [
  {
    key: "placed",
    label: "Order Placed",
    subtitle: "Reserved & Production Scheduled",
    defaultNote: "Payment authorized and order forwarded to our Mumbai head cutter.",
  },
  {
    key: "confirmed",
    label: "Confirmed",
    subtitle: "Fabric Inspected & Patterns Drafted",
    defaultNote: "Pure mulberry silk inspected for thread density and alignment.",
  },
  {
    key: "in_stitching_preparing",
    label: "In Stitching / Preparing",
    subtitle: "Artisanal Hand-Pleating & Corsetry",
    defaultNote: "Master artisans sculpting interior boning and hand-embroidering zari motifs.",
  },
  {
    key: "quality_check",
    label: "Quality Check",
    subtitle: "18-Point Drape & Seam Inspection",
    defaultNote: "Hand-finishing check under daylight spectrum lamps.",
  },
  {
    key: "shipped",
    label: "Shipped",
    subtitle: "Sealed in Keepsake Packaging",
    defaultNote: "Handed over to insured express courier partner.",
  },
  {
    key: "out_for_delivery",
    label: "Out for Delivery",
    subtitle: "Couriers En Route",
    defaultNote: "Delivery van dispatched for doorstep delivery.",
  },
  {
    key: "delivered",
    label: "Delivered",
    subtitle: "Completed & Received",
    defaultNote: `Signed by recipient. ${ALTERATIONS_COPY}`,
  },
];

export const VerticalTrackingTimeline: React.FC<VerticalTrackingTimelineProps> = ({
  currentStatus,
  statusHistory = [],
  courierName,
  trackingId,
  estimatedDelivery,
}) => {
  // Normalize tailoring alias
  const normalizedStatus =
    currentStatus === "tailoring_in_progress"
      ? "in_stitching_preparing"
      : currentStatus;

  // Determine standard stage index
  const stageKeys = STANDARD_STAGES.map((s) => s.key);
  const currentStageIndex = stageKeys.indexOf(normalizedStatus as any);

  const isCancelled = normalizedStatus === "cancelled";
  const isReturnRequested = normalizedStatus === "return_requested";
  const isReturned = normalizedStatus === "returned";
  const isRefunded = normalizedStatus === "refunded";

  const getHistoryItem = (statusKey: OrderStatus) => {
    return statusHistory.find(
      (h) =>
        h.status === statusKey ||
        (statusKey === "in_stitching_preparing" &&
          h.status === "tailoring_in_progress")
    );
  };

  return (
    <div className="relative pl-6 sm:pl-8">
      {/* Background connecting vertical line */}
      <div className="absolute left-[15px] sm:left-[19px] top-3 bottom-6 w-0.5 bg-tulip-200" />

      <div className="space-y-8">
        {STANDARD_STAGES.map((stage, idx) => {
          const isPassed = !isCancelled && currentStageIndex > idx;
          const isCurrent = !isCancelled && currentStageIndex === idx;
          const isPending = isCancelled || currentStageIndex < idx;

          const historyItem = getHistoryItem(stage.key);

          return (
            <div key={stage.key} className="relative flex items-start gap-4 sm:gap-6 group">
              {/* Dot / Indicator on vertical line */}
              <div className="relative z-10 shrink-0">
                {isPassed ? (
                  <div className="w-8 h-8 rounded-full bg-rose-500 text-white flex items-center justify-center shadow-soft">
                    <Check className="w-4 h-4 stroke-[2.5]" />
                  </div>
                ) : isCurrent ? (
                  <div className="relative w-8 h-8 rounded-full bg-rose-500 text-white flex items-center justify-center ring-4 ring-rose-100 shadow-md animate-pulse">
                    <Sparkles className="w-4 h-4" />
                  </div>
                ) : (
                  <div className="w-8 h-8 rounded-full bg-white border-2 border-tulip-200 text-charcoal-300 flex items-center justify-center font-sans text-xs font-semibold">
                    {idx + 1}
                  </div>
                )}
              </div>

              {/* Stage Content */}
              <div className="flex-1 pt-0.5">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <div className="flex items-center gap-2">
                    <h4
                      className={`font-serif text-base sm:text-lg ${
                        isCurrent
                          ? "text-rose-700 font-semibold"
                          : isPassed
                          ? "text-charcoal-900 font-medium"
                          : "text-charcoal-400 font-normal"
                      }`}
                    >
                      {stage.label}
                    </h4>

                    {isCurrent && (
                      <span className="text-[10px] font-sans uppercase tracking-widest px-2 py-0.5 rounded-full bg-rose-100 text-rose-800 font-bold">
                        Current Phase
                      </span>
                    )}
                  </div>

                  {/* Timestamp if available */}
                  {historyItem && (
                    <span className="font-sans text-xs text-charcoal-500">
                      {new Date(
                        (historyItem as any).timestamp || historyItem.createdAt
                      ).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  )}
                </div>

                <p
                  className={`font-sans text-xs mt-0.5 ${
                    isPending ? "text-charcoal-400" : "text-charcoal-600"
                  }`}
                >
                  {historyItem?.description || stage.defaultNote}
                </p>

                {/* Location indicator */}
                {(isPassed || isCurrent) && (
                  <div className="mt-2 flex items-center gap-1.5 text-[11px] font-sans text-rose-800/80">
                    <MapPin className="w-3.5 h-3.5 text-rose-500" />
                    <span>
                      {historyItem?.location || "Ramya Studio, Kala Ghoda, Mumbai"}
                    </span>
                  </div>
                )}
              </div>
            </div>
          );
        })}

        {/* CANCELLED BRANCH */}
        {isCancelled && (
          <div className="relative flex items-start gap-4 sm:gap-6 pt-2">
            <div className="relative z-10 shrink-0">
              <div className="w-8 h-8 rounded-full bg-charcoal-800 text-white flex items-center justify-center">
                <AlertTriangle className="w-4 h-4" />
              </div>
            </div>
            <div className="flex-1 pt-0.5">
              <h4 className="font-serif text-base text-charcoal-900 font-semibold">
                Order Cancelled
              </h4>
              <p className="font-sans text-xs text-charcoal-600 mt-0.5">
                The order was stopped before dispatch. Refund has been initiated to your original payment method.
              </p>
            </div>
          </div>
        )}

        {/* RETURN / ALTERATION BRANCH */}
        {(isReturnRequested || isReturned || isRefunded) && (
          <div className="relative flex items-start gap-4 sm:gap-6 pt-2">
            <div className="relative z-10 shrink-0">
              <div className="w-8 h-8 rounded-full bg-purple-600 text-white flex items-center justify-center">
                <RotateCcw className="w-4 h-4" />
              </div>
            </div>
            <div className="flex-1 pt-0.5">
              <div className="flex items-center gap-2">
                <h4 className="font-serif text-base text-purple-900 font-semibold">
                  {isRefunded
                    ? "Refund Completed"
                    : isReturned
                    ? "Garment Received at Studio"
                    : "Return & Alteration Requested"}
                </h4>
                <span className="text-[10px] font-sans uppercase tracking-widest px-2 py-0.5 rounded-full bg-purple-100 text-purple-800 font-bold">
                  Active Request
                </span>
              </div>
              <p className="font-sans text-xs text-purple-800 mt-0.5">
                {isRefunded
                  ? "Refund processed via Razorpay to original payment method."
                  : isReturned
                  ? "Garment under inspection for fit alterations or refund."
                  : "Doorstep pickup scheduled with courier partner."}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
