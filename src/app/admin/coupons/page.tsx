"use client";

import React, { useState, useEffect } from "react";
import { formatINR } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Modal } from "@/components/ui/Modal";
import { useToast } from "@/components/ui/Toast";
import { safeGetStorageArray, safeSetStorageJSON } from "@/lib/localStorage";
import {
  Ticket,
  Plus,
  Edit2,
  Trash2,
  CheckCircle2,
  XCircle,
  Copy,
  Calendar,
  Percent,
  Sparkles,
  ToggleLeft,
  ToggleRight,
  TrendingDown,
} from "lucide-react";
import { Coupon } from "@/types";

const INITIAL_COUPONS: Coupon[] = [
  {
    id: "coup-1",
    code: "RAMYA10",
    discountType: "percentage",
    discountPercent: 10,
    description: "10% welcome discount on handmade dresses",
    minOrderInr: 0,
    usageLimit: 200,
    usageCount: 42,
    isActive: true,
    expiryDate: new Date(Date.now() + 60 * 86400000).toISOString(),
    createdAt: new Date().toISOString(),
  },
  {
    id: "coup-2",
    code: "RAMYAVIP",
    discountType: "flat",
    discountAmount: 5000,
    minOrderInr: 30000,
    description: "₹5,000 VIP festive savings on orders above ₹30,000",
    usageLimit: 50,
    usageCount: 18,
    isActive: true,
    expiryDate: new Date(Date.now() + 45 * 86400000).toISOString(),
    createdAt: new Date().toISOString(),
  },
  {
    id: "coup-3",
    code: "FIRSTLOOK",
    discountType: "percentage",
    discountPercent: 15,
    description: "15% welcome courtesy on your first order",
    minOrderInr: 15000,
    usageLimit: 500,
    usageCount: 119,
    isActive: true,
    expiryDate: new Date(Date.now() + 90 * 86400000).toISOString(),
    createdAt: new Date().toISOString(),
  },
  {
    id: "coup-4",
    code: "ROYALE25",
    discountType: "percentage",
    discountPercent: 25,
    description: "25% royal bridal suite promotion on orders above ₹50,000",
    minOrderInr: 50000,
    usageLimit: 25,
    usageCount: 12,
    isActive: true,
    expiryDate: new Date(Date.now() + 30 * 86400000).toISOString(),
    createdAt: new Date().toISOString(),
  },
];

