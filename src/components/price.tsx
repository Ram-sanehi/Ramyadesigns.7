import React from "react";
import { isComingSoon } from "@/lib/site-mode";
import { cn } from "@/lib/utils";

export interface PriceProps {
  amount?: number;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const PILL_SIZE_CLASSES: Record<NonNullable<PriceProps["size"]>, string> = {
  sm: "text-[10px] sm:text-[11px] px-2 py-0.5",
  md: "text-xs px-2.5 py-0.5",
  lg: "text-xs sm:text-sm px-3 py-1",
};

const inrFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

/**
 * Reusable price display component.
 * Renders a "Coming soon" pill when SITE_MODE is "coming-soon",
 * or the formatted INR currency value when SITE_MODE is "live".
 */
export const Price: React.FC<PriceProps> = ({
  amount = 0,
  size = "md",
  className,
}) => {
  if (isComingSoon) {
    return (
      <span
        className={cn(
          "inline-flex items-center font-sans font-medium rounded-full whitespace-nowrap bg-tulip-50 text-rose-700 border border-tulip-200/80",
          PILL_SIZE_CLASSES[size],
          className
        )}
      >
        Coming soon
      </span>
    );
  }

  return <span className={className}>{inrFormatter.format(amount)}</span>;
};
