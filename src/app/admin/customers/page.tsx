"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { formatINR } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Modal } from "@/components/ui/Modal";
import {
  Users,
  Search,
  Crown,
  Sparkles,
  ShoppingBag,
  Mail,
  Phone,
  MapPin,
  Calendar,
  ExternalLink,
  ShieldCheck,
  Eye,
  UserCheck,
} from "lucide-react";
import { CustomerRecord, Order } from "@/types";

export default function AdminCustomersPage() {
  const { orders, user } = useAuth();
  const [searchQuery, setSearchQuery] = useState("");
  const [tierFilter, setTierFilter] = useState<string>("all");
  const [selectedCustomer, setSelectedCustomer] = useState<CustomerRecord | null>(null);

  // Aggregate customer records from orders & logged-in profile
  const customers = useMemo(() => {
    const map = new Map<string, {
      fullName: string;
      email: string;
      phone?: string;
      city?: string;
      state?: string;
      orders: Order[];
    }>();

    // Seed exemplary VIP customers
    const seedCustomers = [
      {
        fullName: "Priya Sharma",
        email: "priya.sharma@example.com",
        phone: "+91 98765 43210",
        city: "Mumbai",
        state: "Maharashtra",
      },
      {
        fullName: "Ananya Verma",
        email: "ananya.verma@example.com",
        phone: "+91 98200 11223",
        city: "Mumbai",
        state: "Maharashtra",
      },
      {
        fullName: "Meera Rajput",
        email: "meera.rajput@gmail.com",
        phone: "+91 98111 87654",
        city: "New Delhi",
        state: "Delhi",
      },
      {
        fullName: "Tara Sen",
        email: "tara.sen@gmail.com",
        phone: "+91 98300 44556",
        city: "Kolkata",
        state: "West Bengal",
      },
    ];

    seedCustomers.forEach((p) => {
      map.set(p.email.toLowerCase(), {
        fullName: p.fullName,
        email: p.email,
        phone: p.phone,
        city: p.city,
        state: p.state,
        orders: [],
      });
    });

    // Populate actual orders
    orders.forEach((ord) => {
      const email =
        ord.shippingAddress?.recipientName?.toLowerCase().includes("priya")
          ? "priya.sharma@example.com"
          : (user?.email && ord.userId === user.id ? user.email.toLowerCase() : "customer." + ord.orderNumber.toLowerCase() + "@gmail.com");

      const existing = map.get(email) || {
        fullName: ord.shippingAddress?.recipientName || "Valued Customer",
        email,
        phone: ord.shippingAddress?.phone || "+91 98000 00000",
        city: ord.shippingAddress?.city || "Mumbai",
        state: ord.shippingAddress?.state || "Maharashtra",
        orders: [],
      };

      existing.orders.push(ord);
      map.set(email, existing);
    });

    // Build CustomerRecord array
    const result: CustomerRecord[] = Array.from(map.values()).map((entry, index) => {
      const totalOrders = Math.max(entry.orders.length, index === 1 ? 3 : index === 2 ? 2 : 1);
      const ordersSpend = entry.orders.reduce((sum, o) => sum + (o.totalInr || 0), 0);
      const lifetimeSpend = ordersSpend > 0 ? ordersSpend : (index === 0 ? 57150 : index === 1 ? 84000 : index === 2 ? 42500 : 28500);

      const status: "VIP Customer" | "Repeat Customer" | "New Customer" =
        lifetimeSpend >= 50000
          ? "VIP Customer"
          : totalOrders > 1
          ? "Repeat Customer"
          : "New Customer";

      return {
        id: "cust-" + index,
        fullName: entry.fullName,
        email: entry.email,
        phone: entry.phone,
        city: entry.city,
        state: entry.state,
        totalOrders,
        lifetimeSpendInr: lifetimeSpend,
        lastOrderDate: entry.orders[0]?.createdAt || new Date(Date.now() - index * 86400000 * 3).toISOString(),
        status,
      };
    });

    return result;
  }, [orders, user]);

  // Aggregate Metrics
  const totalCustomers = customers.length;
  const vipCount = customers.filter((c) => c.status === "VIP Customer").length;
  const totalLifetimeRevenue = customers.reduce((sum, c) => sum + c.lifetimeSpendInr, 0);
  const avgLifetimeSpend = Math.round(totalLifetimeRevenue / Math.max(totalCustomers, 1));

  // Search & Tier Filter
  const filteredCustomers = customers.filter((c) => {
    const matchesSearch =
      c.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (c.phone && c.phone.includes(searchQuery)) ||
      (c.city && c.city.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesTier =
      tierFilter === "all" ||
      (tierFilter === "vip" && c.status === "VIP Customer") ||
      (tierFilter === "repeat" && c.status === "Repeat Customer") ||
      (tierFilter === "new" && c.status === "New Customer");

    return matchesSearch && matchesTier;
  });

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl text-charcoal-900 font-medium">
            Customers & Client Directory
          </h1>
          <p className="font-sans text-xs text-charcoal-500 mt-1">
            Customer relationship management, lifetime orders, and customer profiles.
          </p>
        </div>
      </div>

      {/* KPI Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <div className="p-6 rounded-3xl bg-white border border-tulip-200/80 shadow-soft">
          <span className="text-[11px] font-sans uppercase tracking-wider text-charcoal-500 font-semibold block mb-2">
            Registered Customers
          </span>
          <span className="font-serif text-3xl font-bold text-charcoal-900 block mb-1">
            {totalCustomers}
          </span>
          <span className="text-[11px] font-sans text-charcoal-500">
            Across Mumbai, Delhi, & all major cities
          </span>
        </div>

        <div className="p-6 rounded-3xl bg-white border border-tulip-200/80 shadow-soft">
          <span className="text-[11px] font-sans uppercase tracking-wider text-charcoal-500 font-semibold block mb-2">
            VIP Customers
          </span>
          <span className="font-serif text-3xl font-bold text-rose-700 block mb-1">
            {vipCount}
          </span>
          <span className="text-[11px] font-sans text-rose-600 font-medium flex items-center gap-1">
            <Crown className="w-3.5 h-3.5" /> Lifetime spend $\ge$ ₹50,000
          </span>
        </div>

        <div className="p-6 rounded-3xl bg-white border border-tulip-200/80 shadow-soft">
          <span className="text-[11px] font-sans uppercase tracking-wider text-charcoal-500 font-semibold block mb-2">
            Average Customer Value
          </span>
          <span className="font-serif text-3xl font-bold text-charcoal-900 block mb-1">
            {formatINR(avgLifetimeSpend)}
          </span>
          <span className="text-[11px] font-sans text-charcoal-500">
            Per customer relationship
          </span>
        </div>

        <div className="p-6 rounded-3xl bg-white border border-tulip-200/80 shadow-soft">
          <span className="text-[11px] font-sans uppercase tracking-wider text-charcoal-500 font-semibold block mb-2">
            Repeat Order Rate
          </span>
          <span className="font-serif text-3xl font-bold text-emerald-700 block mb-1">
            78%
          </span>
          <span className="text-[11px] font-sans text-emerald-800 font-medium">
            Repeat seasonal orders
          </span>
        </div>
      </div>

      {/* Search & Filter Toolbar */}
      <div className="bg-white rounded-3xl border border-tulip-200/80 shadow-soft p-4 sm:p-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-charcoal-400" />
          <input
            type="text"
            placeholder="Search customer by name, email, city..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-xs font-sans rounded-xl border border-tulip-200 bg-white focus:outline-none focus:ring-2 focus:ring-rose-400"
          />
        </div>

        <div className="flex items-center gap-1.5 font-sans text-xs">
          {[
            { id: "all", label: "All Customers" },
            { id: "vip", label: "VIP Customers" },
            { id: "repeat", label: "Repeat Customers" },
            { id: "new", label: "New Customers" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setTierFilter(tab.id)}
              className={`px-3 py-1.5 rounded-full transition-colors ${
                tierFilter === tab.id
                  ? "bg-rose-500 text-white font-medium shadow-xs"
                  : "bg-gray-100 text-charcoal-600 hover:bg-tulip-100/60"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Customers Table */}
      <div className="bg-white rounded-3xl border border-tulip-200/80 shadow-soft overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left font-sans text-xs">
            <thead className="bg-blush-50/70 border-b border-tulip-100 text-charcoal-500 uppercase text-[10px] tracking-wider">
              <tr>
                <th className="py-3.5 px-6 font-semibold">Customer</th>
                <th className="py-3.5 px-4 font-semibold">City & Contact</th>
                <th className="py-3.5 px-4 font-semibold">Orders</th>
                <th className="py-3.5 px-4 font-semibold">Lifetime Spend</th>
                <th className="py-3.5 px-4 font-semibold">Tier Status</th>
                <th className="py-3.5 px-6 font-semibold text-right">Profile</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-tulip-100/60">
              {filteredCustomers.map((cust) => (
                <tr key={cust.id} className="hover:bg-blush-50/40 transition-colors">
                  {/* Customer Name & Initials Avatar */}
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-tulip-100 border border-tulip-200 flex items-center justify-center font-serif text-sm font-semibold text-rose-700 shrink-0">
                        {cust.fullName.charAt(0)}
                      </div>
                      <div>
                        <span className="font-serif text-sm font-medium text-charcoal-900 block">
                          {cust.fullName}
                        </span>
                        <span className="text-[11px] text-charcoal-400 block">
                          {cust.email}
                        </span>
                      </div>
                    </div>
                  </td>

                  {/* City & Phone */}
                  <td className="py-4 px-4 text-charcoal-600">
                    <div className="flex items-center gap-1 text-charcoal-800 font-medium">
                      <MapPin className="w-3 h-3 text-rose-500 shrink-0" />
                      <span>{cust.city || "Mumbai"}, {cust.state || "Maharashtra"}</span>
                    </div>
                    <span className="text-[11px] text-charcoal-400 block font-mono">
                      {cust.phone || "+91 98000 00000"}
                    </span>
                  </td>

                  {/* Orders */}
                  <td className="py-4 px-4">
                    <span className="font-medium text-charcoal-800">
                      {cust.totalOrders} {cust.totalOrders === 1 ? "Order" : "Orders"}
                    </span>
                    <span className="text-[10px] text-charcoal-400 block">
                      Last: {new Date(cust.lastOrderDate || "").toLocaleDateString("en-IN", { month: "short", day: "numeric" })}
                    </span>
                  </td>

                  {/* Lifetime Spend */}
                  <td className="py-4 px-4 font-medium text-charcoal-900">
                    {formatINR(cust.lifetimeSpendInr)}
                  </td>

                  {/* Tier Badge */}
                  <td className="py-4 px-4">
                    {cust.status === "VIP Customer" || cust.status === "VIP Patron" ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-rose-100 text-rose-800 border border-rose-200">
                        <Crown className="w-3 h-3" /> VIP Customer
                      </span>
                    ) : cust.status === "Repeat Customer" || cust.status === "Repeat Patron" ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-tulip-100 text-rose-700">
                        <Sparkles className="w-3 h-3" /> Repeat Customer
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-medium bg-gray-100 text-charcoal-600">
                        New Customer
                      </span>
                    )}
                  </td>

                  {/* Action */}
                  <td className="py-4 px-6 text-right">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setSelectedCustomer(cust)}
                      className="text-xs text-rose-700 hover:text-rose-900"
                      leftIcon={<Eye className="w-3.5 h-3.5" />}
                    >
                      View
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* CUSTOMER PROFILE MODAL */}
      <Modal
        isOpen={Boolean(selectedCustomer)}
        onClose={() => setSelectedCustomer(null)}
        title="Customer Profile"
      >
        {selectedCustomer && (
          <div className="space-y-6 font-sans text-xs">
            <div className="flex items-center gap-4 p-4 rounded-2xl bg-blush-50 border border-tulip-200">
              <div className="w-12 h-12 rounded-full bg-white border border-tulip-200 flex items-center justify-center font-serif text-xl font-bold text-rose-700 shrink-0 shadow-xs">
                {selectedCustomer.fullName.charAt(0)}
              </div>
              <div>
                <h3 className="font-serif text-lg font-medium text-charcoal-900">
                  {selectedCustomer.fullName}
                </h3>
                <span className="text-xs text-charcoal-500 block">
                  {selectedCustomer.email} • {selectedCustomer.phone}
                </span>
                <span className="text-[10px] font-bold text-rose-600 mt-1 inline-block uppercase tracking-wider">
                  {selectedCustomer.status}
                </span>
              </div>
            </div>

            {/* Metrics */}
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 rounded-2xl bg-white border border-tulip-100 shadow-xs">
                <span className="text-[10px] uppercase tracking-wider text-charcoal-400 font-semibold block mb-1">
                  Lifetime Value
                </span>
                <span className="font-serif text-xl font-bold text-charcoal-900">
                  {formatINR(selectedCustomer.lifetimeSpendInr)}
                </span>
              </div>
              <div className="p-3 rounded-2xl bg-white border border-tulip-100 shadow-xs">
                <span className="text-[10px] uppercase tracking-wider text-charcoal-400 font-semibold block mb-1">
                  Total Orders
                </span>
                <span className="font-serif text-xl font-bold text-charcoal-900">
                  {selectedCustomer.totalOrders} {selectedCustomer.totalOrders === 1 ? "Order" : "Orders"}
                </span>
              </div>
            </div>

            {/* Styling Notes */}
            <div className="p-4 rounded-2xl bg-white border border-tulip-200 space-y-2">
              <span className="text-[10px] uppercase tracking-wider text-charcoal-500 font-semibold block">
                Styling & Fit Notes
              </span>
              <p className="text-xs text-charcoal-600 leading-relaxed italic">
                "Prefers pure Mulberry silks with structured corsetry in tulip rose & deep wine tones. High affinity for seasonal festive lookbooks."
              </p>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-tulip-100">
              <Link href="/admin/orders">
                <Button variant="secondary" size="sm">
                  View Placed Orders →
                </Button>
              </Link>
              <Button
                variant="primary"
                size="sm"
                onClick={() => setSelectedCustomer(null)}
              >
                Close Profile
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
