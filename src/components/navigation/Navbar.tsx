"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import {
  Search,
  Heart,
  ShoppingBag,
  User,
  Menu,
  X,
  ChevronRight,
  MessageCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { ALTERATIONS_COPY } from "@/config/content";
import { SearchModal } from "@/components/navigation/SearchModal";

const NAV_LINKS = [
  { label: "Shop", href: "/shop" },
  { label: "Bridal", href: "/shop?category=Bridal" },
  { label: "Bespoke", href: "/bespoke" },
  { label: "Our Story", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const pathname = usePathname();
  const { itemCount: cartCount, openCart, isCartOpen } = useCart();
  const { itemCount: wishlistCount } = useWishlist();

  // Check scroll position to toggle transparent vs blush-white glassmorphism
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  // Do not render navbar on mobile bio links landing page
  if (pathname === "/links") {
    return null;
  }

  const isHeroPage = pathname === "/";

  const isLinkActive = (href: string) => {
    if (href.includes("category=Bridal")) {
      return pathname === "/bridal";
    }
    if (href === "/shop") {
      return (
        pathname === "/shop" ||
        pathname.startsWith("/dresses") ||
        pathname.startsWith("/collections") ||
        pathname.startsWith("/portfolio")
      );
    }
    return pathname === href;
  };

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-40 h-20 flex items-center border-b transition-colors duration-500",
          isScrolled
            ? "bg-blush-50/90 backdrop-blur-md shadow-soft border-tulip-200/50"
            : isHeroPage
            ? "bg-gradient-to-b from-charcoal-900/30 via-charcoal-900/10 to-transparent text-white border-transparent"
            : "bg-blush-50/80 backdrop-blur-sm border-tulip-200/40"
        )}
      >
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Left: Brand Identity */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className={cn(
                "p-2 -ml-2 rounded-full lg:hidden transition-colors",
                !isScrolled && isHeroPage
                  ? "text-white hover:bg-white/10"
                  : "text-charcoal-800 hover:bg-tulip-100/60"
              )}
              aria-label="Open mobile menu"
            >
              <Menu className="w-6 h-6 stroke-[1.5]" />
            </button>

            <Link href="/" className="group flex items-center gap-2.5 sm:gap-3.5 select-none">
              <div className="relative w-10 h-10 sm:w-11 sm:h-11 rounded-full overflow-hidden border border-tulip-300/80 shadow-soft group-hover:scale-105 transition-transform duration-300 bg-white shrink-0">
                <Image
                  src="/logo-circle.png"
                  alt="Ramya Designs Embroidered Monogram"
                  fill
                  priority
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col items-start">
                <span
                  className={cn(
                    "font-serif text-2xl sm:text-3xl tracking-tight transition-colors duration-300 font-normal leading-none",
                    !isScrolled && isHeroPage
                      ? "text-white group-hover:text-tulip-200"
                      : "text-charcoal-900 group-hover:text-rose-600"
                  )}
                >
                  Ramya
                </span>
                <span
                  className={cn(
                    "font-sans text-[9px] uppercase tracking-[0.25em] font-semibold mt-0.5",
                    !isScrolled && isHeroPage ? "text-tulip-100/90" : "text-rose-500"
                  )}
                >
                  Designs Studio
                </span>
              </div>
            </Link>
          </div>

          {/* Center: Editorial Navigation Links (Desktop) */}
          <nav className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link) => {
              const isActive = isLinkActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "relative font-sans text-xs uppercase tracking-editorial font-medium transition-all duration-300 py-1",
                    !isScrolled && isHeroPage
                      ? isActive
                        ? "text-white font-semibold"
                        : "text-white/85 hover:text-white"
                      : isActive
                      ? "text-rose-600 font-semibold"
                      : "text-charcoal-700 hover:text-rose-600"
                  )}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="navIndicator"
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-rose-500 rounded-full"
                      transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right: Actions (Search, Wishlist, Cart, Account) */}
          <div className="flex items-center gap-1 sm:gap-2">
            {/* Search Trigger */}
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-haspopup="dialog"
              aria-expanded={searchOpen}
              className={cn(
                "p-2 rounded-full transition-colors",
                !isScrolled && isHeroPage
                  ? "text-white hover:bg-white/10"
                  : "text-charcoal-700 hover:text-rose-600 hover:bg-tulip-100/50"
              )}
              aria-label="Search dresses"
            >
              <Search className="w-5 h-5 stroke-[1.5]" />
            </button>

            {/* Wishlist */}
            <Link
              href="/wishlist"
              className={cn(
                "relative p-2 rounded-full transition-colors",
                !isScrolled && isHeroPage
                  ? "text-white hover:bg-white/10"
                  : "text-charcoal-700 hover:text-rose-600 hover:bg-tulip-100/50"
              )}
              aria-label="View wishlist"
            >
              <Heart className="w-5 h-5 stroke-[1.5]" />
              {wishlistCount > 0 && (
                <span
                  aria-live="polite"
                  className="absolute top-1 right-1 min-w-[16px] h-4 px-1 rounded-full bg-rose-500 text-white font-sans text-[10px] font-medium flex items-center justify-center leading-none"
                >
                  {wishlistCount}
                </span>
              )}
            </Link>

            {/* Cart Drawer Trigger */}
            <button
              type="button"
              onClick={openCart}
              aria-haspopup="dialog"
              aria-expanded={isCartOpen}
              className={cn(
                "relative p-2 rounded-full transition-colors",
                !isScrolled && isHeroPage
                  ? "text-white hover:bg-white/10"
                  : "text-charcoal-700 hover:text-rose-600 hover:bg-tulip-100/50"
              )}
              aria-label="Open shopping bag"
            >
              <ShoppingBag className="w-5 h-5 stroke-[1.5]" />
              {cartCount > 0 && (
                <span
                  aria-live="polite"
                  className="absolute top-1 right-1 min-w-[16px] h-4 px-1 rounded-full bg-rose-500 text-white font-sans text-[10px] font-medium flex items-center justify-center leading-none"
                >
                  {cartCount}
                </span>
              )}
            </button>

            {/* Account Link */}
            <Link
              href="/account"
              className={cn(
                "p-2 rounded-full transition-colors",
                !isScrolled && isHeroPage
                  ? "text-white hover:bg-white/10"
                  : "text-charcoal-700 hover:text-rose-600 hover:bg-tulip-100/50"
              )}
              aria-label="Account and orders"
            >
              <User className="w-5 h-5 stroke-[1.5]" />
            </Link>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden overflow-hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-charcoal-900/50 backdrop-blur-xs"
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 280 }}
              className="fixed inset-y-0 left-0 w-4/5 max-w-sm bg-blush-50 shadow-2xl p-6 flex flex-col justify-between border-r border-tulip-200/80"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-tulip-200/60">
                  <div className="flex items-center gap-3">
                    <div className="relative w-10 h-10 rounded-full overflow-hidden border border-tulip-200 shadow-soft bg-white shrink-0">
                      <Image
                        src="/logo-circle.png"
                        alt="Ramya Designs Logo"
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex flex-col">
                      <span className="font-serif text-2xl text-charcoal-900 leading-tight">
                        Ramya
                      </span>
                      <span className="font-sans text-[9px] uppercase tracking-[0.25em] text-rose-500 font-semibold">
                        Designs Studio
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-2 rounded-full text-charcoal-500 hover:bg-tulip-100 transition-colors"
                    aria-label="Close navigation menu"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Friendly greeting for social visitors */}
                <div className="mt-4 p-3.5 rounded-2xl bg-tulip-100/70 border border-tulip-200 text-xs font-sans text-charcoal-700">
                  <span className="font-semibold text-rose-600 block mb-0.5">👋 Visiting from Instagram, Facebook or YouTube?</span>
                  Need help choosing your size or looking for custom stitching? Message Ramya directly on WhatsApp!
                </div>

                <div className="flex flex-col gap-1.5 py-4">
                  {NAV_LINKS.map((link) => {
                    const isActive = isLinkActive(link.href);
                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={cn(
                          "flex items-center justify-between py-3 px-3.5 rounded-xl font-serif text-lg transition-colors",
                          isActive
                            ? "bg-rose-50 text-rose-600 font-semibold"
                            : "text-charcoal-800 hover:bg-tulip-100/60 hover:text-rose-600"
                        )}
                      >
                        <span>{link.label}</span>
                        <ChevronRight className={cn("w-4 h-4", isActive ? "text-rose-500" : "text-rose-300")} />
                      </Link>
                    );
                  })}
                  <a
                    href="https://wa.me/919214517402?text=Hello%20Ramya%20Designs%20Studio!%20I'm%20visiting%20from%20your%20website%20and%20would%20love%20some%20help%20with%20a%20dress."
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between py-3 px-3.5 rounded-xl text-rose-600 bg-rose-50 hover:bg-rose-100 font-serif text-lg font-medium transition-colors mt-2"
                  >
                    <span className="flex items-center gap-2">
                      <MessageCircle className="w-5 h-5 text-rose-500" />
                      Chat on WhatsApp
                    </span>
                    <ChevronRight className="w-4 h-4 text-rose-400" />
                  </a>
                </div>
              </div>

              <div className="pt-4 border-t border-tulip-200/60 flex flex-col gap-2.5">
                <Link
                  href="/account"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3 text-sm font-sans text-charcoal-700 py-2 px-3 rounded-md hover:bg-tulip-100/60"
                >
                  <User className="w-4 h-4 text-rose-500" />
                  <span>Account & Order History</span>
                </Link>
                <div className="text-[11px] font-sans text-charcoal-500 px-3">
                  Handmade dresses stitched with love in India. {ALTERATIONS_COPY}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Quick Search Modal */}
      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
};
