"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useRef,
} from "react";
import { WishlistItem, DressSize } from "@/types";
import { useCart } from "@/context/CartContext";
import { ALL_PRODUCTS } from "@/lib/data";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";
import {
  safeGetStorageArray,
  safeGetStorageJSON,
  safeRemoveStorageItem,
  safeSetStorageItem,
  safeSetStorageJSON,
} from "@/lib/localStorage";

const GUEST_WISHLIST_KEY = "ramya_wishlist";
const USER_PROFILE_KEY = "ramya_user";

function getUserWishlistKey(userId: string): string {
  return `ramya_wishlist_user_${userId}`;
}

function getUserWishlistSyncedKey(userId: string): string {
  return `ramya_wishlist_synced_${userId}`;
}

function sanitizeWishlistItem(raw: unknown): WishlistItem | null {
  if (!raw || typeof raw !== "object") return null;
  const record = raw as Record<string, unknown>;

  if (
    typeof record.productId !== "string" ||
    record.productId.trim() === "" ||
    typeof record.name !== "string" ||
    record.name.trim() === "" ||
    typeof record.slug !== "string" ||
    typeof record.image !== "string" ||
    typeof record.priceInr !== "number" ||
    !Number.isFinite(record.priceInr) ||
    record.priceInr < 0
  ) {
    return null;
  }

  const product = ALL_PRODUCTS.find((p) => p.id === record.productId);

  return {
    productId: record.productId,
    name: record.name,
    slug: record.slug,
    image: record.image,
    priceInr: record.priceInr,
    discountedPriceInr:
      typeof record.discountedPriceInr === "number" &&
      Number.isFinite(record.discountedPriceInr) &&
      record.discountedPriceInr >= 0
        ? record.discountedPriceInr
        : undefined,
    tagline: typeof record.tagline === "string" ? record.tagline : undefined,
    stockCount:
      typeof record.stockCount === "number" && Number.isFinite(record.stockCount)
        ? record.stockCount
        : product?.stockCount,
    addedAt:
      typeof record.addedAt === "string" && record.addedAt.trim() !== ""
        ? record.addedAt
        : new Date().toISOString(),
  };
}

function sanitizeWishlistList(raw: unknown): WishlistItem[] {
  if (!Array.isArray(raw)) return [];
  const seen = new Set<string>();
  const sanitized: WishlistItem[] = [];
  for (const entry of raw) {
    const item = sanitizeWishlistItem(entry);
    if (item && !seen.has(item.productId)) {
      seen.add(item.productId);
      sanitized.push(item);
    }
  }
  return sanitized;
}

function mergeWishlistLists(...lists: WishlistItem[][]): WishlistItem[] {
  const map = new Map<string, WishlistItem>();
  for (const list of lists) {
    for (const item of list) {
      if (!map.has(item.productId)) {
        map.set(item.productId, item);
      }
    }
  }
  return Array.from(map.values());
}

function haveSameProductIds(a: WishlistItem[], b: WishlistItem[]): boolean {
  if (a.length !== b.length) return false;
  const setA = new Set(a.map((item) => item.productId));
  return b.every((item) => setA.has(item.productId));
}

function getStoredUserId(): string | null {
  const user = safeGetStorageJSON<{ id?: unknown } | null>(
    USER_PROFILE_KEY,
    null,
    (val): val is { id?: unknown } =>
      typeof val === "object" &&
      val !== null &&
      typeof (val as { id?: unknown }).id === "string" &&
      (val as { id: string }).id.trim() !== ""
  );
  return user && typeof user.id === "string" ? user.id : null;
}

interface WishlistContextType {
  items: WishlistItem[];
  itemCount: number;
  isSynced: boolean;
  lastSyncedAt: string | null;
  isInWishlist: (productId: string) => boolean;
  toggleWishlist: (item: Omit<WishlistItem, "addedAt">) => void;
  removeFromWishlist: (productId: string) => void;
  moveToCart: (item: WishlistItem, size?: DressSize) => void;
  clearWishlist: () => void;
  mergeGuestWishlistWithUser: (
    userId: string,
    remoteItems?: unknown
  ) => Promise<void>;
  switchToGuestWishlist: () => void;
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

export const WishlistProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [items, setItems] = useState<WishlistItem[]>([]);
  const [activeUserId, setActiveUserId] = useState<string | null>(null);
  const [isSynced, setIsSynced] = useState(false);
  const [lastSyncedAt, setLastSyncedAt] = useState<string | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  const itemsRef = useRef<WishlistItem[]>([]);
  const activeUserIdRef = useRef<string | null>(null);
  const { addItem } = useCart();

