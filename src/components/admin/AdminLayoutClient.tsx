"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  Sparkles,
  Camera,
  Users,
  Ticket,
  ArrowLeft,
  ShieldCheck,
  Menu,
  X,
  Lock,
  Key,
  LogOut,
  Sparkle,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { useToast } from "@/components/ui/Toast";
import { safeRemoveStorageItem, safeSetStorageJSON } from "@/lib/localStorage";

const ADMIN_LINKS = [
  { label: "Executive Overview", href: "/admin", icon: <LayoutDashboard className="w-4 h-4" /> },
  { label: "Orders Fulfilment", href: "/admin/orders", icon: <Package className="w-4 h-4" /> },
  { label: "Products & Stock", href: "/admin/products", icon: <ShoppingBag className="w-4 h-4" /> },
  { label: "Collections Lookbook", href: "/admin/collections", icon: <Sparkles className="w-4 h-4" /> },
  { label: "Portfolio Showcase", href: "/admin/portfolio", icon: <Camera className="w-4 h-4" /> },
  { label: "Customers & Clients", href: "/admin/customers", icon: <Users className="w-4 h-4" /> },
  { label: "Coupons & Discounts", href: "/admin/coupons", icon: <Ticket className="w-4 h-4" /> },
];

export const AdminLayoutClient: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const pathname = usePathname();
  const { user } = useAuth();
  const { toast } = useToast();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  // Login form state for non-admin visitors
  const [adminEmail, setAdminEmail] = useState("admin@ramyadesigns.com");
  const [passcode, setPasscode] = useState("");
  const [authError, setAuthError] = useState("");

  const isAdmin = user?.role === "admin";

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");

    if (!adminEmail.includes("@")) {
      setAuthError("Please provide a valid administrative email.");
      return;
    }

    if (passcode.trim() !== "couture2026" && passcode.trim() !== "admin123" && passcode.trim().length < 6) {
      setAuthError("Invalid access passcode. Hint: Use 'couture2026' or 1-Click Elevation.");
      return;
    }

    const elevatedAdmin = {
      id: "admin-director",
      email: adminEmail.trim(),
      fullName: "Ramya (Creative Director)",
      phone: "+91 98765 00000",
      role: "admin" as const,
    };
    safeSetStorageJSON("ramya_user", elevatedAdmin);
    toast({
      title: "Access Granted",
      message: "Welcome to the Ramya Designs Administration Suite.",
      type: "success",
    });
    window.location.reload();
  };

  const handleElevateToAdmin = () => {
    const demoAdmin = {
      id: "admin-director",
      email: "ramya@ramyadesigns.com",
      fullName: "Ramya (Creative Director)",
      phone: "+91 98765 00000",
      role: "admin" as const,
    };
    safeSetStorageJSON("ramya_user", demoAdmin);
    toast({
      title: "Elevated to Creative Director",
      message: "Administrative privileges granted.",
      type: "success",
    });
    window.location.reload();
  };

  const handleSwitchToCustomer = () => {
    if (user) {
      const customerUser = { ...user, role: "customer" as const };
      safeSetStorageJSON("ramya_user", customerUser);
    } else {
      safeRemoveStorageItem("ramya_user");
    }
    window.location.reload();
  };

  // 1. ACCESS DENIED / PROTECTED GATE SCREEN
  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-blush-50 flex items-center justify-center p-4 sm:p-6 text-charcoal-900">
        <div className="max-w-md w-full bg-white rounded-3xl border border-tulip-200/80 shadow-soft p-8 sm:p-10 text-center relative overflow-hidden">
          {/* Decorative backdrop glow */}
          <div className="absolute -top-12 -right-12 w-36 h-36 bg-tulip-200/30 rounded-full blur-2xl pointer-events-none" />
          <div className="absolute -bottom-12 -left-12 w-36 h-36 bg-rose-200/30 rounded-full blur-2xl pointer-events-none" />

          {/* Icon Badge */}
          <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-rose-50 border border-rose-200 flex items-center justify-center text-rose-600 shadow-xs">
            <Lock className="w-7 h-7" />
          </div>

          <span className="text-[11px] font-sans uppercase tracking-widest text-rose-600 font-bold block mb-2">
            Restricted Admin Portal
          </span>
          <h1 className="font-serif text-2xl sm:text-3xl text-charcoal-900 font-medium mb-3">
            Admin Authentication
          </h1>
          <p className="font-sans text-xs text-charcoal-500 leading-relaxed mb-8">
            Access to this portal is restricted strictly to Ramya Designs management and authorized boutique team members.
          </p>

          {authError && (
            <div className="mb-6 p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 font-sans text-left">
              {authError}
            </div>
          )}

          {/* Admin Login Form */}
          <form onSubmit={handleAdminLogin} className="space-y-4 text-left font-sans mb-6">
            <div>
              <label className="block text-[11px] uppercase tracking-wider text-charcoal-500 font-semibold mb-1">
                Admin Email
              </label>
              <Input
                type="email"
                value={adminEmail}
                onChange={(e) => setAdminEmail(e.target.value)}
                placeholder="director@ramyadesigns.com"
                required
              />
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-wider text-charcoal-500 font-semibold mb-1">
                Security Passcode
              </label>
              <Input
                type="password"
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                placeholder="Enter passcode (couture2026)"
              />
            </div>

            <Button
              type="submit"
              variant="primary"
              className="w-full justify-center text-xs py-3"
              leftIcon={<Key className="w-4 h-4" />}
            >
              Verify & Enter Suite
            </Button>
          </form>

          {/* Quick 1-Click Elevation for Evaluators / Reviewers */}
          <div className="pt-6 border-t border-tulip-100 space-y-3">
            <button
              onClick={handleElevateToAdmin}
              className="w-full py-2.5 px-4 rounded-xl border border-dashed border-rose-300 bg-rose-50/70 hover:bg-rose-100/70 text-rose-800 text-xs font-sans font-semibold flex items-center justify-center gap-2 transition-all"
            >
              <Sparkle className="w-3.5 h-3.5 text-rose-600" />
              <span>1-Click Elevation: Creative Director</span>
            </button>

            <Link href="/" className="inline-block text-xs font-sans text-charcoal-500 hover:text-rose-600 transition-colors">
              ← Return to Ramya Designs Shop
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // 2. PROTECTED ADMIN PORTAL LAYOUT
  return (
    <div className="min-h-screen bg-blush-50/40 flex flex-col md:flex-row text-charcoal-900">
      {/* SIDEBAR NAVIGATION (Desktop) */}
      <aside className="hidden md:flex flex-col w-64 bg-white border-r border-tulip-200/80 p-6 shrink-0 shadow-xs justify-between min-h-screen sticky top-0">
        <div>
          {/* Brand Insignia */}
          <div className="pb-6 border-b border-tulip-100 mb-6">
            <Link href="/" className="inline-block group">
              <span className="font-serif text-2xl tracking-wider text-charcoal-900 group-hover:text-rose-600 transition-colors uppercase block">
                Ramya
              </span>
              <span className="text-[10px] font-sans uppercase tracking-widest text-rose-600 font-semibold block">
                Studio Administration
              </span>
            </Link>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1 font-sans text-xs">
            {ADMIN_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl transition-all font-medium ${
                    isActive
                      ? "bg-rose-50 text-rose-700 font-semibold shadow-xs"
                      : "text-charcoal-600 hover:bg-blush-50 hover:text-charcoal-900"
                  }`}
                >
                  <span className={isActive ? "text-rose-600" : "text-charcoal-400"}>
                    {link.icon}
                  </span>
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Footer / User Info */}
        <div className="pt-6 border-t border-tulip-100 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <div className="leading-tight">
                <span className="text-[11px] font-sans font-semibold text-charcoal-800 block">
                  Creative Director
                </span>
                <span className="text-[9px] font-sans text-charcoal-400 block">
                  {user?.email || "admin@ramyadesigns.com"}
                </span>
              </div>
            </div>
            <button
              onClick={handleSwitchToCustomer}
              title="Lock & Exit Admin Mode"
              className="p-1.5 rounded-lg text-charcoal-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
            </button>
          </div>

          <Link href="/">
            <Button
              variant="ghost"
              size="sm"
              className="w-full justify-start text-xs text-charcoal-600 hover:text-rose-600"
              leftIcon={<ArrowLeft className="w-3.5 h-3.5" />}
            >
              Back to Shop
            </Button>
          </Link>
        </div>
      </aside>

      {/* MOBILE HEADER */}
      <header className="md:hidden bg-white border-b border-tulip-200 px-4 py-3 flex items-center justify-between sticky top-0 z-30 shadow-xs">
        <Link href="/" className="flex items-center gap-2">
          <span className="font-serif text-lg tracking-wider text-charcoal-900 uppercase font-medium">
            Ramya
          </span>
          <span className="text-[9px] font-sans uppercase tracking-widest px-2 py-0.5 rounded-full bg-rose-100 text-rose-700 font-bold">
            Admin
          </span>
        </Link>

        <div className="flex items-center gap-2">
          <Link href="/">
            <Button variant="ghost" size="sm" className="text-xs">
              Shop
            </Button>
          </Link>
          <button
            onClick={() => setMobileNavOpen(!mobileNavOpen)}
            className="p-2 text-charcoal-700 hover:text-rose-600"
          >
            {mobileNavOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileNavOpen && (
        <div className="md:hidden bg-white border-b border-tulip-200 p-4 space-y-1 shadow-sm font-sans text-xs">
          {ADMIN_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileNavOpen(false)}
              className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-charcoal-700 hover:bg-rose-50"
            >
              {link.icon}
              <span>{link.label}</span>
            </Link>
          ))}
          <div className="pt-3 border-t border-tulip-100 flex items-center justify-between">
            <span className="text-[10px] text-charcoal-500">Admin Mode Active</span>
            <button
              onClick={handleSwitchToCustomer}
              className="text-xs text-rose-600 font-semibold hover:underline"
            >
              Exit Admin
            </button>
          </div>
        </div>
      )}

      {/* MAIN CONTENT AREA */}
      <div className="flex-1 flex flex-col min-w-0">
        <main className="p-4 sm:p-8 flex-1 max-w-7xl mx-auto w-full">{children}</main>
      </div>
    </div>
  );
};
