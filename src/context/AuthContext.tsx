"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { UserProfile, Address, Order, OrderStatus, OrderTrackingEvent } from "@/types";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";
import { ALL_PRODUCTS } from "@/lib/data";
import {
  safeGetSessionItem,
  safeGetStorageArray,
  safeGetStorageJSON,
  safeParseJSON,
  safeRemoveSessionItem,
  safeRemoveStorageItem,
  safeSetSessionItem,
  safeSetStorageJSON,
} from "@/lib/localStorage";

function isValidUserProfile(raw: unknown): raw is UserProfile {
  if (!raw || typeof raw !== "object") return false;
  const record = raw as Record<string, unknown>;
  return (
    typeof record.id === "string" &&
    record.id.trim() !== "" &&
    typeof record.email === "string" &&
    (record.role === "customer" || record.role === "admin")
  );
}

function sanitizeAddress(raw: unknown): Address | null {
  if (!raw || typeof raw !== "object") return null;
  const record = raw as Record<string, unknown>;
  if (
    typeof record.id !== "string" ||
    record.id.trim() === "" ||
    typeof record.recipientName !== "string" ||
    typeof record.addressLine1 !== "string" ||
    typeof record.city !== "string"
  ) {
    return null;
  }
  return record as unknown as Address;
}

function sanitizeOrder(raw: unknown): Order | null {
  if (!raw || typeof raw !== "object") return null;
  const record = raw as Record<string, unknown>;
  if (
    typeof record.id !== "string" ||
    typeof record.orderNumber !== "string" ||
    !Array.isArray(record.items)
  ) {
    return null;
  }
  return record as unknown as Order;
}

