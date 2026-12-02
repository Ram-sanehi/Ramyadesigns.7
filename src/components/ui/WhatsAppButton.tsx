"use client";

import React, { useState } from "react";
import { usePathname } from "next/navigation";
import { MessageCircle, X } from "lucide-react";

export const WhatsAppButton: React.FC = () => {
  const [showTooltip, setShowTooltip] = useState(true);
  const pathname = usePathname();

  // Do not render floating button on mobile bio links, checkout, or contact form pages
  if (
    pathname === "/links" ||
    pathname.startsWith("/checkout") ||
    pathname.startsWith("/contact")
  ) {
    return null;
  }

  // On individual product detail pages with sticky bottom checkout bar, offset upward on mobile
  const isProductDetailPage = pathname.startsWith("/dresses/") || pathname.startsWith("/product/");

  return (
    <div
      className={`fixed ${
        isProductDetailPage ? "bottom-20 md:bottom-6" : "bottom-4 md:bottom-6"
      } right-4 md:right-6 pb-[env(safe-area-inset-bottom)] md:pb-0 z-40 flex flex-col items-end gap-2 select-none`}
    >
      {/* Friendly social popup bubble (hidden on mobile <768px to avoid covering content) */}
      {showTooltip && (
        <div className="hidden md:block relative bg-white text-charcoal-800 p-3.5 rounded-2xl shadow-elevated border border-tulip-200 max-w-[230px] text-xs font-sans animate-fade-in">
          <button
            onClick={() => setShowTooltip(false)}
            className="absolute top-2 right-2 p-1 text-charcoal-400 hover:text-charcoal-700"
            aria-label="Close tooltip"
          >
            <X className="w-3 h-3" />
          </button>
          <p className="font-semibold text-rose-600 mb-0.5">Need help picking a dress?</p>
          <p className="text-charcoal-600 leading-snug">
            Chat with Ramya Designs Studio on WhatsApp for sizing or custom orders!
          </p>
        </div>
      )}

      {/* Floating Action Button in Rose Palette */}
      <a
        href="https://wa.me/919214517402?text=Hello%20Ramya%20Designs%20Studio!%20I'm%20visiting%20your%20website%20and%20would%20love%20some%20help%20with%20a%20dress."
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center justify-center md:justify-start gap-2.5 w-14 h-14 md:w-auto md:h-auto md:px-4 md:py-3 rounded-full bg-rose-500 hover:bg-rose-600 active:bg-rose-700 text-white shadow-[0_8px_25px_rgba(194,85,111,0.38)] border-2 border-white transition-all transform hover:scale-105 active:scale-95"
        aria-label="Chat on WhatsApp"
      >
        <div className="relative">
          <MessageCircle className="w-6 h-6 md:w-5 md:h-5 fill-white/20" />
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-rose-500 animate-pulse" />
        </div>
        <span className="hidden md:inline font-sans text-xs font-semibold tracking-wide">
          Chat on WhatsApp
        </span>
      </a>
    </div>
  );
};

