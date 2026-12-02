"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { ALL_COLLECTIONS } from "@/lib/data";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Modal } from "@/components/ui/Modal";
import { useToast } from "@/components/ui/Toast";
import { uploadImageToStorage } from "@/lib/storage";
import { safeGetStorageArray, safeSetStorageJSON } from "@/lib/localStorage";
import {
  Sparkles,
  ExternalLink,
  Plus,
  Edit2,
  Trash2,
  Image as ImageIcon,
  Layers,
  ArrowUpDown,
  CheckCircle2,
  AlertCircle,
  Upload,
} from "lucide-react";
import { Collection } from "@/types";

export default function AdminCollectionsPage() {
  const { toast } = useToast();
  const [collections, setCollections] = useState<Collection[]>(ALL_COLLECTIONS);
  const [isLoaded, setIsLoaded] = useState(false);

  // Modal State: Create or Edit
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCollection, setEditingCollection] = useState<Collection | null>(null);

  // Form Fields
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [category, setCategory] = useState<"Bridal" | "Festive" | "Party Wear" | "Casual">("Festive");
  const [storyQuote, setStoryQuote] = useState("");
  const [description, setDescription] = useState("");
  const [bannerImageUrl, setBannerImageUrl] = useState("");
  const [displayOrder, setDisplayOrder] = useState<number>(1);
  const [isFeatured, setIsFeatured] = useState<boolean>(true);
  const [isUploading, setIsUploading] = useState<boolean>(false);

  // Delete Confirmation State
  const [deletingCollection, setDeletingCollection] = useState<Collection | null>(null);

  // Load from localStorage on mount
  useEffect(() => {
    const stored = safeGetStorageArray<Collection>("ramya_collections", (item) =>
      item && typeof item === "object" && typeof (item as Collection).id === "string"
        ? (item as Collection)
        : null
    );
    if (stored.length > 0) {
      setCollections(stored);
    }
    setIsLoaded(true);
  }, []);

  const saveToStorage = (updated: Collection[]) => {
    setCollections(updated);
    if (safeSetStorageJSON("ramya_collections", updated) && typeof window !== "undefined") {
      try {
        window.dispatchEvent(new Event("storage"));
      } catch {}
    }
  };

  const openCreateModal = () => {
    setEditingCollection(null);
    setTitle("");
    setSlug("");
    setCategory("Festive");
    setStoryQuote("");
    setDescription("");
    setBannerImageUrl(
      "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=1600&q=85"
    );
    setDisplayOrder(collections.length + 1);
    setIsFeatured(true);
    setIsModalOpen(true);
  };

  const openEditModal = (col: Collection) => {
    setEditingCollection(col);
    setTitle(col.title);
    setSlug(col.slug);
    setCategory(col.category || "Festive");
    setStoryQuote(col.storyQuote || "");
    setDescription(col.description);
    setBannerImageUrl(col.bannerImageUrl);
    setDisplayOrder(col.displayOrder ?? 1);
    setIsFeatured(col.isFeatured ?? true);
    setIsModalOpen(true);
  };

  const handleTitleChange = (val: string) => {
    setTitle(val);
    if (!editingCollection) {
      setSlug(
        val
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/(^-|-$)+/g, "")
      );
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsUploading(true);
    const res = await uploadImageToStorage(file, "collections");
    setIsUploading(false);
    if (res.url) {
      setBannerImageUrl(res.url);
      toast({
        title: "Cover Image Uploaded",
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

  const handleSaveCollection = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !bannerImageUrl.trim()) {
      toast({
        title: "Required Fields Missing",
        message: "Please enter a collection title and banner image.",
        type: "error",
      });
      return;
    }

    const cleanSlug =
      slug.trim() ||
      title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)+/g, "");

    if (editingCollection) {
      // Edit existing
      const updated = collections.map((c) => {
        if (c.id === editingCollection.id) {
          return {
            ...c,
            title: title.trim(),
            slug: cleanSlug,
            category,
            storyQuote: storyQuote.trim(),
            description: description.trim(),
            bannerImageUrl: bannerImageUrl.trim(),
            displayOrder: Number(displayOrder),
            isFeatured,
          };
        }
        return c;
      });
      saveToStorage(updated);
      toast({
        title: "Collection Updated",
        message: `"${title}" has been successfully saved.`,
        type: "success",
      });
    } else {
      // Create new
      const newCol: Collection = {
        id: "col-" + Date.now(),
        title: title.trim(),
        slug: cleanSlug,
        category,
        storyQuote: storyQuote.trim(),
        description: description.trim(),
        bannerImageUrl: bannerImageUrl.trim(),
        lookbookImages: [bannerImageUrl.trim()],
        isFeatured,
        displayOrder: Number(displayOrder),
        itemCount: 0,
      };
      const updated = [...collections, newCol];
      saveToStorage(updated);
      toast({
        title: "Collection Created",
        message: `"${title}" has been added to the studio lookbooks.`,
        type: "success",
      });
    }

    setIsModalOpen(false);
  };

  const handleDeleteCollection = () => {
    if (!deletingCollection) return;
    const updated = collections.filter((c) => c.id !== deletingCollection.id);
    saveToStorage(updated);
    toast({
      title: "Collection Deleted",
      message: `"${deletingCollection.title}" has been removed.`,
      type: "success",
    });
    setDeletingCollection(null);
  };

  const handleToggleFeatured = (colId: string) => {
    const updated = collections.map((c) => {
      if (c.id === colId) {
        return { ...c, isFeatured: !c.isFeatured };
      }
      return c;
    });
    saveToStorage(updated);
    toast({
      title: "Lookbook Visibility Updated",
      type: "success",
    });
  };

  // Sort by displayOrder ascending
  const sortedCollections = [...collections].sort(
    (a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0)
  );

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl text-charcoal-900 font-medium">
            Collections & Lookbook Manager
          </h1>
          <p className="font-sans text-xs text-charcoal-500 mt-1">
            Manage seasonal collections, taglines, display sequence, and featured campaign covers.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link href="/shop" target="_blank">
            <Button variant="secondary" size="sm" rightIcon={<ExternalLink className="w-3.5 h-3.5" />}>
              Live Shop
            </Button>
          </Link>
          <Button
            variant="primary"
            size="sm"
            onClick={openCreateModal}
            leftIcon={<Plus className="w-4 h-4" />}
          >
            Create Collection
          </Button>
        </div>
      </div>

      {/* Collections Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {sortedCollections.map((col) => (
          <div
            key={col.id}
            className="bg-white rounded-3xl border border-tulip-200/80 shadow-soft overflow-hidden flex flex-col justify-between"
          >
            <div>
              {/* Cover Banner */}
              <div className="relative h-48 sm:h-56 w-full bg-tulip-100">
                <Image
                  src={col.bannerImageUrl}
                  alt={col.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/80 via-charcoal-900/25 to-transparent" />
                <div className="absolute top-4 right-4 flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded-full text-[10px] font-sans font-semibold bg-white/90 text-charcoal-800 backdrop-blur-xs shadow-xs">
                    Sequence #{col.displayOrder ?? 1}
                  </span>
                  {col.isFeatured && (
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-sans font-bold bg-rose-500 text-white shadow-xs">
                      Featured
                    </span>
                  )}
                </div>

                <div className="absolute bottom-4 left-6 right-6 text-white">
                  <span className="text-[10px] font-sans uppercase tracking-widest text-tulip-200 font-semibold block mb-1">
                    {col.category || "Festive"} Collection
                  </span>
                  <h3 className="font-serif text-2xl font-medium">{col.title}</h3>
                </div>
              </div>

              {/* Body Content */}
              <div className="p-6 space-y-4">
                {col.storyQuote && (
                  <p className="font-sans text-xs text-charcoal-600 italic">
                    "{col.storyQuote}"
                  </p>
                )}
                <p className="font-sans text-xs text-charcoal-500 leading-relaxed line-clamp-3">
                  {col.description}
                </p>

                <div className="pt-2 flex items-center gap-4 text-xs font-sans text-charcoal-600">
                  <div className="flex items-center gap-1.5">
                    <Layers className="w-4 h-4 text-rose-500" />
                    <span>{col.itemCount || 0} Dress Designs</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-charcoal-400">
                    <span className="font-mono text-[11px]">/collections/{col.slug}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Actions Bar */}
            <div className="px-6 py-4 bg-blush-50/60 border-t border-tulip-100 flex items-center justify-between">
              <button
                onClick={() => handleToggleFeatured(col.id)}
                className={`text-xs font-sans font-medium flex items-center gap-1.5 transition-colors ${
                  col.isFeatured ? "text-rose-700" : "text-charcoal-500 hover:text-charcoal-800"
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{col.isFeatured ? "Featured Campaign" : "Make Featured"}</span>
              </button>

              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => openEditModal(col)}
                  className="text-xs text-charcoal-700"
                  leftIcon={<Edit2 className="w-3.5 h-3.5" />}
                >
                  Edit
                </Button>
                <button
                  onClick={() => setDeletingCollection(col)}
                  className="p-2 text-charcoal-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  title="Delete Collection"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* CREATE / EDIT COLLECTION MODAL */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingCollection ? "Edit Couture Collection" : "Create New Collection"}
      >
        <form onSubmit={handleSaveCollection} className="space-y-4 font-sans text-xs">
          <div>
            <label className="block text-[11px] uppercase tracking-wider text-charcoal-600 font-semibold mb-1">
              Collection Title *
            </label>
            <Input
              type="text"
              value={title}
              onChange={(e) => handleTitleChange(e.target.value)}
              placeholder="e.g. Monsoon Silk Reverie"
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] uppercase tracking-wider text-charcoal-600 font-semibold mb-1">
                Slug (URL Path) *
              </label>
              <Input
                type="text"
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                placeholder="monsoon-silk-reverie"
                required
              />
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-wider text-charcoal-600 font-semibold mb-1">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as any)}
                className="w-full px-4 py-2.5 rounded-xl border border-tulip-200 bg-white text-xs font-sans focus:outline-none focus:ring-2 focus:ring-rose-400"
              >
                <option value="Bridal">Bridal</option>
                <option value="Festive">Festive</option>
                <option value="Party Wear">Party Wear</option>
                <option value="Casual">Casual</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-[11px] uppercase tracking-wider text-charcoal-600 font-semibold mb-1">
              Editorial Story Quote
            </label>
            <Input
              type="text"
              value={storyQuote}
              onChange={(e) => setStoryQuote(e.target.value)}
              placeholder='e.g. "Whispering silks draped like monsoon rain."'
            />
          </div>

          <div>
            <label className="block text-[11px] uppercase tracking-wider text-charcoal-600 font-semibold mb-1">
              Description
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Atmospheric narrative and inspiration behind this collection..."
              className="w-full px-4 py-2.5 rounded-xl border border-tulip-200 bg-white text-xs font-sans focus:outline-none focus:ring-2 focus:ring-rose-400"
            />
          </div>

          {/* Banner Image URL & File Upload */}
          <div>
            <label className="block text-[11px] uppercase tracking-wider text-charcoal-600 font-semibold mb-1">
              Cover Banner Image *
            </label>
            <div className="flex gap-2 mb-2">
              <Input
                type="text"
                value={bannerImageUrl}
                onChange={(e) => setBannerImageUrl(e.target.value)}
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

            {bannerImageUrl && (
              <div className="relative h-28 w-full rounded-xl overflow-hidden border border-tulip-200">
                <Image
                  src={bannerImageUrl}
                  alt="Preview"
                  fill
                  className="object-cover"
                />
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4 items-center pt-2">
            <div>
              <label className="block text-[11px] uppercase tracking-wider text-charcoal-600 font-semibold mb-1">
                Display Order Sequence
              </label>
              <Input
                type="number"
                min={1}
                max={99}
                value={displayOrder}
                onChange={(e) => setDisplayOrder(parseInt(e.target.value) || 1)}
              />
            </div>

            <div className="flex items-center gap-2 pt-5">
              <input
                type="checkbox"
                id="isFeatured"
                checked={isFeatured}
                onChange={(e) => setIsFeatured(e.target.checked)}
                className="w-4 h-4 rounded text-rose-600 focus:ring-rose-400 border-tulip-300"
              />
              <label htmlFor="isFeatured" className="text-xs text-charcoal-700 cursor-pointer font-medium">
                Feature on Lookbook Carousel
              </label>
            </div>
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
              {editingCollection ? "Save Changes" : "Create Collection"}
            </Button>
          </div>
        </form>
      </Modal>

      {/* DELETE CONFIRMATION MODAL */}
      <Modal
        isOpen={Boolean(deletingCollection)}
        onClose={() => setDeletingCollection(null)}
        title="Delete Collection"
      >
        <div className="space-y-4 font-sans text-xs">
          <p className="text-charcoal-600">
            Are you sure you wish to delete the collection{" "}
            <strong className="text-charcoal-900 font-serif text-sm">
              "{deletingCollection?.title}"
            </strong>
            ? This action cannot be undone.
          </p>
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-tulip-100">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setDeletingCollection(null)}
            >
              Cancel
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={handleDeleteCollection}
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
