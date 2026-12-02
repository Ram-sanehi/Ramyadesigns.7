"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { Home, Sparkles, Heart, ShoppingBag, MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";

export const MobileBottomNav: React.FC = () => {
  const pathname = usePathname();
  const { itemCount: cartCount, openCart } = useCart();
  const { itemCount: wishlistCount } = useWishlist();

  // Hide on admin routes, invoice pages, or links landing page
  if (pathname.startsWith("/admin") || pathname.includes("/invoice") || pathname === "/links") {
    return null;
  }

  const navItems = [
    {
      label: "Home",
      href: "/",
      icon: Home,
      isActive: pathname === "/",
    },
    {
      label: "Dresses",
      href: "/dresses",
      icon: Sparkles,
      isActive: pathname.startsWith("/dresses") || pathname.startsWith("/collections"),
    },
    {
      label: "Wishlist",
      href: "/wishlist",
      icon: Heart,
      isActive: pathname === "/wishlist",
      badge: wishlistCount > 0 ? wishlistCount : undefined,
    },
    {
      label: "Chat",
      href: "https://wa.me/919214517402?text=Hello%20Ramya%20Designs%20Studio!%20I%20saw%20your%20dresses%20and%20would%20love%20some%20help%20choosing%20my%20size.",
      icon: MessageCircle,
      isExternal: true,
      highlight: true,
    },
  ];

  return (
    <nav
      aria-label="Mobile Navigation"
      className="fixed bottom-0 left-0 right-0 z-40 lg:hidden bg-blush-50/95 backdrop-blur-md border-t border-tulip-200 shadow-elevated pb-[env(safe-area-inset-bottom,0px)]"
    >
      <div className="grid grid-cols-5 items-center h-16 px-2 max-w-md mx-auto">
        {/* First 2 items: Home, Dresses */}
        {navItems.slice(0, 2).map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.label}
              href={item.href}
              className={cn(
                "flex flex-col items-center justify-center py-1 transition-colors relative",
                item.isActive
                  ? "text-rose-600 font-semibold"
                  : "text-charcoal-600 hover:text-rose-600"
              )}
            >
              <Icon className="w-5 h-5 stroke-[1.6]" />
              <span className="text-[10px] font-sans mt-1 leading-none">
                {item.label}
              </span>
              {item.isActive && (
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500 absolute -bottom-1" />
              )}
            </Link>
          );
        })}

        {/* Center item: WhatsApp Chat with Ramya */}
        <a
          href="https://wa.me/919214517402?text=Hello%20Ramya%20Designs%20Studio!%20I%20saw%20your%20dresses%20and%20would%20love%20some%20help%20choosing%20my%20size."
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center py-1 group"
          aria-label="Chat on WhatsApp"
        >
          <div className="w-10 h-10 -mt-4 rounded-full bg-rose-500 text-white flex items-center justify-center shadow-md border-2 border-blush-50 group-active:scale-95 transition-transform">
            <MessageCircle className="w-5 h-5" />
          </div>
          <span className="text-[10px] font-sans font-medium text-rose-600 mt-1 leading-none">
            WhatsApp
          </span>
        </a>

        {/* Wishlist */}
        <Link
          href="/wishlist"
          className={cn(
            "flex flex-col items-center justify-center py-1 transition-colors relative",
            pathname === "/wishlist"
              ? "text-rose-600 font-semibold"
              : "text-charcoal-600 hover:text-rose-600"
          )}
        >
          <div className="relative">
            <Heart className="w-5 h-5 stroke-[1.6]" />
            {wishlistCount > 0 && (
              <span
                aria-live="polite"
                className="absolute -top-1 -right-2 min-w-[16px] h-4 px-1 rounded-full bg-rose-500 text-white text-[9px] font-bold flex items-center justify-center leading-none"
              >
                {wishlistCount}
              </span>
            )}
          </div>
          <span className="text-[10px] font-sans mt-1 leading-none">Wishlist</span>
          {pathname === "/wishlist" && (
            <span className="w-1.5 h-1.5 rounded-full bg-rose-500 absolute -bottom-1" />
          )}
        </Link>

        {/* Shopping Bag Trigger */}
        <button
          onClick={openCart}
          className="flex flex-col items-center justify-center py-1 text-charcoal-600 hover:text-rose-600 transition-colors relative"
          aria-label="Open Shopping Bag"
        >
          <div className="relative">
            <ShoppingBag className="w-5 h-5 stroke-[1.6]" />
            {cartCount > 0 && (
              <span
                aria-live="polite"
                className="absolute -top-1 -right-2 min-w-[16px] h-4 px-1 rounded-full bg-rose-500 text-white text-[9px] font-bold flex items-center justify-center leading-none"
              >
                {cartCount}
              </span>
            )}
          </div>
          <span className="text-[10px] font-sans mt-1 leading-none">Bag</span>
        </button>
      </div>
    </nav>
  );
};
