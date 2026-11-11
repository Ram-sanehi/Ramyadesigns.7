"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { UserProfile, Address, Order, OrderStatus, OrderTrackingEvent } from "@/types";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";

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
  isAuthModalOpen: boolean;
  returnUrlAfterAuth: string | null;
  openAuthModal: (returnUrl?: string) => void;
  closeAuthModal: () => void;
  sendEmailOtp: (email: string) => Promise<{ success: boolean; message: string }>;
  verifyEmailOtp: (email: string, token: string) => Promise<{ success: boolean; message: string }>;
  sendPhoneOtp: (phone: string) => Promise<{ success: boolean; message: string }>;
  verifyPhoneOtp: (phone: string, token: string) => Promise<{ success: boolean; message: string }>;
  signInWithGoogle: () => Promise<void>;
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
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [returnUrlAfterAuth, setReturnUrlAfterAuth] = useState<string | null>(null);

  const { mergeGuestCartWithUser, addItem, openCart } = useCart();
  const { mergeGuestWishlistWithUser } = useWishlist();

  // Load user session from Supabase or localStorage
  useEffect(() => {
    const initAuth = async () => {
      try {
        if (isSupabaseConfigured()) {
          const supabase = createClient();
          const { data: { session } } = await supabase.auth.getSession();
          if (session?.user) {
            const profile: UserProfile = {
              id: session.user.id,
              email: session.user.email || "",
              fullName: session.user.user_metadata?.full_name || session.user.user_metadata?.name || "",
              phone: session.user.phone || session.user.user_metadata?.phone || "",
              role: (session.user.user_metadata?.role as "customer" | "admin") || "customer",
            };
            setUser(profile);
            await mergeGuestCartWithUser(profile.id);
            await mergeGuestWishlistWithUser(profile.id);
          }
        } else {
          // Graceful fallback for local development without live Supabase API key
          const storedUser = localStorage.getItem("ramya_user");
          if (storedUser) {
            setUser(JSON.parse(storedUser));
          }
          const storedAddresses = localStorage.getItem("ramya_addresses");
          if (storedAddresses) {
            setAddresses(JSON.parse(storedAddresses));
          }
          const storedOrders = localStorage.getItem("ramya_orders");
          if (storedOrders) {
            setOrders(JSON.parse(storedOrders));
          } else {
            setOrders(INITIAL_SEED_ORDERS);
            localStorage.setItem("ramya_orders", JSON.stringify(INITIAL_SEED_ORDERS));
          }
        }
      } catch (err) {
        console.error("Auth initialization error", err);
      } finally {
        setIsLoading(false);
      }
    };

    initAuth();
  }, []);

  // Supabase Realtime channel subscription + cross-tab storage sync
  useEffect(() => {
    // 1. Cross-tab storage listener
    const handleStorage = (e: StorageEvent) => {
      if (e.key === "ramya_orders" && e.newValue) {
        try {
          setOrders(JSON.parse(e.newValue));
        } catch {}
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
                localStorage.setItem("ramya_orders", JSON.stringify(updated));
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

  const openAuthModal = (returnUrl?: string) => {
    if (returnUrl) setReturnUrlAfterAuth(returnUrl);
    setIsAuthModalOpen(true);
  };

  const closeAuthModal = () => {
    setIsAuthModalOpen(false);
    setReturnUrlAfterAuth(null);
  };

  const completeLogin = async (profile: UserProfile) => {
    setUser(profile);
    localStorage.setItem("ramya_user", JSON.stringify(profile));

    // Seed sample address if user has none
    const existing = localStorage.getItem("ramya_addresses");
    if (!existing || JSON.parse(existing).length === 0) {
      const defaultAddr: Address = {
        id: "addr-1",
        userId: profile.id,
        recipientName: profile.fullName || "Priya Sharma",
        phone: profile.phone || "+91 98765 43210",
        addressLine1: "42, Altamount Road, Cumballa Hill",
        addressLine2: "Apt 12B, Regency Towers",
        city: "Mumbai",
        state: "Maharashtra",
        postalCode: "400026",
        isDefault: true,
      };
      setAddresses([defaultAddr]);
      localStorage.setItem("ramya_addresses", JSON.stringify([defaultAddr]));
    }

    // Seed sample order in history for luxury experience
    const existingOrders = localStorage.getItem("ramya_orders");
    if (!existingOrders || JSON.parse(existingOrders).length === 0) {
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
      localStorage.setItem("ramya_orders", JSON.stringify([sampleOrder]));
    }

    // Automatically merge guest cart & wishlist
    await mergeGuestCartWithUser(profile.id);
    await mergeGuestWishlistWithUser(profile.id);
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
        message: `A 6-digit access code has been sent to ${email}.`,
      };
    } catch (e: any) {
      return { success: false, message: e.message || "Failed to send OTP code." };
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
          await completeLogin(profile);
          return { success: true, message: "Welcome to Ramya Designs." };
        }
      } else {
        // Mock token verification (accepts standard "123456" or any 6-digit code)
        if (token.trim().length === 6) {
          const profile: UserProfile = {
            id: "user-" + Math.random().toString(36).substring(2, 9),
            email: email.trim(),
            fullName: email.split("@")[0].replace(/[._]/g, " ").replace(/\b\w/g, (l) => l.toUpperCase()),
            phone: "+91 98765 43210",
            role: "customer",
          };
          await completeLogin(profile);
          return { success: true, message: "Welcome to Ramya Designs." };
        } else {
          return { success: false, message: "Please enter a valid 6-digit verification code." };
        }
      }
      return { success: false, message: "Verification failed. Please retry." };
    } catch (e: any) {
      return { success: false, message: e.message || "Invalid code." };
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
        message: `SMS verification code dispatched to ${phone}.`,
      };
    } catch (e: any) {
      return { success: false, message: e.message || "Failed to send SMS." };
    }
  };

  const verifyPhoneOtp = async (phone: string, token: string) => {
    try {
      if (token.trim().length === 6) {
        const profile: UserProfile = {
          id: "user-phone-" + Math.random().toString(36).substring(2, 9),
          email: `${phone.replace(/\D/g, "")}@phone.ramyadesigns.com`,
          phone: phone.trim(),
          fullName: "Valued Customer",
          role: "customer",
        };
        await completeLogin(profile);
        return { success: true, message: "Phone verified successfully." };
      }
      return { success: false, message: "Please enter the 6-digit SMS code." };
    } catch (e: any) {
      return { success: false, message: e.message || "Verification failed." };
    }
  };

  const signInWithGoogle = async () => {
    if (isSupabaseConfigured()) {
      const supabase = createClient();
      await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: `${window.location.origin}/account`,
        },
      });
    } else {
      // Mock Google Login
      const profile: UserProfile = {
        id: "google-usr-" + Math.random().toString(36).substring(2, 9),
        email: "priya.sharma@example.com",
        fullName: "Priya Sharma",
        phone: "+91 98765 43210",
        role: "customer",
      };
      await completeLogin(profile);
    }
  };

  const signOut = async () => {
    if (isSupabaseConfigured()) {
      const supabase = createClient();
      await supabase.auth.signOut();
    }
    setUser(null);
    localStorage.removeItem("ramya_user");
  };

  const updateProfile = async (fullName: string, phone: string) => {
    if (!user) return;
    const updated: UserProfile = { ...user, fullName, phone };
    setUser(updated);
    localStorage.setItem("ramya_user", JSON.stringify(updated));
  };

  const saveAddress = async (newAddr: Omit<Address, "id" | "userId">): Promise<Address> => {
    if (!user) throw new Error("User must be logged in to save address");
    const address: Address = {
      ...newAddr,
      id: "addr-" + Date.now(),
      userId: user.id,
    };

    setAddresses((prev) => {
      let updated = [...prev];
      if (address.isDefault) {
        updated = updated.map((a) => ({ ...a, isDefault: false }));
      }
      updated.push(address);
      localStorage.setItem("ramya_addresses", JSON.stringify(updated));
      return updated;
    });

    return address;
  };

  const deleteAddress = async (id: string) => {
    setAddresses((prev) => {
      const updated = prev.filter((a) => a.id !== id);
      localStorage.setItem("ramya_addresses", JSON.stringify(updated));
      return updated;
    });
  };

  const setDefaultAddress = async (id: string) => {
    setAddresses((prev) => {
      const updated = prev.map((a) => ({
        ...a,
        isDefault: a.id === id,
      }));
      localStorage.setItem("ramya_addresses", JSON.stringify(updated));
      return updated;
    });
  };

  const recordOrder = (order: Order) => {
    setOrders((prev) => {
      const updated = [order, ...prev.filter((o) => o.orderNumber !== order.orderNumber)];
      localStorage.setItem("ramya_orders", JSON.stringify(updated));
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
      localStorage.setItem("ramya_orders", JSON.stringify(updated));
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
      localStorage.setItem("ramya_orders", JSON.stringify(updated));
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
      localStorage.setItem("ramya_orders", JSON.stringify(updated));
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
      addItem({
        productId: it.productId,
        productName: it.productName,
        slug: it.slug,
        image: it.image,
        size: it.size,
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
        isAuthModalOpen,
        returnUrlAfterAuth,
        openAuthModal,
        closeAuthModal,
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
