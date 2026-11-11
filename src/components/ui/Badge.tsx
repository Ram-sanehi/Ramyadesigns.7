import React from "react";
import { cn } from "@/lib/utils";
import { Sparkles } from "lucide-react";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "new" | "bestseller" | "limited" | "exclusive" | "neutral" | "rose";
  showIcon?: boolean;
}

export const Badge: React.FC<BadgeProps> = ({
  className,
  variant = "new",
  showIcon = false,
  children,
  ...props
}) => {
  const variants = {
    new: "bg-tulip-100 text-rose-700 border-tulip-200",
    bestseller: "bg-amber-50 text-amber-800 border-amber-200/80",
    limited: "bg-deep-rose-800 text-blush-50 border-deep-rose-900 shadow-sm",
    exclusive: "bg-charcoal-900 text-tulip-100 border-charcoal-800",
    neutral: "bg-white/90 text-charcoal-700 border-charcoal-200 backdrop-blur-sm",
    rose: "bg-rose-50 text-rose-600 border-rose-200",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-sans font-medium tracking-editorial uppercase border transition-all duration-200 shadow-xs",
        variants[variant],
        className
      )}
      {...props}
    >
      {showIcon && <Sparkles className="w-3 h-3 text-current shrink-0" />}
      {children}
    </span>
  );
};
