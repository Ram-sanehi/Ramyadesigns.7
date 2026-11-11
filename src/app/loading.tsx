import React from "react";
import Image from "next/image";

export default function Loading() {
  return (
    <div className="min-h-screen bg-blush-50 flex flex-col items-center justify-center p-6 select-none">
      <div className="relative flex items-center justify-center">
        {/* Soft Outer Pulsating Aura */}
        <div className="w-28 h-28 rounded-full bg-tulip-200/40 animate-ping duration-1000 absolute" />

        {/* Middle Rotating Needle & Thread Track */}
        <div className="w-24 h-24 rounded-full border-2 border-tulip-200 border-t-rose-500 animate-spin" />

        {/* Center Atelier Monogram Logo */}
        <div className="absolute w-14 h-14 rounded-full overflow-hidden border border-tulip-200 shadow-soft bg-white">
          <Image
            src="/logo-circle.png"
            alt="Ramya Designs Logo"
            fill
            className="object-cover"
          />
        </div>
      </div>

      {/* Editorial Label & Shimmer Bar */}
      <div className="mt-8 flex flex-col items-center gap-2">
        <span className="font-sans text-xs uppercase tracking-[0.3em] font-medium text-charcoal-600">
          Tailoring Your View
        </span>
        <div className="w-36 h-0.5 bg-tulip-100 overflow-hidden rounded-full">
          <div className="w-full h-full bg-gradient-to-r from-transparent via-rose-500 to-transparent animate-shimmer" />
        </div>
      </div>
    </div>
  );
}
