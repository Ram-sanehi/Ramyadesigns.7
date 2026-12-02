import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function getDiscountPercentage(
  compareAtPriceInr?: number,
  salePriceInr?: number
): number | null {
  if (
    typeof compareAtPriceInr !== "number" ||
    typeof salePriceInr !== "number" ||
    salePriceInr <= 0 ||
    compareAtPriceInr <= salePriceInr
  ) {
    return null;
  }

  const pct = Math.round(
    ((compareAtPriceInr - salePriceInr) / compareAtPriceInr) * 100
  );
  return pct > 0 ? pct : null;
}