  const updateItemsState = useCallback((nextItems: WishlistItem[]) => {
    itemsRef.current = nextItems;
    setItems(nextItems);
  }, []);

  const updateUserBinding = useCallback((userId: string | null) => {
    activeUserIdRef.current = userId;
    setActiveUserId(userId);
    setIsSynced(Boolean(userId));
  }, []);

  const syncWishlistToSupabase = useCallback(
    async (userId: string, nextItems: WishlistItem[]) => {
      if (!isSupabaseConfigured()) return;
      try {
        const supabase = createClient();
        const {
          data: { session },
        } = await supabase.auth.getSession();
        if (session?.user?.id === userId) {
          await supabase.auth.updateUser({
            data: { wishlist: nextItems },
          });
        }
      } catch (err) {
        console.error("[Wishlist] Failed to sync wishlist to Supabase:", err);
      }
    },
    []
  );

  // Initial hydration from localStorage (guest wishlist or existing signed-in user wishlist)
  useEffect(() => {
    const storedUserId = getStoredUserId();
    const guestItems = safeGetStorageArray(GUEST_WISHLIST_KEY, sanitizeWishlistItem);

    if (storedUserId) {
      const accountItems = safeGetStorageArray(
        getUserWishlistKey(storedUserId),
        sanitizeWishlistItem
      );
      const merged = mergeWishlistLists(accountItems, guestItems);
      updateUserBinding(storedUserId);
      updateItemsState(merged);
      safeSetStorageJSON(getUserWishlistKey(storedUserId), merged);
      if (guestItems.length > 0) {
        safeRemoveStorageItem(GUEST_WISHLIST_KEY);
      }
      const syncedTimestamp = new Date().toISOString();
      safeSetStorageItem(getUserWishlistSyncedKey(storedUserId), syncedTimestamp);
      setLastSyncedAt(syncedTimestamp);
    } else {
      updateUserBinding(null);
      updateItemsState(guestItems);
    }

    setIsLoaded(true);
  }, [updateItemsState, updateUserBinding]);

  // Persist wishlist changes to the active storage scope (account when logged in, guest otherwise)
  useEffect(() => {
    if (!isLoaded) return;
    const storageKey = activeUserId
      ? getUserWishlistKey(activeUserId)
      : GUEST_WISHLIST_KEY;
    safeSetStorageJSON(storageKey, items);
  }, [items, activeUserId, isLoaded]);

  const isInWishlist = useCallback(
    (productId: string) => items.some((i) => i.productId === productId),
    [items]
  );

  const toggleWishlist = useCallback(
    (item: Omit<WishlistItem, "addedAt">) => {
      const prev = itemsRef.current;
      const exists = prev.some((i) => i.productId === item.productId);
      let next: WishlistItem[];

      if (exists) {
        next = prev.filter((i) => i.productId !== item.productId);
      } else {
        const product = ALL_PRODUCTS.find((p) => p.id === item.productId);
        next = [
          ...prev,
          {
            ...item,
            stockCount: product?.stockCount ?? item.stockCount ?? 4,
            addedAt: new Date().toISOString(),
          },
        ];
      }

      updateItemsState(next);

      const userId = activeUserIdRef.current;
      if (userId) {
        safeSetStorageJSON(getUserWishlistKey(userId), next);
        const now = new Date().toISOString();
        safeSetStorageItem(getUserWishlistSyncedKey(userId), now);
        setLastSyncedAt(now);
        void syncWishlistToSupabase(userId, next);
      } else {
        safeSetStorageJSON(GUEST_WISHLIST_KEY, next);
      }
    },
    [syncWishlistToSupabase, updateItemsState]
  );

