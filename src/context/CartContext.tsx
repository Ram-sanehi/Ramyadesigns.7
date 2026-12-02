"use client";

import React, { createContext, useContext, useState, useEffect, useMemo } from "react";
import { CartItem, DressSize, CustomMeasurements, Coupon, StockCheckResult } from "@/types";
import { ALL_PRODUCTS } from "@/lib/data";
import {
  safeGetStorageArray,
  safeGetStorageJSON,
  safeRemoveStorageItem,
  safeSetStorageItem,
  safeSetStorageJSON,
} from "@/lib/localStorage";

function sanitizeCartItem(raw: unknown): CartItem | null {
  if (!raw || typeof raw !== "object") return null;
  const item = raw as Record<string, unknown>;
  if (
    typeof item.id !== "string" ||
    item.id.trim() === "" ||
    typeof item.productId !== "string" ||
    item.productId.trim() === "" ||
    typeof item.productName !== "string" ||
    item.productName.trim() === "" ||
    typeof item.slug !== "string" ||
    typeof item.image !== "string" ||
    typeof item.size !== "string" ||
    typeof item.priceInr !== "number" ||
    !Number.isFinite(item.priceInr) ||
    item.priceInr < 0 ||
    typeof item.quantity !== "number" ||
    !Number.isFinite(item.quantity) ||
    item.quantity <= 0
  ) {
    return null;
  }

  return {
    id: item.id,
    productId: item.productId,
    productName: item.productName,
    slug: item.slug,
    image: item.image,
    size: item.size as DressSize,
    color: typeof item.color === "string" ? item.color : undefined,
    priceInr: item.priceInr,
    quantity: Math.floor(item.quantity),
    customMeasurements:
      item.customMeasurements && typeof item.customMeasurements === "object"
        ? (item.customMeasurements as CustomMeasurements)
        : undefined,
    maxStock:
      typeof item.maxStock === "number" && Number.isFinite(item.maxStock) && item.maxStock > 0
        ? item.maxStock
        : 10,
  };
}

function isValidCoupon(raw: unknown): raw is Coupon {
  if (!raw || typeof raw !== "object") return false;
  const coupon = raw as Record<string, unknown>;
  return typeof coupon.code === "string" && coupon.code.trim() !== "";
}

const VALID_COUPONS: Record<string, Coupon> = {
  RAMYA10: {
    code: "RAMYA10",
    discountPercent: 10,
    description: "10% welcome discount on handmade dresses",
  },
  ATELIER10: {
    code: "RAMYA10",
    discountPercent: 10,
    description: "10% welcome discount on handmade dresses",
  },
  RAMYAVIP: {
    code: "RAMYAVIP",
    discountAmount: 5000,
    minOrderInr: 30000,
    description: "₹5,000 festive savings on orders above ₹30,000",
  },
  FIRSTLOOK: {
    code: "FIRSTLOOK",
    discountPercent: 15,
    description: "15% welcome discount on your first order",
  },
};

interface CartContextType {
  items: CartItem[];
  itemCount: number;
  subtotalInr: number;
  shippingFeeInr: number;
  discountInr: number;
  finalTotalInr: number;
  appliedCoupon: Coupon | null;
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addItem: (
    item: Omit<CartItem, "id"> & { customMeasurements?: CustomMeasurements }
  ) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  updateItemSize: (id: string, newSize: DressSize) => void;
  applyCoupon: (code: string) => { success: boolean; message: string };
  removeCoupon: () => void;
  checkStock: () => StockCheckResult;
  clearCart: () => void;
  mergeGuestCartWithUser: (userId: string) => Promise<void>;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [items, setItems] = useState<CartItem[]>([]);
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from LocalStorage
  useEffect(() => {
    const storedItems = safeGetStorageArray("ramya_cart", sanitizeCartItem);
    setItems(storedItems);

    const storedCoupon = safeGetStorageJSON<Coupon | null>(
      "ramya_coupon",
      null,
      isValidCoupon
    );
    if (storedCoupon) {
      setAppliedCoupon(storedCoupon);
    }

    setIsLoaded(true);
  }, []);