const INITIAL_SEED_ORDERS: Order[] = [
  {
    id: "ord-seed-1",
    orderNumber: "RD-2026-1049",
    userId: "usr-demo",
    items: [
      {
        id: "item-seed-1",
        productId: "dress-1",
        productName: "The Rosewood Silk Gown",
        slug: "rosewood-silk-gown",
        image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=1200&q=85",
        size: "M",
        unitPriceInr: 28500,
        quantity: 1,
        totalPriceInr: 28500,
      },
    ],
    subtotalInr: 28500,
    discountInr: 2850,
    shippingFeeInr: 0,
    totalInr: 25650,
    currentStatus: "in_stitching_preparing",
    paymentStatus: "captured",
    paymentMethod: "razorpay",
    razorpayPaymentId: "pay_Ok98418Jb201",
    courierName: "Blue Dart Express Air",
    trackingCarrier: "Blue Dart Express Air",
    trackingId: "BDE-84920194",
    trackingNumber: "BDE-84920194",
    trackingUrl: "https://www.bluedart.com/tracking?awb=BDE-84920194",
    estimatedDelivery: new Date(Date.now() + 4 * 86400000).toISOString(),
    shippingAddress: {
      id: "addr-seed-1",
      userId: "usr-demo",
      recipientName: "Priya Sharma",
      phone: "+91 98765 43210",
      addressLine1: "42, Altamount Road, Cumballa Hill",
      addressLine2: "Apt 12B, Regency Towers",
      city: "Mumbai",
      state: "Maharashtra",
      postalCode: "400026",
      isDefault: true,
    },
    trackingEvents: [
      {
        id: "evt-1",
        status: "placed",
        title: "Order Placed & Payment Captured",
        description: "Razorpay payment verified. Production ticket dispatched to studio.",
        location: "Ramya Studio, Bandra, Mumbai",
        timestamp: new Date(Date.now() - 48 * 3600000).toISOString(),
      },
      {
        id: "evt-2",
        status: "confirmed",
        title: "Pattern Verification & Fabric Sourced",
        description: "Pure mulberry silk inspected for thread density and grain integrity.",
        location: "Mumbai Design Studio",
        timestamp: new Date(Date.now() - 24 * 3600000).toISOString(),
      },
      {
        id: "evt-3",
        status: "in_stitching_preparing",
        title: "In Stitching / Tailoring",
        description: "Artisans hand-pleating silk flounces and tailoring custom fit details.",
        location: "Ramya Studio Workshop, Mumbai",
        timestamp: new Date(Date.now() - 6 * 3600000).toISOString(),
      },
    ],
    createdAt: new Date(Date.now() - 48 * 3600000).toISOString(),
  },
  {
    id: "ord-seed-2",
    orderNumber: "RD-2026-1035",
    userId: "usr-demo",
    items: [
      {
        id: "item-seed-2",
        productId: "dress-2",
        productName: "The Chandni Pearl Column Dress",
        slug: "chandni-pearl-column-dress",
        image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=1200&q=85",
        size: "S",
        unitPriceInr: 32000,
        quantity: 1,
        totalPriceInr: 32000,
      },
    ],
    subtotalInr: 32000,
    discountInr: 0,
    shippingFeeInr: 0,
    totalInr: 32000,
    currentStatus: "delivered",
    paymentStatus: "captured",
    paymentMethod: "razorpay",
    razorpayPaymentId: "pay_Jn77124Ka891",
    courierName: "Delhivery Surface Express",
    trackingCarrier: "Delhivery Surface Express",
    trackingId: "DEL-99182371",
    trackingNumber: "DEL-99182371",
    trackingUrl: "https://www.delhivery.com/track/package/DEL-99182371",
    estimatedDelivery: new Date(Date.now() - 24 * 3600000).toISOString(),
    shippingAddress: {
      id: "addr-seed-1",
      userId: "usr-demo",
      recipientName: "Priya Sharma",
      phone: "+91 98765 43210",
      addressLine1: "42, Altamount Road, Cumballa Hill",
      addressLine2: "Apt 12B, Regency Towers",
      city: "Mumbai",
      state: "Maharashtra",
      postalCode: "400026",
      isDefault: true,
    },
    trackingEvents: [
      {
        id: "evt-201",
        status: "placed",
        title: "Order Placed",
        description: "Order reserved and scheduled for tailoring.",
        location: "Mumbai",
        timestamp: new Date(Date.now() - 10 * 86400000).toISOString(),
      },
      {
        id: "evt-202",
        status: "tailoring_in_progress",
        title: "Garment Sculpted",
        description: "Hand-applied seed pearls and pearl embellishments.",
        location: "Mumbai Studio",
        timestamp: new Date(Date.now() - 7 * 86400000).toISOString(),
      },
      {
        id: "evt-203",
        status: "quality_check",
        title: "Quality Sign-off",
        description: "Passed 18-point seam, lining, and drape inspection.",
        location: "Ramya Studio QA",
        timestamp: new Date(Date.now() - 4 * 86400000).toISOString(),
      },
      {
        id: "evt-204",
        status: "shipped",
        title: "Handed to Courier",
        description: "Dispatched in signature keepsake box via Delhivery.",
        location: "Mumbai Hub",
        timestamp: new Date(Date.now() - 3 * 86400000).toISOString(),
      },
      {
        id: "evt-205",
        status: "delivered",
        title: "Delivered & Signed",
        description: "Delivered to recipient with signature confirmation.",
        location: "Mumbai 400026",
        timestamp: new Date(Date.now() - 1 * 86400000).toISOString(),
      },
    ],
    createdAt: new Date(Date.now() - 10 * 86400000).toISOString(),
  },
];