  const removeFromWishlist = useCallback(
    (productId: string) => {
      const next = itemsRef.current.filter((i) => i.productId !== productId);
      updateItemsState(next);

      const userId = activeUserIdRef.current;
      if (userId) {
        safeSetStorageJSON(getUserWishlistKey(userId), next);
        const now = new Date().toISOString();
        safeSetStorageItem(getUserWishlistSyncedKey(userId), now);
        setLastSyncedAt(now);
        void syncWishlistToSupabase(userId, next);
      } else {
        safeSetStorageJSON(GUEST_WISHLIST_KEY, next);
      }
    },
    [syncWishlistToSupabase, updateItemsState]
  );

  const moveToCart = useCallback(
    (item: WishlistItem, size: DressSize = "M") => {
      const product = ALL_PRODUCTS.find((p) => p.id === item.productId);
      addItem({
        productId: item.productId,
        productName: item.name,
        slug: item.slug,
        image: item.image,
        size,
        color: product?.colors?.[0]?.name,
        priceInr: item.discountedPriceInr || item.priceInr,
        quantity: 1,
        maxStock: item.stockCount || 5,
      });
      removeFromWishlist(item.productId);
    },
    [addItem, removeFromWishlist]
  );

  const clearWishlist = useCallback(() => {
    updateItemsState([]);
    const userId = activeUserIdRef.current;
    if (userId) {
      safeRemoveStorageItem(getUserWishlistKey(userId));
      const now = new Date().toISOString();
      safeSetStorageItem(getUserWishlistSyncedKey(userId), now);
      setLastSyncedAt(now);
      void syncWishlistToSupabase(userId, []);
    } else {
      safeRemoveStorageItem(GUEST_WISHLIST_KEY);
    }
  }, [syncWishlistToSupabase, updateItemsState]);

  const mergeGuestWishlistWithUser = useCallback(
    async (userId: string, remoteItems?: unknown) => {
      if (!userId || typeof userId !== "string") return;

      const storedGuestItems = safeGetStorageArray(
        GUEST_WISHLIST_KEY,
        sanitizeWishlistItem
      );
      const inMemoryGuestItems =
        activeUserIdRef.current === null ? itemsRef.current : [];
      const guestItems = mergeWishlistLists(inMemoryGuestItems, storedGuestItems);

      const localAccountItems = safeGetStorageArray(
        getUserWishlistKey(userId),
        sanitizeWishlistItem
      );
      const remoteSanitized = sanitizeWishlistList(remoteItems);

      const merged = mergeWishlistLists(
        localAccountItems,
        remoteSanitized,
        guestItems
      );

      updateUserBinding(userId);
      updateItemsState(merged);

      safeSetStorageJSON(getUserWishlistKey(userId), merged);
      if (storedGuestItems.length > 0 || inMemoryGuestItems.length > 0) {
        safeRemoveStorageItem(GUEST_WISHLIST_KEY);
      }

      const syncedTimestamp = new Date().toISOString();
      safeSetStorageItem(getUserWishlistSyncedKey(userId), syncedTimestamp);
      setLastSyncedAt(syncedTimestamp);
      setIsLoaded(true);

      if (!haveSameProductIds(merged, remoteSanitized)) {
        await syncWishlistToSupabase(userId, merged);
      }
    },
    [syncWishlistToSupabase, updateItemsState, updateUserBinding]
  );

  const switchToGuestWishlist = useCallback(() => {
    updateUserBinding(null);
    setLastSyncedAt(null);
    const guestItems = safeGetStorageArray(GUEST_WISHLIST_KEY, sanitizeWishlistItem);
    updateItemsState(guestItems);
  }, [updateItemsState, updateUserBinding]);

  return (
    <WishlistContext.Provider
      value={{
        items,
        itemCount: items.length,
        isSynced,
        lastSyncedAt,
        isInWishlist,
        toggleWishlist,
        removeFromWishlist,
        moveToCart,
        clearWishlist,
        mergeGuestWishlistWithUser,
        switchToGuestWishlist,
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
      isSynced: false,
      lastSyncedAt: null,
      isInWishlist: () => false,
      toggleWishlist: () => {},
      removeFromWishlist: () => {},
      moveToCart: () => {},
      clearWishlist: () => {},
      mergeGuestWishlistWithUser: async () => {},
      switchToGuestWishlist: () => {},
    };
  }
  return context;
};
