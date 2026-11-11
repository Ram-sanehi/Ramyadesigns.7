"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { WishlistItem, DressSize } from "@/types";
import { useCart } from "@/context/CartContext";
import { ALL_PRODUCTS } from "@/lib/data";

interface WishlistContextType {
  items: WishlistItem[];
  itemCount: number;
  isInWishlist: (productId: string) => boolean;
  toggleWishlist: (item: Omit<WishlistItem, "addedAt">) => void;
  removeFromWishlist: (productId: string) => void;
  moveToCart: (item: WishlistItem, size?: DressSize) => void;
  clearWishlist: () => void;
  mergeGuestWishlistWithUser: (userId: string) => Promise<void>;
}

const WishlistContext = createContext<WishlistContextType | undefined>(
  undefined
);

export const WishlistProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [items, setItems] = useState<WishlistItem[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const { addItem } = useCart();

  useEffect(() => {
    try {
      const stored = localStorage.getItem("ramya_wishlist");
      if (stored) {
        setItems(JSON.parse(stored));
      }
    } catch (e) {
      console.error("Failed to load wishlist from storage", e);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (isLoaded) {
      try {
        localStorage.setItem("ramya_wishlist", JSON.stringify(items));
      } catch (e) {
        console.error("Failed to save wishlist to storage", e);
      }
    }
  }, [items, isLoaded]);

  const isInWishlist = (productId: string) => {
    return items.some((i) => i.productId === productId);
  };

  const toggleWishlist = (item: Omit<WishlistItem, "addedAt">) => {
    setItems((prev) => {
      const exists = prev.some((i) => i.productId === item.productId);
      if (exists) {
        return prev.filter((i) => i.productId !== item.productId);
      } else {
        const product = ALL_PRODUCTS.find((p) => p.id === item.productId);
        return [
          ...prev,
          {
            ...item,
            stockCount: product?.stockCount ?? 4,
            addedAt: new Date().toISOString(),
          },
        ];
      }
    });
  };

  const removeFromWishlist = (productId: string) => {
    setItems((prev) => prev.filter((i) => i.productId !== productId));
  };

  const moveToCart = (item: WishlistItem, size: DressSize = "M") => {
    addItem({
      productId: item.productId,
      productName: item.name,
      slug: item.slug,
      image: item.image,
      size: size,
      priceInr: item.discountedPriceInr || item.priceInr,
      quantity: 1,
      maxStock: item.stockCount || 5,
    });
    removeFromWishlist(item.productId);
  };

  const clearWishlist = () => {
    setItems([]);
    localStorage.removeItem("ramya_wishlist");
  };

  const mergeGuestWishlistWithUser = async (userId: string) => {
    try {
      console.log(`[Wishlist] Merging ${items.length} wishlist items for user ${userId}`);
      localStorage.setItem(`ramya_wishlist_synced_${userId}`, new Date().toISOString());
    } catch (e) {
      console.error("Failed to merge wishlist with user account", e);
    }
  };

  return (
    <WishlistContext.Provider
      value={{
        items,
        itemCount: items.length,
        isInWishlist,
        toggleWishlist,
        removeFromWishlist,
        moveToCart,
        clearWishlist,
        mergeGuestWishlistWithUser,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (!context) {
    return {
      items: [],
      itemCount: 0,
      isInWishlist: () => false,
      toggleWishlist: () => {},
      removeFromWishlist: () => {},
      moveToCart: () => {},
      clearWishlist: () => {},
      mergeGuestWishlistWithUser: async () => {},
    };
  }
  return context;
};
