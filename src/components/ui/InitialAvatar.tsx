import React from "react";
import { cn } from "@/lib/utils";

export interface InitialAvatarProps {
  name: string;
  size?: "md" | "lg";
  className?: string;
}

/**
 * Circular initial avatar displaying the first letter of a name
 * on a soft pink background with a dark text color.
 */
export const InitialAvatar: React.FC<InitialAvatarProps> = ({
  name,
  size = "md",
  className,
}) => {
  const initial = name.trim().charAt(0).toUpperCase() || "?";

  const sizes = {
    md: "w-10 h-10 text-base",
    lg: "w-12 h-12 text-lg",
  };

  return (
    <div
      aria-hidden="true"
      className={cn(
        "rounded-full bg-tulip-100 border border-tulip-200 flex items-center justify-center font-serif font-semibold text-charcoal-900 shrink-0 select-none",
        sizes[size],
        className
      )}
    >
      {initial}
    </div>
  );
};