export default function AdminCouponsPage() {
  const { toast } = useToast();
  const [coupons, setCoupons] = useState<Coupon[]>(INITIAL_COUPONS);
  const [isLoaded, setIsLoaded] = useState(false);

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCoupon, setEditingCoupon] = useState<Coupon | null>(null);

  // Form Fields
  const [code, setCode] = useState("");
  const [discountType, setDiscountType] = useState<"percentage" | "flat">("percentage");
  const [discountPercent, setDiscountPercent] = useState<number>(10);
  const [discountAmount, setDiscountAmount] = useState<number>(2500);
  const [minOrderInr, setMinOrderInr] = useState<number>(0);
  const [description, setDescription] = useState("");
  const [usageLimit, setUsageLimit] = useState<number>(100);
  const [expiryDays, setExpiryDays] = useState<number>(45);
  const [isActive, setIsActive] = useState<boolean>(true);

  // Delete State
  const [deletingCoupon, setDeletingCoupon] = useState<Coupon | null>(null);

  // Load from localStorage on mount
  useEffect(() => {
    const stored = safeGetStorageArray<Coupon>("ramya_admin_coupons", (item) =>
      item && typeof item === "object" && typeof (item as Coupon).code === "string"
        ? (item as Coupon)
        : null
    );
    if (stored.length > 0) {
      setCoupons(stored);
    } else {
      safeSetStorageJSON("ramya_admin_coupons", INITIAL_COUPONS);
    }
    setIsLoaded(true);
  }, []);

  const saveToStorage = (updated: Coupon[]) => {
    setCoupons(updated);
    if (safeSetStorageJSON("ramya_admin_coupons", updated) && typeof window !== "undefined") {
      try {
        window.dispatchEvent(new Event("storage"));
      } catch {}
    }
  };

  const handleOpenCreateModal = () => {
    setEditingCoupon(null);
    setCode("");
    setDiscountType("percentage");
    setDiscountPercent(15);
    setDiscountAmount(2500);
    setMinOrderInr(15000);
    setDescription("Special 15% discount for boutique customers.");
    setUsageLimit(100);
    setExpiryDays(45);
    setIsActive(true);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (c: Coupon) => {
    setEditingCoupon(c);
    setCode(c.code);
    setDiscountType(c.discountType || (c.discountPercent ? "percentage" : "flat"));
    setDiscountPercent(c.discountPercent || 10);
    setDiscountAmount(c.discountAmount || 2500);
    setMinOrderInr(c.minOrderInr || 0);
    setDescription(c.description);
    setUsageLimit(c.usageLimit || 100);
    setIsActive(c.isActive !== false);
    setIsModalOpen(true);
  };

  const handleSaveCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim()) {
      toast({ title: "Coupon code is required", type: "error" });
      return;
    }

    const cleanCode = code.trim().toUpperCase().replace(/[^A-Z0-9]/g, "");
    const expiryDate = new Date(Date.now() + expiryDays * 86400000).toISOString();

    if (editingCoupon) {
      // Edit
      const updated = coupons.map((c) => {
        if (c.id === editingCoupon.id || c.code === editingCoupon.code) {
          return {
            ...c,
            code: cleanCode,
            discountType,
            discountPercent: discountType === "percentage" ? Number(discountPercent) : undefined,
            discountAmount: discountType === "flat" ? Number(discountAmount) : undefined,
            minOrderInr: Number(minOrderInr),
            description: description.trim(),
            usageLimit: Number(usageLimit),
            isActive,
            expiryDate: c.expiryDate || expiryDate,
          };
        }
        return c;
      });
      saveToStorage(updated);
      toast({
        title: "Coupon Updated",
        message: `Privilege code ${cleanCode} saved.`,
        type: "success",
      });
    } else {
      // Create
      const newCoupon: Coupon = {
        id: "coup-" + Date.now(),
        code: cleanCode,
        discountType,
        discountPercent: discountType === "percentage" ? Number(discountPercent) : undefined,
        discountAmount: discountType === "flat" ? Number(discountAmount) : undefined,
        minOrderInr: Number(minOrderInr),
        description: description.trim(),
        usageLimit: Number(usageLimit),
        usageCount: 0,
        isActive,
        expiryDate,
        createdAt: new Date().toISOString(),
      };
      const updated = [newCoupon, ...coupons];
      saveToStorage(updated);
      toast({
        title: "Coupon Created & Activated",
        message: `Code ${cleanCode} is now active at checkout.`,
        type: "success",
      });
    }

    setIsModalOpen(false);
  };

  const handleToggleActive = (coupon: Coupon) => {
    const updated = coupons.map((c) => {
      if (c.code === coupon.code) {
        return { ...c, isActive: !c.isActive };
      }
      return c;
    });
    saveToStorage(updated);
    toast({
      title: !coupon.isActive ? "Coupon Enabled" : "Coupon Paused",
      type: "success",
    });
  };

  const handleDeleteCoupon = () => {
    if (!deletingCoupon) return;
    const updated = coupons.filter((c) => c.code !== deletingCoupon.code);
    saveToStorage(updated);
    toast({
      title: "Coupon Deleted",
      message: `Code ${deletingCoupon.code} has been removed.`,
      type: "success",
    });
    setDeletingCoupon(null);
  };

  const handleCopyCode = (c: string) => {
    navigator.clipboard.writeText(c);
    toast({
      title: "Code Copied",
      message: `"${c}" copied to clipboard.`,
      type: "success",
    });
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl text-charcoal-900 font-medium">
            Coupons & Privilege Codes
          </h1>
          <p className="font-sans text-xs text-charcoal-500 mt-1">
            Configure promotional savings, festive codes, VIP thresholds, and real-time checkout validations.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button
            variant="primary"
            size="sm"
            onClick={handleOpenCreateModal}
            leftIcon={<Plus className="w-4 h-4" />}
          >
            Create Privilege Code
          </Button>
        </div>
      </div>

      {/* Coupons Table */}
      <div className="bg-white rounded-3xl border border-tulip-200/80 shadow-soft overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left font-sans text-xs">
            <thead className="bg-blush-50/70 border-b border-tulip-100 text-charcoal-500 uppercase text-[10px] tracking-wider">
              <tr>
                <th className="py-3.5 px-6 font-semibold">Privilege Code</th>
                <th className="py-3.5 px-4 font-semibold">Benefit Type</th>
                <th className="py-3.5 px-4 font-semibold">Min. Order</th>
                <th className="py-3.5 px-4 font-semibold">Redemptions</th>
                <th className="py-3.5 px-4 font-semibold">Expiry</th>
                <th className="py-3.5 px-4 font-semibold">Status</th>
                <th className="py-3.5 px-6 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-tulip-100/60">
              {coupons.map((c) => {
                const isPercentage = c.discountType === "percentage" || Boolean(c.discountPercent);
                return (
                  <tr key={c.code} className="hover:bg-blush-50/40 transition-colors">
                    {/* Code */}
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-sm text-charcoal-900 bg-tulip-50 border border-tulip-200 px-2.5 py-1 rounded-lg">
                          {c.code}
                        </span>
                        <button
                          onClick={() => handleCopyCode(c.code)}
                          className="p-1 text-charcoal-400 hover:text-rose-600 rounded"
                          title="Copy Code"
                        >
                          <Copy className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <span className="text-[11px] text-charcoal-500 mt-1 block">
                        {c.description}
                      </span>
                    </td>

                    {/* Benefit */}
                    <td className="py-4 px-4 font-medium">
                      {isPercentage ? (
                        <span className="text-rose-700 font-semibold flex items-center gap-1">
                          <Percent className="w-3.5 h-3.5" /> {c.discountPercent}% Off Order
                        </span>
                      ) : (
                        <span className="text-emerald-700 font-semibold flex items-center gap-1">
                          <Sparkles className="w-3.5 h-3.5" /> Flat {formatINR(c.discountAmount || 0)} Off
                        </span>
                      )}
                    </td>

                    {/* Minimum Order */}
                    <td className="py-4 px-4 text-charcoal-700">
                      {(c.minOrderInr ?? 0) > 0 ? formatINR(c.minOrderInr!) : "No Minimum"}
                    </td>

                    {/* Redemptions */}
                    <td className="py-4 px-4">
                      <span className="font-mono text-charcoal-800 font-medium">
                        {c.usageCount ?? 0} / {c.usageLimit ?? "∞"}
                      </span>
                      <div className="w-24 h-1.5 bg-gray-100 rounded-full mt-1 overflow-hidden">
                        <div
                          className="h-full bg-rose-500 rounded-full"
                          style={{
                            width: `${Math.min(
                              100,
                              ((c.usageCount ?? 0) / (c.usageLimit || 100)) * 100
                            )}%`,
                          }}
                        />
                      </div>
                    </td>

                    {/* Expiry */}
                    <td className="py-4 px-4 text-charcoal-600 font-mono text-[11px]">
                      {c.expiryDate
                        ? new Date(c.expiryDate).toLocaleDateString("en-IN", {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          })
                        : "Ongoing"}
                    </td>

                    {/* Active Toggle */}
                    <td className="py-4 px-4">
                      <button
                        onClick={() => handleToggleActive(c)}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold transition-all ${
                          c.isActive !== false
                            ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                            : "bg-gray-100 text-charcoal-400"
                        }`}
                      >
                        {c.isActive !== false ? (
                          <>
                            <CheckCircle2 className="w-3 h-3 text-emerald-600" /> Active
                          </>
                        ) : (
                          <>
                            <XCircle className="w-3 h-3 text-charcoal-400" /> Paused
                          </>
                        )}
                      </button>
                    </td>

                    {/* Actions */}
                    <td className="py-4 px-6 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleOpenEditModal(c)}
                          className="text-xs text-charcoal-700"
                          leftIcon={<Edit2 className="w-3.5 h-3.5" />}
                        >
                          Edit
                        </Button>
                        <button
                          onClick={() => setDeletingCoupon(c)}
                          className="p-1.5 text-charcoal-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          title="Delete Coupon"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* CREATE / EDIT COUPON MODAL */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingCoupon ? "Edit Privilege Code" : "Create New Privilege Code"}
      >
        <form onSubmit={handleSaveCoupon} className="space-y-4 font-sans text-xs">
          <div>
            <label className="block text-[11px] uppercase tracking-wider text-charcoal-600 font-semibold mb-1">
              Coupon Code *
            </label>
            <Input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
              placeholder="e.g. ROYALE20"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] uppercase tracking-wider text-charcoal-600 font-semibold mb-1">
                Discount Type
              </label>
              <select
                value={discountType}
                onChange={(e) => setDiscountType(e.target.value as any)}
                className="w-full px-3 py-2 rounded-xl border border-tulip-200 bg-white text-xs font-sans focus:outline-none focus:ring-2 focus:ring-rose-400"
              >
                <option value="percentage">Percentage (%)</option>
                <option value="flat">Flat Amount (₹)</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-wider text-charcoal-600 font-semibold mb-1">
                {discountType === "percentage" ? "Percentage Off (%) *" : "Flat Deduction (₹) *"}
              </label>
              {discountType === "percentage" ? (
                <Input
                  type="number"
                  min={1}
                  max={90}
                  value={discountPercent}
                  onChange={(e) => setDiscountPercent(Number(e.target.value))}
                  required
                />
              ) : (
                <Input
                  type="number"
                  min={100}
                  step={500}
                  value={discountAmount}
                  onChange={(e) => setDiscountAmount(Number(e.target.value))}
                  required
                />
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] uppercase tracking-wider text-charcoal-600 font-semibold mb-1">
                Minimum Order Value (₹)
              </label>
              <Input
                type="number"
                min={0}
                step={1000}
                value={minOrderInr}
                onChange={(e) => setMinOrderInr(Number(e.target.value))}
              />
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-wider text-charcoal-600 font-semibold mb-1">
                Usage Limit (Total uses)
              </label>
              <Input
                type="number"
                min={1}
                value={usageLimit}
                onChange={(e) => setUsageLimit(Number(e.target.value))}
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] uppercase tracking-wider text-charcoal-600 font-semibold mb-1">
              Customer Description & Benefit *
            </label>
            <Input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="e.g. 15% bespoke festive savings on silk gowns"
              required
            />
          </div>

          <div className="flex items-center gap-2 pt-2">
            <input
              type="checkbox"
              id="isActiveToggle"
              checked={isActive}
              onChange={(e) => setIsActive(e.target.checked)}
              className="w-4 h-4 rounded text-rose-600 focus:ring-rose-400 border-tulip-300"
            />
            <label htmlFor="isActiveToggle" className="text-xs text-charcoal-800 font-medium cursor-pointer">
              Activate code immediately at checkout
            </label>
          </div>

          <div className="pt-4 border-t border-tulip-100 flex items-center justify-end gap-3">
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => setIsModalOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="sm">
              {editingCoupon ? "Save Privilege Code" : "Create Privilege Code"}
            </Button>
          </div>
        </form>
      </Modal>

      {/* DELETE MODAL */}
      <Modal
        isOpen={Boolean(deletingCoupon)}
        onClose={() => setDeletingCoupon(null)}
        title="Delete Privilege Code"
      >
        <div className="space-y-4 font-sans text-xs">
          <p className="text-charcoal-600">
            Are you sure you want to delete coupon code{" "}
            <strong className="text-charcoal-900 font-mono font-bold">
              {deletingCoupon?.code}
            </strong>
            ? Customers will no longer be able to apply this code at checkout.
          </p>
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-tulip-100">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setDeletingCoupon(null)}
            >
              Cancel
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={handleDeleteCoupon}
              className="bg-red-600 hover:bg-red-700 text-white"
            >
              Confirm Deletion
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
