"use client";

import React from "react";
import { Check } from "lucide-react";
import { ColorSwatch } from "@/types";
import { cn } from "@/lib/utils";

function isLightHexColor(hex: string): boolean {
  const cleaned = hex.replace("#", "").trim();
  const full =
    cleaned.length === 3
      ? cleaned
          .split("")
          .map((ch) => ch + ch)
          .join("")
      : cleaned;
  if (!/^[0-9a-fA-F]{6}$/.test(full)) return false;
  const r = parseInt(full.slice(0, 2), 16);
  const g = parseInt(full.slice(2, 4), 16);
  const b = parseInt(full.slice(4, 6), 16);
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255 > 0.62;
}

export interface ColorSwatchPickerProps {
  colors: ColorSwatch[];
  selectedColor: string;
  onSelect: (colorName: string) => void;
  size?: "sm" | "md";
  ringOffsetClass?: string;
}

/**
 * Accessible circular color swatch picker with 1px contrast border,
 * visible selection ring, adaptive checkmark contrast, and color-name tooltip.
 */
export const ColorSwatchPicker: React.FC<ColorSwatchPickerProps> = ({
  colors,
  selectedColor,
  onSelect,
  size = "md",
  ringOffsetClass = "ring-offset-blush-50",
}) => {
  const buttonSize = size === "sm" ? "w-7 h-7" : "w-8 h-8";
  const checkSize = size === "sm" ? "w-3.5 h-3.5" : "w-4 h-4";

  return (
    <div
      className={cn(
        "flex flex-wrap items-center",
        size === "sm" ? "gap-2.5" : "gap-3"
      )}
      role="group"
      aria-label="Color options"
    >
      {colors.map((c) => {
        const isSelected = selectedColor === c.name;
        const isLight = isLightHexColor(c.hex);

        return (
          <button
            key={c.name}
            type="button"
            onClick={() => onSelect(c.name)}
            title={c.name}
            aria-label={`Select color ${c.name}`}
            aria-pressed={isSelected}
            style={{ backgroundColor: c.hex }}
            className={cn(
              "relative rounded-full border border-black/10 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 focus-visible:ring-offset-2",
              ringOffsetClass,
              buttonSize,
              isSelected
                ? "ring-2 ring-rose-500 ring-offset-2 scale-110 shadow-sm"
                : "hover:scale-105 hover:border-black/25"
            )}
          >
            {isSelected && (
              <Check
                aria-hidden="true"
                className={cn(
                  "absolute inset-0 m-auto",
                  checkSize,
                  isLight ? "text-charcoal-900" : "text-white drop-shadow-md"
                )}
              />
            )}
          </button>
        );
      })}
    </div>
  );
};
