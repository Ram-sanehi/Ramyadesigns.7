import React from "react";
import { cn } from "@/lib/utils";

export interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  flourishVariant?: "rose" | "minimal" | "diamond";
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  subtitle,
  align = "center",
  flourishVariant = "rose",
  className,
}) => {
  const isCenter = align === "center";

  return (
    <div
      className={cn(
        "flex flex-col mb-10 md:mb-14",
        isCenter ? "items-center text-center" : "items-start text-left",
        className
      )}
    >
      {eyebrow && (
        <span className="text-xs font-sans font-medium uppercase tracking-widest text-rose-500 mb-2.5">
          {eyebrow}
        </span>
      )}

      <h2 className="font-serif text-3xl md:text-5xl lg:text-5xl font-normal text-charcoal-900 tracking-tight leading-tight">
        {title}
      </h2>

      {/* Decorative Flourish */}
      <div
        className={cn(
          "flex items-center gap-3 my-4",
          isCenter ? "justify-center" : "justify-start"
        )}
      >
        <span className="h-[1px] w-10 md:w-16 bg-gradient-to-r from-transparent via-rose-300 to-rose-400" />
        {flourishVariant === "rose" && (
          <svg
            className="w-4 h-4 text-rose-500 shrink-0"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path d="M12 2C9 7 4 9 4 13a8 8 0 0 0 16 0c0-4-5-6-8-11z" />
            <path d="M12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" />
          </svg>
        )}
        {flourishVariant === "diamond" && (
          <div className="w-2 h-2 rotate-45 bg-rose-400/80 shrink-0 rounded-[1px]" />
        )}
        {flourishVariant === "minimal" && (
          <div className="w-1.5 h-1.5 rounded-full bg-rose-400 shrink-0" />
        )}
        <span className="h-[1px] w-10 md:w-16 bg-gradient-to-l from-transparent via-rose-300 to-rose-400" />
      </div>

      {subtitle && (
        <p className="max-w-2xl font-sans text-sm md:text-base text-charcoal-600 leading-relaxed font-light">
          {subtitle}
        </p>
      )}
    </div>
  );
};
