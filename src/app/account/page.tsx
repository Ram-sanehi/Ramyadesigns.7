"use client";

import React, { useState, useEffect, Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { useWishlist } from "@/context/WishlistContext";
import { useToast } from "@/components/ui/Toast";
import { formatINR } from "@/lib/utils";
import { isComingSoon } from "@/lib/site-mode";
import { Price } from "@/components/price";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Modal } from "@/components/ui/Modal";
import {
  User,
  ShoppingBag,
  Heart,
  MapPin,
  LogOut,
  Plus,
  Trash2,
  Clock,
  Sparkles,
  Package,
  CheckCircle2,
  Lock,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

function AccountContent() {
  const {
    user,
    addresses,
    orders,
    isLoading: authLoading,
    openAuthModal,
    signOut,
    updateProfile,
    saveAddress,
    deleteAddress,
    setDefaultAddress,
  } = useAuth();
  const { items: wishlistItems, moveToCart, removeFromWishlist } = useWishlist();
  const { toast } = useToast();
  const searchParams = useSearchParams();

  const [activeTab, setActiveTab] = useState<"orders" | "addresses" | "wishlist" | "profile">("orders");
  const [isNewAddressModalOpen, setIsNewAddressModalOpen] = useState(false);

  // Profile Form state
  const [fullName, setFullName] = useState(user?.fullName || "");
  const [phone, setPhone] = useState(user?.phone || "");
  const [isUpdatingProfile, setIsUpdatingProfile] = useState(false);

  // New Address Form state
  const [recipientName, setRecipientName] = useState("");
  const [addrPhone, setAddrPhone] = useState("");
  const [line1, setLine1] = useState("");
  const [line2, setLine2] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("Maharashtra");
  const [postalCode, setPostalCode] = useState("");

  useEffect(() => {
    if (user) {
      setFullName(user.fullName || "");
      setPhone(user.phone || "");
    }
  }, [user]);

  // Order success alert if redirected from checkout
  const orderSuccess = searchParams.get("orderSuccess");
  useEffect(() => {
    if (orderSuccess) {
      toast({
        title: "Order Placed Successfully",
        message: `Order #${orderSuccess} has been received and is being prepared in our studio.`,
        type: "success",
      });
    }
  }, [orderSuccess, toast]);

  // Auth error alert if redirected from OAuth callback failure
  const authError = searchParams.get("error");
  useEffect(() => {
    if (authError) {
      toast({
        title: "Google Authentication Failed",
        message:
          authError === "auth_callback_failed"
            ? "Could not verify Google authentication. Please check your Supabase credentials in .env.local and ensure Google Provider is enabled in Supabase."
            : `Authentication error: ${authError}`,
        type: "error",
      });
    }
  }, [authError, toast]);

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsUpdatingProfile(true);
    await updateProfile(fullName, phone);
    setIsUpdatingProfile(false);
    toast({ title: "Profile Details Updated", type: "success" });
  };

  const handleAddAddress = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!recipientName || !addrPhone || !line1 || !city || !postalCode) {
      toast({ title: "Please fill all required address fields", type: "error" });
      return;
    }
    await saveAddress({
      recipientName,
      phone: addrPhone,
      addressLine1: line1,
      addressLine2: line2,
      city,
      state,
      postalCode,
      isDefault: addresses.length === 0,
    });
    setIsNewAddressModalOpen(false);
    setRecipientName("");
    setAddrPhone("");
    setLine1("");
    setLine2("");
    setCity("");
    setPostalCode("");
    toast({ title: "Address Saved", type: "success" });
  };

  const handleSignOut = async () => {
    await signOut();
    toast({ title: "Signed out successfully", type: "info" });
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-blush-50 flex items-center justify-center">
        <p className="font-serif text-2xl text-charcoal-900">Loading Your Account...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-blush-50 flex flex-col items-center justify-center p-6 text-center">
        <div className="w-16 h-16 rounded-full bg-tulip-100 flex items-center justify-center text-rose-600 mb-4">
          <User className="w-8 h-8 stroke-[1.5]" />
        </div>
        <h2 className="font-serif text-3xl sm:text-4xl text-charcoal-900 mb-2">
          Your Studio Account
        </h2>
        <p className="font-sans text-sm text-charcoal-600 max-w-md mb-8">
          Sign in to view your orders, stitching progress, saved addresses, and wishlist.
        </p>
        <Button variant="primary" size="lg" onClick={() => openAuthModal("/account")}>
          Sign In with Phone, Email OTP, or Google
        </Button>
      </div>
    );
  }

  const getStatusBadge = (status: string) => {
    const map: Record<string, { label: string; bg: string; text: string }> = {
      placed: { label: "Order Placed", bg: "bg-blue-50", text: "text-blue-700" },
      confirmed: { label: "Confirmed", bg: "bg-indigo-50", text: "text-indigo-700" },
      tailoring_in_progress: { label: "Tailoring in Progress", bg: "bg-rose-50", text: "text-rose-700" },
      quality_check: { label: "Quality Inspection", bg: "bg-amber-50", text: "text-amber-700" },
      shipped: { label: "In Transit", bg: "bg-purple-50", text: "text-purple-700" },
      delivered: { label: "Delivered", bg: "bg-emerald-50", text: "text-emerald-700" },
    };
    const s = map[status] || { label: status, bg: "bg-gray-50", text: "text-gray-700" };
    return (
      <span className={`px-3 py-1 rounded-full text-xs font-sans font-medium ${s.bg} ${s.text} border border-current/20`}>
        {s.label}
      </span>
    );
  };

  return (
    <div className="min-h-screen bg-blush-50 pb-28 pt-24 sm:pt-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Account Top Profile Banner */}
        <div className="p-6 sm:p-8 rounded-3xl bg-white border border-tulip-200/90 shadow-soft mb-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-rose-500 to-tulip-300 text-white flex items-center justify-center font-serif text-2xl font-semibold shadow-md">
              {user.fullName ? user.fullName[0].toUpperCase() : "R"}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-serif text-2xl sm:text-3xl text-charcoal-900">
                  {user.fullName || "Valued Customer"}
                </h1>
                <span className="text-[10px] uppercase font-sans tracking-widest text-rose-600 bg-tulip-100 px-2 py-0.5 rounded-full font-semibold">
                  {user.role === "admin" ? "Studio Admin" : "Studio Member"}
                </span>
              </div>
              <p className="font-sans text-xs text-charcoal-500 mt-0.5">
                {user.email} {user.phone && `• ${user.phone}`}
              </p>
            </div>
          </div>

          <Button variant="ghost" size="sm" onClick={handleSignOut} leftIcon={<LogOut className="w-4 h-4" />}>
            Sign Out
          </Button>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-tulip-200 gap-2 sm:gap-6 mb-10 overflow-x-auto scrollbar-none">
          {[
            { id: "orders", label: `Orders (${orders.length})`, icon: <Package className="w-4 h-4" /> },
            { id: "addresses", label: `Addresses (${addresses.length})`, icon: <MapPin className="w-4 h-4" /> },
            { id: "wishlist", label: `Wishlist (${wishlistItems.length})`, icon: <Heart className="w-4 h-4" /> },
            { id: "profile", label: "Profile Settings", icon: <User className="w-4 h-4" /> },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`py-3 px-3 sm:px-4 font-sans text-xs sm:text-sm tracking-subtle font-medium flex items-center gap-2 border-b-2 transition-all shrink-0 ${
                activeTab === tab.id
                  ? "border-rose-500 text-rose-600 font-semibold"
                  : "border-transparent text-charcoal-600 hover:text-charcoal-900"
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* TAB 1: ORDERS */}
        {activeTab === "orders" && (
          <div className="flex flex-col gap-6">
            {orders.length > 0 && (
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 sm:p-5 rounded-2xl border border-tulip-200 shadow-soft">
                <div>
                  <span className="font-serif text-lg text-charcoal-900 block">
                    Your Tailoring & Orders Console
                  </span>
                  <span className="font-sans text-xs text-charcoal-500">
                    Track live vertical milestones, manage returns/exchanges, or reorder.
                  </span>
                </div>
                <Link href="/account/orders">
                  <Button variant="secondary" size="sm" rightIcon={<ArrowRight className="w-3.5 h-3.5" />}>
                    Open Dedicated Orders Page
                  </Button>
                </Link>
              </div>
            )}

            {orders.length === 0 ? (
              <div className="p-6 sm:p-16 rounded-3xl bg-white border border-tulip-200 text-center flex flex-col items-center">
                <Package className="w-12 h-12 text-rose-300 mx-auto mb-3" />
                <h3 className="font-serif text-2xl text-charcoal-900 mb-1">No Orders Placed Yet</h3>
                <p className="font-sans text-xs text-charcoal-500 max-w-sm mx-auto mb-6">
                  Discover our seasonal collections and made-to-measure dresses.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full sm:w-auto">
                  <Link href="/shop" className="w-full sm:w-auto">
                    <Button
                      variant="primary"
                      className="w-full sm:w-auto sm:min-w-[220px] whitespace-nowrap"
                    >
                      Explore Shop
                    </Button>
                  </Link>
                  <Link href="/shop?category=bridal-festive" className="w-full sm:w-auto">
                    <Button
                      variant="secondary"
                      className="w-full sm:w-auto sm:min-w-[220px] whitespace-nowrap"
                    >
                      Browse Bridal &amp; Festive
                    </Button>
                  </Link>
                </div>
              </div>
            ) : (
              orders.map((ord) => (
                <div key={ord.id} className="bg-white rounded-3xl border border-tulip-200 shadow-soft p-6 sm:p-8">
                  {/* Order Top Bar */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-tulip-100 gap-4">
                    <div>
                      <div className="flex items-center gap-3">
                        <span className="font-serif text-xl sm:text-2xl text-charcoal-900 font-medium">
                          Order #{ord.orderNumber}
                        </span>
                        {getStatusBadge(ord.currentStatus)}
                      </div>
                      <p className="font-sans text-xs text-charcoal-500 mt-1">
                        Placed on {new Date(ord.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}
                      </p>
                    </div>

                    <div className="text-right">
                      <span className="font-serif text-2xl font-bold text-charcoal-900">
                        {formatINR(ord.totalInr)}
                      </span>
                      <span className="block text-[11px] font-sans text-emerald-700 font-medium">
                        Payment Captured (Razorpay)
                      </span>
                    </div>
                  </div>

                  {/* Order Items */}
                  <div className="py-6 divide-y divide-tulip-100/60">
                    {ord.items.map((it) => (
                      <div key={it.id} className="py-4 first:pt-0 last:pb-0 flex gap-4 items-center">
                        <div className="relative w-16 h-22 rounded-xl overflow-hidden bg-tulip-100/50 shrink-0 border border-tulip-200/50">
                          <Image src={it.image} alt={it.productName} fill className="object-cover object-top" />
                        </div>
                        <div className="flex-1 font-sans text-xs">
                          <span className="font-serif text-base text-charcoal-900 block font-normal">
                            {it.productName}
                          </span>
                          <span className="text-charcoal-500">
                            Size: {it.size} • Qty: {it.quantity}
                          </span>
                        </div>
                        <span className="font-serif text-base font-medium text-charcoal-900">
                          {formatINR(it.totalPriceInr)}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Tailoring Progress Timeline */}
                  <div className="pt-6 border-t border-tulip-100">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-3">
                      <span className="text-xs font-sans uppercase tracking-widest font-semibold text-charcoal-800">
                        Tailoring & Delivery Progress
                      </span>
                      <div className="flex items-center gap-2">
                        <Link href={`/account/orders/${ord.orderNumber}`}>
                          <Button variant="primary" size="sm" rightIcon={<ArrowRight className="w-3.5 h-3.5" />}>
                            Track Order Details
                          </Button>
                        </Link>
                        <Link href={`/account/orders/${ord.orderNumber}/invoice`}>
                          <Button variant="secondary" size="sm">
                            Invoice
                          </Button>
                        </Link>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center text-xs font-sans">
                      <div className="p-3 rounded-xl bg-tulip-100 text-rose-700 border border-tulip-200">
                        <CheckCircle2 className="w-4 h-4 mx-auto mb-1 text-rose-600" />
                        <span className="font-medium">1. Order Placed</span>
                      </div>
                      <div className="p-3 rounded-xl bg-rose-500 text-white font-medium shadow-xs">
                        <Clock className="w-4 h-4 mx-auto mb-1 text-white animate-spin" />
                        <span>2. Master Tailoring</span>
                      </div>
                      <div className="p-3 rounded-xl bg-gray-50 text-charcoal-400 border border-gray-200">
                        <span>3. Quality Check</span>
                      </div>
                      <div className="p-3 rounded-xl bg-gray-50 text-charcoal-400 border border-gray-200">
                        <span>4. Express Courier</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* TAB 2: ADDRESSES */}
        {activeTab === "addresses" && (
          <div className="flex flex-col gap-6">
            <div className="flex justify-between items-center">
              <span className="font-serif text-2xl text-charcoal-900">Saved Delivery Addresses</span>
              <Button
                variant="primary"
                size="sm"
                onClick={() => setIsNewAddressModalOpen(true)}
                leftIcon={<Plus className="w-4 h-4" />}
              >
                Add New Address
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {addresses.map((addr) => (
                <div
                  key={addr.id}
                  className="p-6 rounded-3xl bg-white border border-tulip-200 shadow-soft flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-sans font-semibold text-sm text-charcoal-900">
                        {addr.recipientName}
                      </span>
                      {addr.isDefault && (
                        <span className="text-[10px] uppercase font-sans tracking-widest text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-full font-semibold">
                          Default Address
                        </span>
                      )}
                    </div>
                    <p className="font-sans text-xs text-charcoal-600 leading-relaxed">
                      {addr.addressLine1}
                      {addr.addressLine2 && `, ${addr.addressLine2}`}
                    </p>
                    <p className="font-sans text-xs text-charcoal-600">
                      {addr.city}, {addr.state} – {addr.postalCode}
                    </p>
                    <p className="font-sans text-xs text-charcoal-500 mt-2 font-light">
                      Contact: {addr.phone}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-4 mt-4 border-t border-tulip-100">
                    {!addr.isDefault ? (
                      <button
                        onClick={() => setDefaultAddress(addr.id)}
                        className="text-xs font-sans text-rose-600 hover:underline"
                      >
                        Set as Default
                      </button>
                    ) : <span />}

                    <button
                      onClick={() => deleteAddress(addr.id)}
                      className="text-xs font-sans text-charcoal-400 hover:text-red-500 transition-colors flex items-center gap-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: WISHLIST */}
        {activeTab === "wishlist" && (
          <div className="flex flex-col gap-6">
            <div className="flex justify-between items-center">
              <span className="font-serif text-2xl text-charcoal-900">
                Your Synced Wishlist ({wishlistItems.length})
              </span>
              <Link href="/wishlist">
                <Button variant="secondary" size="sm">Open Wishlist Page &rarr;</Button>
              </Link>
            </div>

            {wishlistItems.length === 0 ? (
              <div className="p-6 sm:p-16 rounded-3xl bg-white border border-tulip-200 text-center flex flex-col items-center">
                <Heart className="w-12 h-12 text-rose-300 mx-auto mb-3" />
                <h3 className="font-serif text-2xl text-charcoal-900 mb-1">Your Wishlist is Empty</h3>
                <p className="font-sans text-xs text-charcoal-500 max-w-sm mx-auto mb-6">
                  Save your favorite dresses to review them here anytime.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full sm:w-auto">
                  <Link href="/shop" className="w-full sm:w-auto">
                    <Button
                      variant="primary"
                      className="w-full sm:w-auto sm:min-w-[220px] whitespace-nowrap"
                    >
                      Explore Shop
                    </Button>
                  </Link>
                  <Link href="/shop?category=bridal-festive" className="w-full sm:w-auto">
                    <Button
                      variant="secondary"
                      className="w-full sm:w-auto sm:min-w-[220px] whitespace-nowrap"
                    >
                      Browse Bridal &amp; Festive
                    </Button>
                  </Link>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {wishlistItems.map((item) => (
                  <div key={item.productId} className="bg-white rounded-2xl overflow-hidden border border-tulip-200 shadow-soft p-4 flex flex-col justify-between">
                    <div>
                      <div className="relative aspect-[4/5] w-full rounded-xl overflow-hidden bg-[#FFF8F8] mb-3">
                        <Image src={item.image} alt={item.name} fill className="object-cover object-top" />
                      </div>
                      <h4 className="font-serif text-base text-charcoal-900 line-clamp-1">{item.name}</h4>
                      <div className="mt-1">
                        <Price
                          amount={item.discountedPriceInr || item.priceInr}
                          size="sm"
                          className={!isComingSoon ? "font-serif text-sm font-medium text-charcoal-900" : undefined}
                        />
                      </div>
                    </div>

                    <div className="flex gap-2 mt-4">
                      <Button
                        variant="primary"
                        size="sm"
                        onClick={() => moveToCart(item, "M")}
                        className="flex-1 text-xs"
                      >
                        Move to Bag
                      </Button>
                      <button
                        onClick={() => removeFromWishlist(item.productId)}
                        className="p-2 text-charcoal-400 hover:text-red-500 transition-colors"
                        aria-label="Remove"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 4: PROFILE SETTINGS */}
        {activeTab === "profile" && (
          <div className="max-w-xl mx-auto bg-white rounded-3xl border border-tulip-200 shadow-soft p-6 sm:p-8">
            <h3 className="font-serif text-2xl text-charcoal-900 mb-6">Personal Details</h3>
            <form onSubmit={handleUpdateProfile} className="flex flex-col gap-4">
              <Input
                label="Full Name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Priya Sharma"
              />
              <Input
                label="Registered Email"
                value={user.email}
                disabled
                helperText="Email is bound to your Supabase security token."
              />
              <Input
                label="Phone Number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98765 43210"
              />
              <div className="pt-2">
                <Button type="submit" variant="primary" isLoading={isUpdatingProfile} className="w-full justify-center">
                  Save Changes
                </Button>
              </div>
            </form>
          </div>
        )}
      </div>

      {/* New Address Modal */}
      <Modal
        isOpen={isNewAddressModalOpen}
        onClose={() => setIsNewAddressModalOpen(false)}
        title="Add New Shipping Address"
        subtitle="Saved to your private Supabase address book for white glove delivery."
        maxWidth="md"
      >
        <form onSubmit={handleAddAddress} className="flex flex-col gap-4 mt-2">
          <Input
            label="Recipient Full Name"
            placeholder="Priya Sharma"
            value={recipientName}
            onChange={(e) => setRecipientName(e.target.value)}
            required
          />
          <Input
            label="Phone Number"
            placeholder="+91 98765 43210"
            value={addrPhone}
            onChange={(e) => setAddrPhone(e.target.value)}
            required
          />
          <Input
            label="Address Line 1"
            placeholder="Flat 12B, Regency Towers"
            value={line1}
            onChange={(e) => setLine1(e.target.value)}
            required
          />
          <Input
            label="Address Line 2 (Optional)"
            placeholder="Altamount Road"
            value={line2}
            onChange={(e) => setLine2(e.target.value)}
          />
          <div className="grid grid-cols-3 gap-2">
            <Input label="City" placeholder="Mumbai" value={city} onChange={(e) => setCity(e.target.value)} required />
            <Input label="State" placeholder="Maharashtra" value={state} onChange={(e) => setState(e.target.value)} required />
            <Input label="PIN" maxLength={6} placeholder="400026" value={postalCode} onChange={(e) => setPostalCode(e.target.value)} required />
          </div>

          <div className="flex justify-end gap-2 mt-4">
            <Button type="button" variant="secondary" onClick={() => setIsNewAddressModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              Save Address
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

export default function AccountPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-blush-50 flex items-center justify-center">
          <p className="font-serif text-2xl text-charcoal-900">Loading Your Account...</p>
        </div>
      }
    >
      <AccountContent />
    </Suspense>
  );
}
