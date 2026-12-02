import React from "react";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import {
  ShoppingBag,
  Sparkles,
  MessageCircle,
  Instagram,
  Facebook,
  Youtube,
  ArrowUpRight,
} from "lucide-react";
import { SOCIAL_LINKS } from "@/config/social";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Bio Links",
  description:
    "Official Instagram, Facebook, YouTube, Pinterest, and WhatsApp bio links for Ramya Designs Studio. Shop our handmade dresses, request custom bespoke tailoring, or chat directly on WhatsApp.",
  path: "/links",
});

export default function LinksBioPage() {
  return (
    <div className="min-h-[100dvh] w-full bg-gradient-to-b from-blush-50 via-blush-50 to-tulip-100/40 text-charcoal-900 flex flex-col items-center justify-between p-4 sm:p-6 overflow-y-auto select-none">
      <div className="w-full max-w-sm flex-1 flex flex-col items-center justify-between py-2 sm:py-4">
        {/* 1. LOGO & STUDIO BRAND */}
        <header className="flex flex-col items-center text-center pt-1 sm:pt-2">
          <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden border-2 border-tulip-200/90 shadow-soft bg-white shrink-0 group">
            <Image
              src="/logo-circle.png"
              alt="Ramya Designs Studio Emblem"
              fill
              priority
              sizes="80px"
              className="object-cover"
            />
          </div>

          <h1 className="font-serif text-2xl sm:text-3xl text-charcoal-900 font-normal tracking-tight mt-2.5">
            Ramya Designs Studio
          </h1>

          {/* 2. ONE-LINE TAGLINE */}
          <p className="font-sans text-xs sm:text-sm text-charcoal-600 font-light mt-1 max-w-[280px] leading-snug">
            Handmade designer dresses crafted with love &amp; pure silks
          </p>
        </header>

        {/* 3-9. ACTION BUTTONS STACK (SHOP, BESPOKE, WHATSAPP, INSTAGRAM, FACEBOOK, YOUTUBE, PINTEREST) */}
        <main className="w-full flex flex-col gap-2.5 sm:gap-3 my-auto py-2">
          {/* Button 1: "Shop Now" */}
          <Link
            href="/shop"
            className="w-full py-3 sm:py-3.5 px-4 sm:px-5 rounded-2xl bg-rose-500 hover:bg-rose-600 active:bg-rose-700 text-white font-sans text-sm font-semibold flex items-center justify-between shadow-soft hover:shadow-card transition-all transform active:scale-[0.98] group"
          >
            <div className="flex items-center gap-3">
              <div className="w-7 h-7 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
                <ShoppingBag className="w-4 h-4 text-white" />
              </div>
              <span className="tracking-wide">Shop Now</span>
            </div>
            <ArrowUpRight className="w-4 h-4 text-white/80 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>

          {/* Button 2: "Bespoke Order" */}
          <Link
            href="/bespoke"
            className="w-full py-3 sm:py-3.5 px-4 sm:px-5 rounded-2xl bg-white hover:bg-rose-50/70 active:bg-tulip-100 text-charcoal-900 border border-tulip-200 shadow-2xs hover:shadow-soft font-sans text-sm font-semibold flex items-center justify-between transition-all transform active:scale-[0.98] group"
          >
            <div className="flex items-center gap-3">
              <div className="w-7 h-7 rounded-xl bg-tulip-100 text-rose-600 flex items-center justify-center shrink-0">
                <Sparkles className="w-4 h-4" />
              </div>
              <span className="tracking-wide">Bespoke Order</span>
            </div>
            <ArrowUpRight className="w-4 h-4 text-charcoal-400 group-hover:text-rose-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>

          {/* Button 3: "Chat on WhatsApp" */}
          <a
            href={`${SOCIAL_LINKS.whatsapp.url}?text=Hello%20Ramya%20Designs%20Studio!%20I%20found%20you%20through%20Instagram/YouTube%20and%20would%20love%20to%20chat%20about%20a%20dress.`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3 sm:py-3.5 px-4 sm:px-5 rounded-2xl bg-gradient-to-r from-rose-50 to-tulip-50 hover:from-rose-100 hover:to-tulip-100 active:from-rose-200 active:to-tulip-200 text-rose-800 border border-rose-200 shadow-2xs hover:shadow-soft font-sans text-sm font-semibold flex items-center justify-between transition-all transform active:scale-[0.98] group"
          >
            <div className="flex items-center gap-3">
              <div className="w-7 h-7 rounded-xl bg-rose-500 text-white flex items-center justify-center shrink-0 shadow-2xs">
                <MessageCircle className="w-4 h-4 fill-white/20" />
              </div>
              <span className="tracking-wide">Chat on WhatsApp</span>
            </div>
            <ArrowUpRight className="w-4 h-4 text-rose-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>

          {/* Button 4: "Follow on Instagram" */}
          <a
            href={SOCIAL_LINKS.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3 sm:py-3.5 px-4 sm:px-5 rounded-2xl bg-white hover:bg-tulip-50/70 active:bg-tulip-100 text-charcoal-800 border border-tulip-200 shadow-2xs hover:shadow-soft font-sans text-sm font-medium flex items-center justify-between transition-all transform active:scale-[0.98] group"
          >
            <div className="flex items-center gap-3">
              <div className="w-7 h-7 rounded-xl bg-tulip-50 text-rose-600 flex items-center justify-center shrink-0 border border-tulip-200/60">
                <Instagram className="w-4 h-4" />
              </div>
              <span className="tracking-wide">Follow on Instagram ({SOCIAL_LINKS.instagram.handle})</span>
            </div>
            <ArrowUpRight className="w-4 h-4 text-charcoal-400 group-hover:text-rose-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>

          {/* Button 5: "Follow on Facebook" */}
          <a
            href={SOCIAL_LINKS.facebook.url}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3 sm:py-3.5 px-4 sm:px-5 rounded-2xl bg-white hover:bg-tulip-50/70 active:bg-tulip-100 text-charcoal-800 border border-tulip-200 shadow-2xs hover:shadow-soft font-sans text-sm font-medium flex items-center justify-between transition-all transform active:scale-[0.98] group"
          >
            <div className="flex items-center gap-3">
              <div className="w-7 h-7 rounded-xl bg-tulip-50 text-rose-600 flex items-center justify-center shrink-0 border border-tulip-200/60">
                <Facebook className="w-4 h-4" />
              </div>
              <span className="tracking-wide">Follow on Facebook</span>
            </div>
            <ArrowUpRight className="w-4 h-4 text-charcoal-400 group-hover:text-rose-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>

          {/* Button 6: "Watch on YouTube" */}
          <a
            href={SOCIAL_LINKS.youtube.url}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3 sm:py-3.5 px-4 sm:px-5 rounded-2xl bg-white hover:bg-tulip-50/70 active:bg-tulip-100 text-charcoal-800 border border-tulip-200 shadow-2xs hover:shadow-soft font-sans text-sm font-medium flex items-center justify-between transition-all transform active:scale-[0.98] group"
          >
            <div className="flex items-center gap-3">
              <div className="w-7 h-7 rounded-xl bg-tulip-50 text-rose-600 flex items-center justify-center shrink-0 border border-tulip-200/60">
                <Youtube className="w-4 h-4" />
              </div>
              <span className="tracking-wide">Watch on YouTube ({SOCIAL_LINKS.youtube.handle})</span>
            </div>
            <ArrowUpRight className="w-4 h-4 text-charcoal-400 group-hover:text-rose-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>

          {/* Button 7: "Explore on Pinterest" */}
          <a
            href={SOCIAL_LINKS.pinterest.url}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3 sm:py-3.5 px-4 sm:px-5 rounded-2xl bg-white hover:bg-tulip-50/70 active:bg-tulip-100 text-charcoal-800 border border-tulip-200 shadow-2xs hover:shadow-soft font-sans text-sm font-medium flex items-center justify-between transition-all transform active:scale-[0.98] group"
          >
            <div className="flex items-center gap-3">
              <div className="w-7 h-7 rounded-xl bg-tulip-50 text-rose-600 flex items-center justify-center shrink-0 border border-tulip-200/60">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 0 1 .083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z" />
                </svg>
              </div>
              <span className="tracking-wide">Explore on Pinterest</span>
            </div>
            <ArrowUpRight className="w-4 h-4 text-charcoal-400 group-hover:text-rose-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </main>

        {/* BOTTOM BRAND HALLMARK */}
        <footer className="pt-2 text-center">
          <span className="text-[10px] font-sans uppercase tracking-[0.25em] text-charcoal-400 font-medium">
            Kala Ghoda • Mumbai
          </span>
        </footer>
      </div>
    </div>
  );
}