interface AuthContextType {
  user: UserProfile | null;
  addresses: Address[];
  orders: Order[];
  isLoading: boolean;
  isGuestCheckout: boolean;
  isAuthModalOpen: boolean;
  returnUrlAfterAuth: string | null;
  openAuthModal: (returnUrl?: string) => void;
  closeAuthModal: () => void;
  continueAsGuest: () => void;
  sendEmailOtp: (email: string) => Promise<{ success: boolean; message: string }>;
  verifyEmailOtp: (email: string, token: string) => Promise<{ success: boolean; message: string }>;
  sendPhoneOtp: (phone: string) => Promise<{ success: boolean; message: string }>;
  verifyPhoneOtp: (phone: string, token: string) => Promise<{ success: boolean; message: string }>;
  signInWithGoogle: (returnUrl?: string) => Promise<void>;
  signOut: () => Promise<void>;
  updateProfile: (fullName: string, phone: string) => Promise<void>;
  saveAddress: (address: Omit<Address, "id" | "userId">) => Promise<Address>;
  deleteAddress: (id: string) => Promise<void>;
  setDefaultAddress: (id: string) => Promise<void>;
  recordOrder: (order: Order) => void;
  updateOrderStatus: (orderNumber: string, status: OrderStatus, trackingCarrier?: string, trackingNumber?: string, trackingUrl?: string) => Promise<void>;
  cancelOrder: (orderNumber: string, reason: string) => Promise<boolean>;
  requestReturn: (orderNumber: string, reason: string, details?: string, returnType?: "return" | "exchange") => Promise<boolean>;
  reorderItems: (orderNumber: string) => Promise<{ success: boolean; itemCount: number }>;
  getOrder: (idOrOrderNumber: string) => Order | undefined;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isGuestCheckout, setIsGuestCheckout] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [returnUrlAfterAuth, setReturnUrlAfterAuth] = useState<string | null>(null);

  const { mergeGuestCartWithUser, addItem, openCart } = useCart();
  const { mergeGuestWishlistWithUser, switchToGuestWishlist } = useWishlist();

  // Helper to map Supabase user to UserProfile
  const mapSupabaseUser = (authUser: any): UserProfile => ({
    id: authUser.id,
    email: authUser.email || "",
    fullName:
      authUser.user_metadata?.full_name ||
      authUser.user_metadata?.name ||
      authUser.user_metadata?.preferred_username ||
      authUser.email?.split("@")[0] ||
      "Valued Customer",
    phone: authUser.phone || authUser.user_metadata?.phone || "",
    role: (authUser.user_metadata?.role as "customer" | "admin") || "customer",
  });

  // Load user session from Supabase or localStorage
  useEffect(() => {
    let authSubscription: { unsubscribe: () => void } | null = null;

    const initAuth = async () => {
      try {
        const storedGuest = safeGetSessionItem("ramya_guest_checkout") === "true";

        if (isSupabaseConfigured()) {
          const supabase = createClient();

          // 1. Initial active session check
          const {
            data: { session },
          } = await supabase.auth.getSession();
          if (session?.user) {
            const profile = mapSupabaseUser(session.user);
            setUser(profile);
            setIsGuestCheckout(false);
            safeRemoveSessionItem("ramya_guest_checkout");
            safeSetStorageJSON("ramya_user", profile);
            await mergeGuestCartWithUser(profile.id);
            await mergeGuestWishlistWithUser(
              profile.id,
              session.user.user_metadata?.wishlist
            );
          } else {
            const storedUser = safeGetStorageJSON<UserProfile | null>(
              "ramya_user",
              null,
              isValidUserProfile
            );
            if (storedUser) {
              setUser(storedUser);
              setIsGuestCheckout(false);
              await mergeGuestCartWithUser(storedUser.id);
              await mergeGuestWishlistWithUser(storedUser.id);
            } else if (storedGuest) {
              setIsGuestCheckout(true);
            }
          }

          const storedAddresses = safeGetStorageArray(
            "ramya_addresses",
            sanitizeAddress
          );
          if (storedAddresses.length > 0) {
            setAddresses(storedAddresses);
          }

          // 2. Real-time auth state listener for Google OAuth callbacks and token refreshes
          const {
            data: { subscription },
          } = supabase.auth.onAuthStateChange(async (event, currentSession) => {
            if (currentSession?.user) {
              const profile = mapSupabaseUser(currentSession.user);
              setUser(profile);
              setIsGuestCheckout(false);
              safeRemoveSessionItem("ramya_guest_checkout");
              safeSetStorageJSON("ramya_user", profile);
              if (event !== "USER_UPDATED") {
                await mergeGuestCartWithUser(profile.id);
                await mergeGuestWishlistWithUser(
                  profile.id,
                  currentSession.user.user_metadata?.wishlist
                );
              }
            } else if (event === "SIGNED_OUT") {
              setUser(null);
              setIsGuestCheckout(false);
              safeRemoveSessionItem("ramya_guest_checkout");
              safeRemoveStorageItem("ramya_user");
              switchToGuestWishlist();
            }
          });
          authSubscription = subscription;
        } else {
          // Graceful fallback for local development without live Supabase API key
          const storedUser = safeGetStorageJSON<UserProfile | null>(
            "ramya_user",
            null,
            isValidUserProfile
          );
          if (storedUser) {
            setUser(storedUser);
            setIsGuestCheckout(false);
            await mergeGuestCartWithUser(storedUser.id);
            await mergeGuestWishlistWithUser(storedUser.id);
          } else if (storedGuest) {
            setIsGuestCheckout(true);
          }
          const storedAddresses = safeGetStorageArray(
            "ramya_addresses",
            sanitizeAddress
          );
          if (storedAddresses.length > 0) {
            setAddresses(storedAddresses);
          }
          const storedOrders = safeGetStorageArray("ramya_orders", sanitizeOrder);
          if (storedOrders.length > 0) {
            setOrders(storedOrders);
          } else {
            setOrders(INITIAL_SEED_ORDERS);
            safeSetStorageJSON("ramya_orders", INITIAL_SEED_ORDERS);
          }
        }
      } catch (err) {
        console.error("Auth initialization error", err);
      } finally {
        setIsLoading(false);
      }
    };

    initAuth();

    return () => {
      authSubscription?.unsubscribe();
    };
  }, [mergeGuestCartWithUser, mergeGuestWishlistWithUser, switchToGuestWishlist]);

  // Supabase Realtime channel subscription + cross-tab storage sync
  useEffect(() => {
    // 1. Cross-tab storage listener
    const handleStorage = (e: StorageEvent) => {
      if (e.key === "ramya_orders" && e.newValue) {
        const parsed = safeParseJSON<unknown[]>(
          e.newValue,
          [],
          (val): val is unknown[] => Array.isArray(val)
        );
        const valid = parsed
          .map(sanitizeOrder)
          .filter((o): o is Order => o !== null);
        if (valid.length > 0) {
          setOrders(valid);
        }
      }
    };
    window.addEventListener("storage", handleStorage);

    // 2. Supabase Realtime Channel
    let supabaseChannel: any = null;
    if (isSupabaseConfigured()) {
      const supabase = createClient();
      supabaseChannel = supabase
        .channel("customer-orders-realtime")
        .on(
          "postgres_changes",
          { event: "*", schema: "public", table: "orders" },
          (payload: any) => {
            if (payload.new && payload.new.order_number) {
              setOrders((prev) => {
                const updated = prev.map((ord) => {
                  if (
                    ord.orderNumber === payload.new.order_number ||
                    ord.id === payload.new.id
                  ) {
                    return {
                      ...ord,
                      currentStatus: payload.new.current_status,
                      courierName: payload.new.courier_name || ord.courierName,
                      trackingCarrier:
                        payload.new.courier_name || ord.trackingCarrier,
                      trackingId: payload.new.tracking_id || ord.trackingId,
                      trackingNumber:
                        payload.new.tracking_id || ord.trackingNumber,
                      trackingUrl: payload.new.tracking_url || ord.trackingUrl,
                      estimatedDelivery:
                        payload.new.estimated_delivery_date ||
                        ord.estimatedDelivery,
                    };
                  }
                  return ord;
                });
                safeSetStorageJSON("ramya_orders", updated);
                return updated;
              });
            }
          }
        )
        .subscribe();
    }

    return () => {
      window.removeEventListener("storage", handleStorage);
      if (supabaseChannel && isSupabaseConfigured()) {
        const supabase = createClient();
        supabase.removeChannel(supabaseChannel);
      }
    };
  }, []);

  const openAuthModal = useCallback((returnUrl?: string) => {
    if (returnUrl) setReturnUrlAfterAuth(returnUrl);
    setIsAuthModalOpen(true);
  }, []);

  const closeAuthModal = useCallback(() => {
    setIsAuthModalOpen(false);
    setReturnUrlAfterAuth(null);
  }, []);

  const continueAsGuest = useCallback(() => {
    setIsGuestCheckout(true);
    safeSetSessionItem("ramya_guest_checkout", "true");
    setIsAuthModalOpen(false);
    setReturnUrlAfterAuth(null);
  }, []);

  const completeLogin = async (profile: UserProfile, remoteWishlist?: unknown) => {
    setUser(profile);
    setIsGuestCheckout(false);
    safeRemoveSessionItem("ramya_guest_checkout");
    safeSetStorageJSON("ramya_user", profile);

    // Seed sample address if user has none
    const existingAddresses = safeGetStorageArray("ramya_addresses", sanitizeAddress);
    if (existingAddresses.length === 0) {
      const defaultAddr: Address = {
        id: "addr-1",
        userId: profile.id,
        recipientName: profile.fullName || "Valued Customer",
        phone: profile.phone || "",
        addressLine1: "42, Altamount Road, Cumballa Hill",
        addressLine2: "Apt 12B, Regency Towers",
        city: "Mumbai",
        state: "Maharashtra",
        postalCode: "400026",
        isDefault: true,
      };
      setAddresses([defaultAddr]);
      safeSetStorageJSON("ramya_addresses", [defaultAddr]);
    }

    // Seed sample order in history for luxury experience
    const existingOrders = safeGetStorageArray("ramya_orders", sanitizeOrder);
    if (existingOrders.length === 0) {
      const sampleOrder: Order = {
        id: "ord-1",
        orderNumber: "RD-2026-1049",
        userId: profile.id,
        items: [
          {
            id: "ord-item-1",
            productId: "dress-2",
            productName: "Noor Velvet Corset Midi",
            slug: "noor-velvet-corset-midi",
            image: "https://images.unsplash.com/photo-1568252542512-9fe8fe9c87bb?auto=format&fit=crop&w=600&q=80",
            size: "M",
            unitPriceInr: 31500,
            quantity: 1,
            totalPriceInr: 31500,
          },
        ],
        subtotalInr: 31500,
        discountInr: 0,
        shippingFeeInr: 0,
        totalInr: 31500,
        shippingAddress: {
          id: "addr-1",
          userId: profile.id,
          recipientName: profile.fullName || "Priya Sharma",
          phone: "+91 98765 43210",
          addressLine1: "42, Altamount Road, Cumballa Hill",
          city: "Mumbai",
          state: "Maharashtra",
          postalCode: "400026",
          isDefault: true,
        },
        currentStatus: "tailoring_in_progress",
        paymentStatus: "captured",
        razorpayPaymentId: "pay_sample_12345",
        createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
      };
      setOrders([sampleOrder]);
      safeSetStorageJSON("ramya_orders", [sampleOrder]);
    }

    // Automatically merge guest cart & wishlist
    await mergeGuestCartWithUser(profile.id);
    await mergeGuestWishlistWithUser(profile.id, remoteWishlist);
  };

  const sendEmailOtp = async (email: string) => {
    try {
      if (isSupabaseConfigured()) {
        const supabase = createClient();
        const { error } = await supabase.auth.signInWithOtp({
          email: email.trim(),
        });
        if (error) return { success: false, message: error.message };
      }
      return {
        success: true,
        message: `A 6-digit login code has been sent to ${email}.`,
      };
    } catch (e: any) {
      return { success: false, message: e.message || "Failed to send OTP." };
    }
  };

  const verifyEmailOtp = async (email: string, token: string) => {
    try {
      if (isSupabaseConfigured()) {
        const supabase = createClient();
        const { data, error } = await supabase.auth.verifyOtp({
          email: email.trim(),
          token: token.trim(),
          type: "email",
        });
        if (error) return { success: false, message: error.message };
        if (data.user) {
          const profile: UserProfile = {
            id: data.user.id,
            email: data.user.email || email,
            fullName: data.user.user_metadata?.full_name || "",
            phone: data.user.phone || "",
            role: "customer",
          };
          await completeLogin(profile, data.user.user_metadata?.wishlist);
          return { success: true, message: "Welcome to Ramya Designs." };
        }
      } else {
        // Mock OTP verification (accepts standard "123456" or any 6-digit OTP)
        if (token.trim().length === 6) {
          const normalizedEmail = email.trim().toLowerCase();
          const deterministicId = `user-${normalizedEmail.replace(/[^a-z0-9@._-]/g, "")}`;
          const profile: UserProfile = {
            id: deterministicId,
            email: normalizedEmail,
            fullName: email
              .split("@")[0]
              .replace(/[._]/g, " ")
              .replace(/\b\w/g, (l) => l.toUpperCase()),
            phone: "+91 98765 43210",
            role: "customer",
          };
          await completeLogin(profile);
          return { success: true, message: "Welcome to Ramya Designs." };
        } else {
          return { success: false, message: "Please enter a valid 6-digit OTP." };
        }
      }
      return { success: false, message: "OTP verification failed. Please retry." };
    } catch (e: any) {
      return { success: false, message: e.message || "Invalid OTP." };
    }
  };

  const sendPhoneOtp = async (phone: string) => {
    try {
      if (isSupabaseConfigured()) {
        const supabase = createClient();
        const { error } = await supabase.auth.signInWithOtp({
          phone: phone.trim(),
        });
        if (error) return { success: false, message: error.message };
      }
      return {
        success: true,
        message: `A 6-digit OTP has been sent to ${phone}.`,
      };
    } catch (e: any) {
      return { success: false, message: e.message || "Failed to send OTP." };
    }
  };

  const verifyPhoneOtp = async (phone: string, token: string) => {
    try {
      if (isSupabaseConfigured()) {
        const supabase = createClient();
        const { data, error } = await supabase.auth.verifyOtp({
          phone: phone.trim(),
          token: token.trim(),
          type: "sms",
        });
        if (error) return { success: false, message: error.message };
        if (data.user) {
          const profile: UserProfile = {
            id: data.user.id,
            email:
              data.user.email ||
              `${phone.replace(/\D/g, "")}@phone.ramyadesigns.com`,
            fullName: data.user.user_metadata?.full_name || "Valued Customer",
            phone: data.user.phone || phone.trim(),
            role: "customer",
          };
          await completeLogin(profile, data.user.user_metadata?.wishlist);
          return { success: true, message: "Welcome to Ramya Designs." };
        }
        return { success: false, message: "OTP verification failed. Please retry." };
      } else {
        if (token.trim().length === 6) {
          const digits = phone.replace(/\D/g, "");
          const profile: UserProfile = {
            id: `user-phone-${digits}`,
            email: `${digits}@phone.ramyadesigns.com`,
            phone: phone.trim(),
            fullName: "Valued Customer",
            role: "customer",
          };
          await completeLogin(profile);
          return { success: true, message: "Phone verified successfully." };
        }
        return { success: false, message: "Please enter a valid 6-digit OTP." };
      }
    } catch (e: any) {
      return { success: false, message: e.message || "OTP verification failed." };
    }
  };

  const signInWithGoogle = async (returnUrl?: string) => {
    if (!isSupabaseConfigured()) {
      throw new Error(
        "Supabase and Google OAuth are not configured yet. Please configure NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local and enable Google in your Supabase Dashboard."
      );
    }

    const supabase = createClient();
    const targetUrl = returnUrl || returnUrlAfterAuth || "/account";
    const redirectTo = `${window.location.origin}/auth/callback?next=${encodeURIComponent(targetUrl)}`;

    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo,
        queryParams: {
          access_type: "offline",
          prompt: "select_account",
        },
      },
    });

    if (error) {
      throw new Error(error.message || "Failed to initiate Google sign in.");
    }

    if (data?.url) {
      window.location.href = data.url;
    }
  };

  const signOut = async () => {
    try {
      if (isSupabaseConfigured()) {
        const supabase = createClient();
        await supabase.auth.signOut();
      }
    } catch (err) {
      console.error("Sign out error", err);
    } finally {
      setUser(null);
      setIsGuestCheckout(false);
      safeRemoveSessionItem("ramya_guest_checkout");
      safeRemoveStorageItem("ramya_user");
      switchToGuestWishlist();
    }
  };

  const updateProfile = async (fullName: string, phone: string) => {
    if (!user) return;
    const updated: UserProfile = { ...user, fullName, phone };
    setUser(updated);
    safeSetStorageJSON("ramya_user", updated);
  };

  const saveAddress = async (newAddr: Omit<Address, "id" | "userId">): Promise<Address> => {
    const isGuestSession =
      isGuestCheckout ||
      safeGetSessionItem("ramya_guest_checkout") === "true";
    if (!user && !isGuestSession) {
      throw new Error("User must be logged in to save address");
    }
    const address: Address = {
      ...newAddr,
      id: "addr-" + Date.now(),
      userId: user?.id || "guest",
    };

    setAddresses((prev) => {
      let updated = [...prev];
      if (address.isDefault) {
        updated = updated.map((a) => ({ ...a, isDefault: false }));
      }
      updated.push(address);
      safeSetStorageJSON("ramya_addresses", updated);
      return updated;
    });

    return address;
  };

  const deleteAddress = async (id: string) => {
    setAddresses((prev) => {
      const updated = prev.filter((a) => a.id !== id);
      safeSetStorageJSON("ramya_addresses", updated);
      return updated;
    });
  };

  const setDefaultAddress = async (id: string) => {
    setAddresses((prev) => {
      const updated = prev.map((a) => ({
        ...a,
        isDefault: a.id === id,
      }));
      safeSetStorageJSON("ramya_addresses", updated);
      return updated;
    });
  };

  const recordOrder = (order: Order) => {
    setOrders((prev) => {
      const updated = [order, ...prev.filter((o) => o.orderNumber !== order.orderNumber)];
      safeSetStorageJSON("ramya_orders", updated);
      return updated;
    });
  };

  const updateOrderStatus = async (
    orderNumber: string,
    status: OrderStatus,
    trackingCarrier?: string,
    trackingNumber?: string,
    trackingUrl?: string
  ) => {
    let targetOrder: Order | undefined;
    setOrders((prev) => {
      const updated = prev.map((ord) => {
        if (ord.orderNumber === orderNumber || ord.id === orderNumber) {
          const newEvent: OrderTrackingEvent = {
            id: "evt-" + Date.now(),
            status,
            title: `Order marked as ${status.replace(/_/g, " ")}`,
            description: `Updated by Ramya Studio Management`,
            location: "Ramya Studio, Mumbai",
            timestamp: new Date().toISOString(),
            createdAt: new Date().toISOString(),
          };
          const resolvedCarrier = trackingCarrier || ord.courierName || ord.trackingCarrier;
          const resolvedAwb = trackingNumber || ord.trackingId || ord.trackingNumber;
          const resolvedUrl =
            trackingUrl ||
            ord.trackingUrl ||
            (resolvedAwb
              ? `https://www.bluedart.com/tracking?awb=${resolvedAwb}`
              : undefined);

          const updatedOrd: Order = {
            ...ord,
            currentStatus: status,
            courierName: resolvedCarrier,
            trackingCarrier: resolvedCarrier,
            trackingId: resolvedAwb,
            trackingNumber: resolvedAwb,
            trackingUrl: resolvedUrl,
            trackingEvents: [...(ord.trackingEvents || []), newEvent],
            statusHistory: [...(ord.statusHistory || []), newEvent],
          };
          targetOrder = updatedOrd;
          return updatedOrd;
        }
        return ord;
      });
      safeSetStorageJSON("ramya_orders", updated);
      return updated;
    });

    // Background call to notification service (Email + WhatsApp)
    if (targetOrder) {
      try {
        fetch("/api/notifications/order-status", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            orderNumber: (targetOrder as Order).orderNumber,
            customerName:
              (targetOrder as Order).shippingAddress?.recipientName ||
              user?.fullName ||
              "Valued Customer",
            customerEmail: user?.email || "customer@example.com",
            customerPhone:
              (targetOrder as Order).shippingAddress?.phone || user?.phone,
            newStatus: status,
            courierName: (targetOrder as Order).courierName,
            trackingId: (targetOrder as Order).trackingId,
            trackingUrl: (targetOrder as Order).trackingUrl,
            totalInr: (targetOrder as Order).totalInr,
          }),
        }).catch(() => {});
      } catch {}
    }
  };

  const cancelOrder = async (orderNumber: string, reason: string): Promise<boolean> => {
    let success = false;
    setOrders((prev) => {
      const updated = prev.map((ord) => {
        if (ord.orderNumber === orderNumber || ord.id === orderNumber) {
          success = true;
          const cancelEvent: OrderTrackingEvent = {
            id: "evt-" + Date.now(),
            status: "cancelled",
            title: "Order Cancelled",
            description: `Reason: ${reason}`,
            timestamp: new Date().toISOString(),
            createdAt: new Date().toISOString(),
          };
          return {
            ...ord,
            currentStatus: "cancelled" as OrderStatus,
            cancelReason: reason,
            cancellationReason: reason,
            trackingEvents: [...(ord.trackingEvents || []), cancelEvent],
            statusHistory: [...(ord.statusHistory || []), cancelEvent],
          };
        }
        return ord;
      });
      safeSetStorageJSON("ramya_orders", updated);
      return updated;
    });
    return success;
  };

  const requestReturn = async (
    orderNumber: string,
    reason: string,
    details?: string,
    returnType: "return" | "exchange" = "return"
  ): Promise<boolean> => {
    let success = false;
    setOrders((prev) => {
      const updated = prev.map((ord) => {
        if (ord.orderNumber === orderNumber || ord.id === orderNumber) {
          success = true;
          const returnEvent: OrderTrackingEvent = {
            id: "evt-" + Date.now(),
            status: "return_requested" as OrderStatus,
            title: returnType === "exchange" ? "Bespoke Exchange Requested" : "Return & Alteration Requested",
            description: `Reason: ${reason}. ${details ? `Details: ${details}` : ""}`,
            timestamp: new Date().toISOString(),
            createdAt: new Date().toISOString(),
          };
          return {
            ...ord,
            currentStatus: "return_requested" as OrderStatus,
            returnReason: reason,
            returnType,
            returnStatus: "requested" as const,
            trackingEvents: [...(ord.trackingEvents || []), returnEvent],
            statusHistory: [...(ord.statusHistory || []), returnEvent],
          };
        }
        return ord;
      });
      safeSetStorageJSON("ramya_orders", updated);
      return updated;
    });
    return success;
  };

  const reorderItems = async (
    orderNumber: string
  ): Promise<{ success: boolean; itemCount: number }> => {
    const target = orders.find(
      (o) => o.orderNumber === orderNumber || o.id === orderNumber
    );
    if (!target || target.items.length === 0) return { success: false, itemCount: 0 };

    for (const it of target.items) {
      const product = ALL_PRODUCTS.find((p) => p.id === it.productId);
      addItem({
        productId: it.productId,
        productName: it.productName,
        slug: it.slug,
        image: it.image,
        size: it.size,
        color: it.color || product?.colors?.[0]?.name,
        priceInr: it.unitPriceInr,
        quantity: it.quantity,
        customMeasurements: it.customMeasurements,
        maxStock: 10,
      });
    }
    openCart();
    return { success: true, itemCount: target.items.length };
  };

  const getOrder = (idOrOrderNumber: string): Order | undefined => {
    return orders.find(
      (o) => o.orderNumber === idOrOrderNumber || o.id === idOrOrderNumber
    );
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        addresses,
        orders,
        isLoading,
        isGuestCheckout,
        isAuthModalOpen,
        returnUrlAfterAuth,
        openAuthModal,
        closeAuthModal,
        continueAsGuest,
        sendEmailOtp,
        verifyEmailOtp,
        sendPhoneOtp,
        verifyPhoneOtp,
        signInWithGoogle,
        signOut,
        updateProfile,
        saveAddress,
        deleteAddress,
        setDefaultAddress,
        recordOrder,
        updateOrderStatus,
        cancelOrder,
        requestReturn,
        reorderItems,
        getOrder,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
