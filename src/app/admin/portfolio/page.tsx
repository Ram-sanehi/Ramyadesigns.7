"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { PORTFOLIO_ITEMS } from "@/lib/data";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Modal } from "@/components/ui/Modal";
import { useToast } from "@/components/ui/Toast";
import { uploadImageToStorage } from "@/lib/storage";
import { safeGetStorageArray, safeSetStorageJSON } from "@/lib/localStorage";
import {
  Camera,
  Plus,
  Edit2,
  Trash2,
  ExternalLink,
  Sparkles,
  Upload,
  Calendar,
  Layers,
} from "lucide-react";
import { PortfolioItem } from "@/types";

const CATEGORIES = [
  "Celebrity & Gala",
  "Bespoke Bridal",
  "Couture Craftsmanship",
  "Custom Occasionwear",
];

export default function AdminPortfolioPage() {
  const { toast } = useToast();
  const [items, setItems] = useState<PortfolioItem[]>(PORTFOLIO_ITEMS);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<PortfolioItem | null>(null);

  // Form Fields
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Celebrity & Gala");
  const [year, setYear] = useState("2026");
  const [aspect, setAspect] = useState<"tall" | "wide" | "square">("tall");
  const [description, setDescription] = useState("");
  const [client, setClient] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [isUploading, setIsUploading] = useState(false);

  // Delete State
  const [deletingItem, setDeletingItem] = useState<PortfolioItem | null>(null);

  // Load from localStorage on mount
  useEffect(() => {
    const stored = safeGetStorageArray<PortfolioItem>("ramya_portfolio_items", (item) =>
      item && typeof item === "object" && typeof (item as PortfolioItem).id === "string"
        ? (item as PortfolioItem)
        : null
    );
    if (stored.length > 0) {
      setItems(stored);
    }
  }, []);

  const saveToStorage = (updated: PortfolioItem[]) => {
    setItems(updated);
    if (safeSetStorageJSON("ramya_portfolio_items", updated) && typeof window !== "undefined") {
      try {
        window.dispatchEvent(new Event("storage"));
      } catch {}
    }
  };

  const handleOpenCreateModal = () => {
    setEditingItem(null);
    setTitle("");
    setCategory("Celebrity & Gala");
    setYear(new Date().getFullYear().toString());
    setAspect("tall");
    setDescription("");
    setClient("");
    setImageUrl(
      "https://images.unsplash.com/photo-1568252542512-9fe8fe9c87bb?auto=format&fit=crop&w=1200&q=85"
    );
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (item: PortfolioItem) => {
    setEditingItem(item);
    setTitle(item.title);
    setCategory(item.category);
    setYear(item.year);
    setAspect(item.aspect || "tall");
    setDescription(item.description);
    setClient(item.client || "");
    setImageUrl(item.image);
    setIsModalOpen(true);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    const res = await uploadImageToStorage(file, "portfolio");
    setIsUploading(false);

    if (res.url) {
      setImageUrl(res.url);
      toast({
        title: "Showcase Photograph Uploaded",
        type: "success",
      });
    } else {
      toast({
        title: "Upload Failed",
        message: res.error || "Please try another image.",
        type: "error",
      });
    }
  };

  const handleSaveItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !imageUrl.trim()) {
      toast({
        title: "Missing Fields",
        message: "Please enter a showcase title and provide an image.",
        type: "error",
      });
      return;
    }

    if (editingItem) {
      // Edit
      const updated = items.map((it) => {
        if (it.id === editingItem.id) {
          return {
            ...it,
            title: title.trim(),
            category,
            year,
            aspect,
            description: description.trim(),
            client: client.trim() || undefined,
            image: imageUrl.trim(),
          };
        }
        return it;
      });
      saveToStorage(updated);
      toast({
        title: "Showcase Piece Updated",
        message: `"${title}" has been saved.`,
        type: "success",
      });
    } else {
      // Create
      const newItem: PortfolioItem = {
        id: "port-" + Date.now(),
        title: title.trim(),
        category,
        year,
        aspect,
        description: description.trim(),
        client: client.trim() || undefined,
        image: imageUrl.trim(),
      };
      const updated = [newItem, ...items];
      saveToStorage(updated);
      toast({
        title: "Showcase Piece Added",
        message: `"${title}" published to the design gallery.`,
        type: "success",
      });
    }

    setIsModalOpen(false);
  };

  const handleDeleteItem = () => {
    if (!deletingItem) return;
    const updated = items.filter((it) => it.id !== deletingItem.id);
    saveToStorage(updated);
    toast({
      title: "Showcase Piece Removed",
      message: `"${deletingItem.title}" has been deleted.`,
      type: "success",
    });
    setDeletingItem(null);
  };

  const filteredItems = items.filter((it) => {
    if (selectedCategory === "All") return true;
    return it.category.toLowerCase().includes(selectedCategory.toLowerCase());
  });

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl text-charcoal-900 font-medium">
            Portfolio Showcase Curation
          </h1>
          <p className="font-sans text-xs text-charcoal-500 mt-1">
            Curate bespoke archive masterpieces, gala red carpet dresses, and royal trousseau commissions (not for sale).
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link href="/shop" target="_blank">
            <Button variant="secondary" size="sm" rightIcon={<ExternalLink className="w-3.5 h-3.5" />}>
              Live Gallery
            </Button>
          </Link>
          <Button
            variant="primary"
            size="sm"
            onClick={handleOpenCreateModal}
            leftIcon={<Plus className="w-4 h-4" />}
          >
            Upload Showcase Work
          </Button>
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 font-sans text-xs">
        {["All", ...CATEGORIES].map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-full whitespace-nowrap transition-colors ${
              selectedCategory === cat
                ? "bg-rose-500 text-white font-medium shadow-xs"
                : "bg-white text-charcoal-600 hover:bg-tulip-100/60 border border-tulip-200"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Showcase Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-3xl border border-tulip-200/80 shadow-soft overflow-hidden flex flex-col justify-between group"
          >
            <div>
              {/* Image Preview */}
              <div className="relative h-64 w-full bg-tulip-100 overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/80 via-transparent to-transparent" />
                <div className="absolute top-3 left-3">
                  <span className="px-2.5 py-1 rounded-full text-[10px] font-sans font-semibold bg-white/90 text-charcoal-800 backdrop-blur-xs shadow-xs">
                    {item.year}
                  </span>
                </div>
                <div className="absolute top-3 right-3">
                  <span className="px-2.5 py-1 rounded-full text-[10px] font-sans font-semibold bg-rose-500 text-white shadow-xs">
                    {item.category}
                  </span>
                </div>
                <div className="absolute bottom-3 left-4 right-4 text-white">
                  <h3 className="font-serif text-lg font-medium leading-snug">
                    {item.title}
                  </h3>
                  {item.client && (
                    <span className="text-[10px] text-tulip-200 font-sans block mt-0.5">
                      Client: {item.client}
                    </span>
                  )}
                </div>
              </div>

              {/* Body */}
              <div className="p-5 font-sans text-xs text-charcoal-600 leading-relaxed">
                <p className="line-clamp-3">{item.description}</p>
                <div className="flex items-center gap-3 mt-3 pt-3 border-t border-tulip-100 text-[11px] text-charcoal-400">
                  <span className="capitalize">Aspect: {item.aspect || "tall"}</span>
                  <span>•</span>
                  <span>Archived Piece</span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="px-5 py-3.5 bg-blush-50/70 border-t border-tulip-100 flex items-center justify-between">
              <span className="text-[11px] font-sans font-medium text-rose-700">
                Showcase Work
              </span>
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleOpenEditModal(item)}
                  className="text-xs text-charcoal-700"
                  leftIcon={<Edit2 className="w-3.5 h-3.5" />}
                >
                  Edit
                </Button>
                <button
                  onClick={() => setDeletingItem(item)}
                  className="p-1.5 text-charcoal-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  title="Delete Showcase Piece"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* CREATE / EDIT MODAL */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingItem ? "Edit Showcase Creation" : "Upload New Showcase Work"}
      >
        <form onSubmit={handleSaveItem} className="space-y-4 font-sans text-xs">
          <div>
            <label className="block text-[11px] uppercase tracking-wider text-charcoal-600 font-semibold mb-1">
              Creation Title *
            </label>
            <Input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Royal Udaipur Silk Organza Gown"
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] uppercase tracking-wider text-charcoal-600 font-semibold mb-1">
                Showcase Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-tulip-200 bg-white text-xs font-sans focus:outline-none focus:ring-2 focus:ring-rose-400"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-wider text-charcoal-600 font-semibold mb-1">
                Creation Year
              </label>
              <Input
                type="text"
                value={year}
                onChange={(e) => setYear(e.target.value)}
                placeholder="2026"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] uppercase tracking-wider text-charcoal-600 font-semibold mb-1">
                Client / Patron (Optional)
              </label>
              <Input
                type="text"
                value={client}
                onChange={(e) => setClient(e.target.value)}
                placeholder="e.g. Royal Commission or Celebrity"
              />
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-wider text-charcoal-600 font-semibold mb-1">
                Gallery Aspect Ratio
              </label>
              <select
                value={aspect}
                onChange={(e) => setAspect(e.target.value as any)}
                className="w-full px-3 py-2 rounded-xl border border-tulip-200 bg-white text-xs font-sans focus:outline-none focus:ring-2 focus:ring-rose-400"
              >
                <option value="tall">Tall Portrait (3:4)</option>
                <option value="wide">Wide Editorial (16:9)</option>
                <option value="square">Square (1:1)</option>
              </select>
            </div>
          </div>

          {/* Image Upload & URL */}
          <div>
            <label className="block text-[11px] uppercase tracking-wider text-charcoal-600 font-semibold mb-1">
              Photograph / Image *
            </label>
            <div className="flex gap-2 mb-2">
              <Input
                type="text"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                placeholder="https://images.unsplash.com/..."
                required
              />
              <label className="shrink-0 cursor-pointer px-3 py-2 rounded-xl border border-tulip-200 bg-blush-50 hover:bg-rose-50 text-rose-700 flex items-center gap-1.5 transition-colors">
                <Upload className="w-3.5 h-3.5" />
                <span>{isUploading ? "Uploading..." : "Upload"}</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                  disabled={isUploading}
                />
              </label>
            </div>

            {imageUrl && (
              <div className="relative h-32 w-full rounded-xl overflow-hidden border border-tulip-200">
                <Image src={imageUrl} alt="Preview" fill className="object-cover" />
              </div>
            )}
          </div>

          <div>
            <label className="block text-[11px] uppercase tracking-wider text-charcoal-600 font-semibold mb-1">
              Editorial Description *
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Atmospheric story of the silhouette, draping techniques, and hand-embroidery hours..."
              className="w-full px-3 py-2 rounded-xl border border-tulip-200 bg-white text-xs font-sans focus:outline-none focus:ring-2 focus:ring-rose-400"
              required
            />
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
              {editingItem ? "Save Changes" : "Publish to Showcase"}
            </Button>
          </div>
        </form>
      </Modal>

      {/* DELETE MODAL */}
      <Modal
        isOpen={Boolean(deletingItem)}
        onClose={() => setDeletingItem(null)}
        title="Delete Showcase Piece"
      >
        <div className="space-y-4 font-sans text-xs">
          <p className="text-charcoal-600">
            Are you sure you want to delete{" "}
            <strong className="text-charcoal-900 font-serif text-sm">
              "{deletingItem?.title}"
            </strong>
            ? This piece will be removed from the public retrospective archive.
          </p>
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-tulip-100">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setDeletingItem(null)}
            >
              Cancel
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={handleDeleteItem}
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
