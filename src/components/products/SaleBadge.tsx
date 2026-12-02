import React from "react";
import { getDiscountPercentage, cn } from "@/lib/utils";
import { isComingSoon } from "@/lib/site-mode";

export interface SaleBadgeProps {
  basePriceInr: number;
  discountedPriceInr?: number;
  className?: string;
}

/**
 * Small inline sale badge showing "Sale · X% off" in the same tag style
 * as the "Ready to ship" badge when a valid compare-at discount exists.
 */
export const SaleBadge: React.FC<SaleBadgeProps> = ({
  basePriceInr,
  discountedPriceInr,
  className,
}) => {
  if (isComingSoon) {
    return null;
  }

  const discountPct = getDiscountPercentage(basePriceInr, discountedPriceInr);
  if (discountPct === null) {
    return null;
  }

  return (
    <span
      className={cn(
        "text-[10px] sm:text-[11px] font-sans font-medium px-2 py-0.5 rounded-sm whitespace-nowrap bg-rose-50 text-rose-700 border border-rose-200/80",
        className
      )}
    >
      {`Sale · ${discountPct}% off`}
    </span>
  );
};
