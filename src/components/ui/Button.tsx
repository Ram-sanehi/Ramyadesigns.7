"use strict";
import React, { forwardRef } from "react";
import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "deep" | "outline-white";
  size?: "sm" | "md" | "lg" | "icon";
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      isLoading = false,
      leftIcon,
      rightIcon,
      children,
      disabled,
      ...props
    },
    ref
  ) => {
    const baseStyles =
      "relative inline-flex items-center justify-center font-sans font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 select-none active:scale-[0.98]";

    const variants = {
      primary:
        "bg-rose-500 text-white hover:bg-rose-600 shadow-soft hover:shadow-card hover:bg-gradient-to-r hover:from-rose-500 hover:to-deep-rose-700",
      secondary:
        "border border-rose-300 text-rose-600 bg-white/70 hover:bg-tulip-50/60 hover:border-rose-500 shadow-sm",
      ghost:
        "text-charcoal-700 hover:text-rose-600 hover:bg-tulip-100/50 bg-transparent",
      deep:
        "bg-deep-rose-800 text-white hover:bg-deep-rose-900 shadow-elevated hover:shadow-card",
      "outline-white":
        "border border-white/80 text-white bg-black/10 backdrop-blur-sm hover:bg-white hover:text-charcoal-900 shadow-sm",
    };

    const sizes = {
      sm: "text-xs tracking-wider uppercase px-4 py-2 rounded-md gap-1.5 h-8",
      md: "text-sm tracking-subtle px-6 py-2.5 rounded-DEFAULT gap-2 h-11",
      lg: "text-base tracking-subtle px-8 py-3.5 rounded-md gap-2.5 h-13",
      icon: "p-2 rounded-full h-10 w-10 flex items-center justify-center",
    };

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        {...props}
      >
        {isLoading ? (
          <Loader2 className="w-4 h-4 animate-spin text-current" />
        ) : (
          leftIcon && <span className="inline-flex shrink-0">{leftIcon}</span>
        )}
        <span className={isLoading ? "opacity-75" : ""}>{children}</span>
        {!isLoading && rightIcon && (
          <span className="inline-flex shrink-0 transition-transform duration-200 group-hover:translate-x-0.5">
            {rightIcon}
          </span>
        )}
      </button>
    );
  }
);

Button.displayName = "Button";
