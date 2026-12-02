"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { SOCIAL_LINKS } from "@/config/social";
import {
  Instagram,
  Facebook,
  Youtube,
  MessageCircle,
  Sparkles,
  Phone,
  Mail,
  MapPin,
} from "lucide-react";

export const Footer: React.FC = () => {
  const pathname = usePathname();

  // Do not render footer on mobile bio links landing page
  if (pathname === "/links") {
    return null;
  }
  return (
    <footer className="bg-gradient-to-b from-blush-100/60 via-tulip-100/70 to-tulip-200/50 border-t border-tulip-200 text-charcoal-800">
      {/* Top Banner / Boutique Philosophy */}
      <div className="border-b border-tulip-200/80 py-8 px-4 sm:px-6 lg:px-8 text-center bg-white/30 backdrop-blur-xs">
        <div className="max-w-4xl mx-auto flex flex-col items-center">
          <div className="flex items-center gap-2 text-rose-500 mb-2">
            <Sparkles className="w-4 h-4" />
            <span className="font-sans text-xs tracking-widest uppercase font-semibold">
              The Ramya Promise
            </span>
            <Sparkles className="w-4 h-4" />
          </div>
          <p className="font-serif text-lg md:text-xl text-charcoal-800 italic">
            &ldquo;Every dress is stitched with love—using pure silks, delicate handwork, and personal care so you feel radiant and truly yourself.&rdquo;
          </p>
        </div>
      </div>

      {/* Main Footer Columns */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">
          {/* Column 1: Brand & Boutique Story */}
          <div className="lg:col-span-2 flex flex-col gap-4 pr-0 lg:pr-6">
            <Link href="/" className="flex items-center gap-3.5 group mb-1">
              <div className="relative w-14 h-14 rounded-full overflow-hidden border border-tulip-200/90 shadow-soft group-hover:scale-105 transition-transform duration-300 bg-white shrink-0">
                <Image
                  src="/logo-circle.png"
                  alt="Ramya Designs Logo"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col items-start">
                <span className="font-serif text-3xl tracking-tight text-charcoal-900 font-normal leading-tight group-hover:text-rose-600 transition-colors">
                  Ramya
                </span>
                <span className="font-sans text-[10px] uppercase tracking-[0.35em] text-rose-600 font-semibold mt-0.5">
                  Designs Studio
                </span>
              </div>
            </Link>
            <p className="font-sans text-sm text-charcoal-600 leading-relaxed font-light max-w-sm">
              A warm boutique studio crafting handmade dresses, festive gowns, and wedding party outfits with delicate embroidery and comfortable custom sizing.
            </p>
            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              <a
                href={SOCIAL_LINKS.instagram.url}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-white/80 border border-tulip-200 text-charcoal-700 hover:text-rose-600 hover:border-rose-400 flex items-center justify-center transition-all duration-300 shadow-xs"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={SOCIAL_LINKS.facebook.url}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-white/80 border border-tulip-200 text-charcoal-700 hover:text-rose-600 hover:border-rose-400 flex items-center justify-center transition-all duration-300 shadow-xs"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={SOCIAL_LINKS.youtube.url}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-white/80 border border-tulip-200 text-charcoal-700 hover:text-rose-600 hover:border-rose-400 flex items-center justify-center transition-all duration-300 shadow-xs"
                aria-label="YouTube"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href={SOCIAL_LINKS.pinterest.url}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-white/80 border border-tulip-200 text-charcoal-700 hover:text-rose-600 hover:border-rose-400 flex items-center justify-center transition-all duration-300 shadow-xs"
                aria-label="Pinterest"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 0 1 .083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z" />
                </svg>
              </a>
              <a
                href={SOCIAL_LINKS.whatsapp.url}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-white/80 border border-tulip-200 text-charcoal-700 hover:text-rose-600 hover:border-rose-400 flex items-center justify-center transition-all duration-300 shadow-xs"
                aria-label="WhatsApp Concierge"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Shop by Category */}
          <div className="flex flex-col gap-3">
            <h4 className="font-serif text-lg font-medium text-charcoal-900 tracking-tight">
              Shop Categories
            </h4>
            <ul className="flex flex-col gap-2 font-sans text-sm md:text-xs tracking-wide text-charcoal-600">
              <li>
                <Link href="/shop?category=Bridal" className="hover:text-rose-600 transition-colors">
                  Bridal Outfits
                </Link>
              </li>
              <li>
                <Link href="/shop?category=Party%20Wear" className="hover:text-rose-600 transition-colors">
                  Party Wear & Gowns
                </Link>
              </li>
              <li>
                <Link href="/shop?category=Festive" className="hover:text-rose-600 transition-colors">
                  Festive Wear
                </Link>
              </li>
              <li>
                <Link href="/shop?category=Everyday" className="hover:text-rose-600 transition-colors">
                  Everyday Silks
                </Link>
              </li>
              <li>
                <Link href="/shop" className="hover:text-rose-600 font-medium text-rose-500 pt-1">
                  View Full Shop &rarr;
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: About Our Studio */}
          <div className="flex flex-col gap-3">
            <h4 className="font-serif text-lg font-medium text-charcoal-900 tracking-tight">
              Our Studio
            </h4>
            <ul className="flex flex-col gap-2 font-sans text-sm md:text-xs tracking-wide text-charcoal-600">
              <li>
                <Link href="/shop" className="hover:text-rose-600 transition-colors">
                  Design Gallery
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-rose-600 transition-colors">
                  Our Story & Tailoring
                </Link>
              </li>
              <li>
                <Link href="/bespoke" className="hover:text-rose-600 transition-colors font-medium text-rose-600">
                  Custom Sizing & Orders →
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-rose-600 transition-colors">
                  Contact & Studio Visits
                </Link>
              </li>
              <li>
                <Link href="/shipping" className="hover:text-rose-600 transition-colors">
                  Free Doorstep Delivery
                </Link>
              </li>
              <li>
                <Link href="/returns" className="hover:text-rose-600 transition-colors">
                  7-Day Easy Alterations
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Studio & Contact */}
          <div className="flex flex-col gap-3">
            <h4 className="font-serif text-lg font-medium text-charcoal-900 tracking-tight">
              Ramya Designs Studio
            </h4>
            <p className="font-sans text-sm text-charcoal-700 leading-relaxed font-light">
              Visit Ramya Designs Studio in Kala Ghoda, Mumbai, or connect directly on WhatsApp for sizing help.
            </p>
            <div className="flex flex-col gap-2 font-sans text-sm md:text-xs text-charcoal-700 mt-1">
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-rose-500 shrink-0 mt-0.5" />
                <span>Studio 4, Rampart Row, Kala Ghoda, Mumbai 400001</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-rose-500 shrink-0" />
                <a href="tel:+919214517402" className="hover:text-rose-600">
                  +91 92145 17402
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-rose-500 shrink-0" />
                <a href="mailto:hello@ramyadesigns.com" className="hover:text-rose-600">
                  hello@ramyadesigns.com
                </a>
              </div>
            </div>
            <div className="pt-1">
              <span className="text-[13px] font-sans text-charcoal-700 block">
                Studio Hours: Tue – Sun, 11:00 am – 7:30 pm
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Legal Policies */}
        <div className="mt-14 pt-8 border-t border-tulip-200/80 flex flex-col md:flex-row items-center justify-between gap-4 text-[13px] font-sans text-charcoal-700">
          <p className="text-sm md:text-[13px]">© {new Date().getFullYear()} Ramya Designs. All rights reserved. Handcrafted in India.</p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <span className="text-[13px] text-charcoal-700">
              UPI • Cards • NetBanking • Insured Air Delivery
            </span>
            <span className="text-tulip-400">•</span>
            <Link href="/shipping" className="hover:text-rose-600">Shipping</Link>
            <span className="text-tulip-400">•</span>
            <Link href="/returns" className="hover:text-rose-600">Returns</Link>
            <span className="text-tulip-400">•</span>
            <Link href="/privacy" className="hover:text-rose-600">Privacy Policy</Link>
            <span className="text-tulip-400">•</span>
            <Link href="/terms" className="hover:text-rose-600">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
