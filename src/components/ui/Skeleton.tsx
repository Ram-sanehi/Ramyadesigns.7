import React from "react";
import { cn } from "@/lib/utils";

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "rectangular" | "circular" | "rounded";
}

export const Skeleton: React.FC<SkeletonProps> = ({
  className,
  variant = "rounded",
  ...props
}) => {
  const variantStyles = {
    rectangular: "rounded-none",
    circular: "rounded-full",
    rounded: "rounded-xl",
  };

  return (
    <div
      className={cn(
        "animate-pulse bg-gradient-to-r from-tulip-100/60 via-tulip-200/40 to-tulip-100/60 bg-[length:200%_100%]",
        variantStyles[variant],
        className
      )}
      {...props}
    />
  );
};

export const ProductCardSkeleton: React.FC = () => {
  return (
    <div className="flex flex-col gap-3.5 w-full">
      {/* Image Skeleton */}
      <div className="relative aspect-[3/4] w-full rounded-xl overflow-hidden bg-tulip-100/50 animate-pulse">
        <div className="absolute inset-0 bg-gradient-to-t from-tulip-200/20 to-transparent" />
      </div>
      {/* Title & Tagline Skeleton */}
      <div className="flex flex-col gap-2 px-1">
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-3 w-1/2 opacity-60" />
        <div className="flex items-center justify-between mt-1 pt-1">
          <Skeleton className="h-5 w-20" />
          <Skeleton className="h-4 w-12 rounded-full" />
        </div>
      </div>
    </div>
  );
};

export const CollectionCardSkeleton: React.FC = () => {
  return (
    <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden bg-tulip-100/60 animate-pulse">
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/30 to-transparent flex flex-col justify-end p-6 md:p-8">
        <Skeleton className="h-4 w-28 mb-2 bg-white/40" />
        <Skeleton className="h-7 w-64 mb-3 bg-white/60" />
        <Skeleton className="h-3 w-48 bg-white/40" />
      </div>
    </div>
  );
};