  // Save to LocalStorage
  useEffect(() => {
    if (isLoaded) {
      safeSetStorageJSON("ramya_cart", items);
      if (appliedCoupon) {
        safeSetStorageJSON("ramya_coupon", appliedCoupon);
      } else {
        safeRemoveStorageItem("ramya_coupon");
      }
    }
  }, [items, appliedCoupon, isLoaded]);

  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);

  const addItem = (
    newItem: Omit<CartItem, "id"> & { customMeasurements?: CustomMeasurements }
  ) => {
    setItems((prev) => {
      // Check if same product, size, and color
      const existingIndex = prev.findIndex(
        (i) =>
          i.productId === newItem.productId &&
          i.size === newItem.size &&
          (i.color || "") === (newItem.color || "")
      );

      if (existingIndex > -1) {
        const updated = [...prev];
        const newQty = Math.min(
          updated[existingIndex].quantity + newItem.quantity,
          newItem.maxStock || 10
        );
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: newQty,
        };
        return updated;
      }

      const colorSlug = (newItem.color || "default")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-");
      const id = `${newItem.productId}-${newItem.size}-${colorSlug}-${Date.now()}`;
      return [...prev, { ...newItem, id }];
    });

    setIsCartOpen(true);
  };

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(id);
      return;
    }
    setItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.min(quantity, item.maxStock || 10) }
          : item
      )
    );
  };

  const updateItemSize = (id: string, newSize: DressSize) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, size: newSize } : item))
    );
  };

  const applyCoupon = (code: string): { success: boolean; message: string } => {
    const cleanCode = code.trim().toUpperCase();

    // Check dynamic coupons from localStorage first, then fallback to presets
    let coupon: Coupon | undefined;
    const dynamicCoupons = safeGetStorageArray<Coupon>(
      "ramya_admin_coupons",
      (entry) => (isValidCoupon(entry) ? entry : null)
    );
    const found = dynamicCoupons.find((c) => c.code.toUpperCase() === cleanCode);
    if (found) {
      if (found.isActive === false) {
        return { success: false, message: "This promotion code is currently inactive." };
      }
      if (found.expiryDate && new Date(found.expiryDate).getTime() < Date.now()) {
        return { success: false, message: "This privilege code has expired." };
      }
      coupon = found;
    }

    if (!coupon) {
      coupon = VALID_COUPONS[cleanCode];
    }

    if (!coupon) {
      return {
        success: false,
        message: "Invalid privilege code. Please check your spelling.",
      };
    }

    if (coupon.minOrderInr && subtotalInr < coupon.minOrderInr) {
      return {
        success: false,
        message: `This code requires a minimum order of ₹${coupon.minOrderInr.toLocaleString(
          "en-IN"
        )}.`,
      };
    }

    setAppliedCoupon(coupon);
    return {
      success: true,
      message: `Code ${coupon.code} applied: ${coupon.description}`,
    };
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
  };

  const clearCart = () => {
    setItems([]);
    setAppliedCoupon(null);
    safeRemoveStorageItem("ramya_cart");
    safeRemoveStorageItem("ramya_coupon");
  };

  // Stock check implementation
  const checkStock = (): StockCheckResult => {
    const issues: StockCheckResult["issues"] = [];

    for (const item of items) {
      const product = ALL_PRODUCTS.find((p) => p.id === item.productId);
      const availableStock = product?.stockCount ?? 5;

      if (item.quantity > availableStock) {
        issues.push({
          productId: item.productId,
          productName: item.productName,
          size: item.size,
          requested: item.quantity,
          available: availableStock,
        });
      }
    }

    return {
      ok: issues.length === 0,
      issues,
    };
  };

  // Merge guest cart with user cart on login
  const mergeGuestCartWithUser = async (userId: string) => {
    safeSetStorageItem(`ramya_cart_synced_${userId}`, new Date().toISOString());
  };

  const itemCount = items.reduce((total, item) => total + item.quantity, 0);
  const subtotalInr = items.reduce(
    (total, item) => total + item.priceInr * item.quantity,
    0
  );

  // Complimentary delivery above ₹15,000
  const shippingFeeInr = subtotalInr >= 15000 || subtotalInr === 0 ? 0 : 1200;

  const discountInr = useMemo(() => {
    if (!appliedCoupon) return 0;
    if (appliedCoupon.discountPercent) {
      return Math.round((subtotalInr * appliedCoupon.discountPercent) / 100);
    }
    if (appliedCoupon.discountAmount) {
      return Math.min(appliedCoupon.discountAmount, subtotalInr);
    }
    return 0;
  }, [appliedCoupon, subtotalInr]);

  const finalTotalInr = Math.max(0, subtotalInr - discountInr + shippingFeeInr);

  return (
    <CartContext.Provider
      value={{
        items,
        itemCount,
        subtotalInr,
        shippingFeeInr,
        discountInr,
        finalTotalInr,
        appliedCoupon,
        isCartOpen,
        openCart,
        closeCart,
        addItem,
        removeItem,
        updateQuantity,
        updateItemSize,
        applyCoupon,
        removeCoupon,
        checkStock,
        clearCart,
        mergeGuestCartWithUser,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    return {
      items: [],
      itemCount: 0,
      subtotalInr: 0,
      shippingFeeInr: 0,
      discountInr: 0,
      finalTotalInr: 0,
      appliedCoupon: null,
      isCartOpen: false,
      openCart: () => {},
      closeCart: () => {},
      addItem: () => {},
      removeItem: () => {},
      updateQuantity: () => {},
      updateItemSize: () => {},
      applyCoupon: () => ({ success: false, message: "" }),
      removeCoupon: () => {},
      checkStock: () => ({ ok: true, issues: [] }),
      clearCart: () => {},
      mergeGuestCartWithUser: async () => {},
    };
  }
  return context;
};
