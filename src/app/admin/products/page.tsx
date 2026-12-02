"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { ALL_PRODUCTS, ALL_COLLECTIONS } from "@/lib/data";
import { formatINR } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Modal } from "@/components/ui/Modal";
import { useToast } from "@/components/ui/Toast";
import { uploadImageToStorage } from "@/lib/storage";
import { safeGetStorageArray, safeSetStorageJSON } from "@/lib/localStorage";
import {
  Search,
  Plus,
  Minus,
  Edit2,
  Trash2,
  ExternalLink,
  ShoppingBag,
  Sparkles,
  AlertTriangle,
  Check,
  CheckCircle2,
  Upload,
  X,
  Palette,
  Tag,
  Scissors,
} from "lucide-react";
import { Product, Collection, DressSize, ColorSwatch, ProductImage } from "@/types";

const DRESS_SIZES: DressSize[] = ["XS", "S", "M", "L", "XL", "Custom"];

export default function AdminProductsPage() {
  const { toast } = useToast();
  const [products, setProducts] = useState<Product[]>(ALL_PRODUCTS);
  const [collections, setCollections] = useState<Collection[]>(ALL_COLLECTIONS);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCollection, setSelectedCollection] = useState<string>("all");
  const [stockFilter, setStockFilter] = useState<"all" | "low" | "out">("all");

  // Add / Edit Product Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Form Fields
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [collectionId, setCollectionId] = useState("");
  const [basePriceInr, setBasePriceInr] = useState<number>(28500);
  const [discountedPriceInr, setDiscountedPriceInr] = useState<string>("");
  const [fabric, setFabric] = useState("Pure Mulberry Silk");
  const [occasion, setOccasion] = useState<"Bridal" | "Festive" | "Party Wear" | "Casual" | "Cocktail">("Festive");
  const [badge, setBadge] = useState<"" | "New" | "Bestseller" | "Limited" | "Exclusive">("");
  const [tagline, setTagline] = useState("");
  const [description, setDescription] = useState("");
  const [craftsmanshipDetails, setCraftsmanshipDetails] = useState("");
  const [washCare, setWashCare] = useState("Dry clean only by luxury silk specialists.");
  const [tagsInput, setTagsInput] = useState("Silk, Hand Embroidery, Corset");

  // Stock per size: Record<DressSize, number>
  const [sizeStock, setSizeStock] = useState<Record<string, number>>({
    XS: 2,
    S: 4,
    M: 5,
    L: 3,
    XL: 2,
    Custom: 10,
  });

  // Multiple Images State
  const [images, setImages] = useState<ProductImage[]>([]);
  const [imageUrlInput, setImageUrlInput] = useState("");
  const [isUploading, setIsUploading] = useState(false);

  // Colours
  const [colorSwatches, setColorSwatches] = useState<ColorSwatch[]>([
    { name: "Rose Blush", hex: "#F4C2D0" },
    { name: "Deep Rose", hex: "#8E2F4A" },
  ]);
  const [newColorName, setNewColorName] = useState("");
  const [newColorHex, setNewColorHex] = useState("#C2556F");

  // Delete confirmation
  const [deletingProduct, setDeletingProduct] = useState<Product | null>(null);

  // Load from localStorage on mount
  useEffect(() => {
    const storedProds = safeGetStorageArray<Product>("ramya_products", (item) =>
      item && typeof item === "object" && typeof (item as Product).id === "string"
        ? (item as Product)
        : null
    );
    if (storedProds.length > 0) {
      setProducts(storedProds);
    }

    const storedCols = safeGetStorageArray<Collection>("ramya_collections", (item) =>
      item && typeof item === "object" && typeof (item as Collection).id === "string"
        ? (item as Collection)
        : null
    );
    if (storedCols.length > 0) {
      setCollections(storedCols);
    }
  }, []);

  const saveProductsToStorage = (updated: Product[]) => {
    setProducts(updated);
    if (safeSetStorageJSON("ramya_products", updated) && typeof window !== "undefined") {
      try {
        window.dispatchEvent(new Event("storage"));
      } catch {}
    }
  };

  // Open Create Modal
  const handleOpenCreateModal = () => {
    setEditingProduct(null);
    setName("");
    setSlug("");
    setCollectionId(collections[0]?.id || "");
    setBasePriceInr(29500);
    setDiscountedPriceInr("");
    setFabric("Pure Mulberry Silk & French Lace");
    setOccasion("Festive");
    setBadge("New");
    setTagline("Sculpted with ethereal drapes and hand-embroidered flourishes.");
    setDescription(
      "Beautifully crafted with fine studio craftsmanship, featuring delicate corset detailing and fluid silken flounces."
    );
    setCraftsmanshipDetails("18-point internal boning, French seam finishing, and hand-pleated silk organza.");
    setWashCare("Dry clean only. Store wrapped in acid-free muslin cloth.");
    setTagsInput("Handmade, Silk, Festive Gown, Embroidered");
    setSizeStock({
      XS: 2,
      S: 4,
      M: 5,
      L: 3,
      XL: 2,
      Custom: 10,
    });
    setImages([
      {
        id: "img-1",
        imageUrl:
          "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=1200&q=85",
        displayOrder: 1,
        isPrimary: true,
      },
    ]);
    setColorSwatches([
      { name: "Tulip Rose", hex: "#C2556F" },
      { name: "Soft Blush", hex: "#F4C2D0" },
    ]);
    setIsModalOpen(true);
  };

  // Open Edit Modal
  const handleOpenEditModal = (p: Product) => {
    setEditingProduct(p);
    setName(p.name);
    setSlug(p.slug);
    setCollectionId(p.collectionId || collections[0]?.id || "");
    setBasePriceInr(p.basePriceInr);
    setDiscountedPriceInr(p.discountedPriceInr ? String(p.discountedPriceInr) : "");
    setFabric(p.fabric || "Pure Mulberry Silk");
    setOccasion((p.occasion as any) || "Festive");
    setBadge((p.badge as any) || "");
    setTagline(p.tagline || "");
    setDescription(p.description);
    setCraftsmanshipDetails(p.craftsmanshipDetails || "");
    setWashCare(p.washCare || "Dry clean only.");
    setTagsInput(p.tags ? p.tags.join(", ") : "Silk, Handmade");

    // Populate Size Stock
    const initialSizeStock: Record<string, number> = p.sizeStock || {
      XS: Math.max(1, Math.floor((p.stockCount || 10) / 4)),
      S: Math.max(2, Math.floor((p.stockCount || 10) / 3)),
      M: Math.max(3, Math.floor((p.stockCount || 10) / 2)),
      L: Math.max(1, Math.floor((p.stockCount || 10) / 4)),
      XL: 1,
      Custom: 10,
    };
    setSizeStock(initialSizeStock);
    setImages(p.images && p.images.length > 0 ? p.images : [
      {
        id: "img-default",
        imageUrl: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=1200&q=85",
        displayOrder: 1,
        isPrimary: true,
      }
    ]);
    setColorSwatches(p.colors || [{ name: "Rose", hex: "#C2556F" }]);
    setIsModalOpen(true);
  };

  const handleNameChange = (val: string) => {
    setName(val);
    if (!editingProduct) {
      setSlug(
        val
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/(^-|-$)+/g, "")
      );
    }
  };

  // Multiple Image Upload (Supabase Storage with fallback)
  const handleImageFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setIsUploading(true);
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const res = await uploadImageToStorage(file, "products");
      if (res.url) {
        setImages((prev) => [
          ...prev,
          {
            id: "img-" + Date.now() + "-" + i,
            imageUrl: res.url,
            displayOrder: prev.length + 1,
            isPrimary: prev.length === 0,
          },
        ]);
      }
    }
    setIsUploading(false);
    toast({
      title: "Images Processed",
      message: `${files.length} dress photograph(s) added to gallery.`,
      type: "success",
    });
  };

  const handleAddImageUrl = () => {
    if (!imageUrlInput.trim()) return;
    setImages((prev) => [
      ...prev,
      {
        id: "img-" + Date.now(),
        imageUrl: imageUrlInput.trim(),
        displayOrder: prev.length + 1,
        isPrimary: prev.length === 0,
      },
    ]);
    setImageUrlInput("");
  };

  const handleSetPrimaryImage = (id: string) => {
    setImages((prev) =>
      prev.map((img) => ({
        ...img,
        isPrimary: img.id === id,
      }))
    );
  };

  const handleRemoveImage = (id: string) => {
    setImages((prev) => {
      const filtered = prev.filter((img) => img.id !== id);
      if (filtered.length > 0 && !filtered.some((img) => img.isPrimary)) {
        filtered[0].isPrimary = true;
      }
      return filtered;
    });
  };

  // Color Swatches
  const handleAddColor = () => {
    if (!newColorName.trim()) return;
    setColorSwatches((prev) => [
      ...prev,
      { name: newColorName.trim(), hex: newColorHex },
    ]);
    setNewColorName("");
  };

  const handleRemoveColor = (index: number) => {
    setColorSwatches((prev) => prev.filter((_, i) => i !== index));
  };

  // Stock per size change
  const handleSizeStockChange = (size: DressSize, qty: number) => {
    setSizeStock((prev) => ({
      ...prev,
      [size]: Math.max(0, qty),
    }));
  };

  // Save product (Add or Edit)
  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      toast({ title: "Name is required", type: "error" });
      return;
    }
    if (images.length === 0) {
      toast({ title: "At least one dress image is required", type: "error" });
      return;
    }

    const totalStock = Object.entries(sizeStock).reduce(
      (sum, [sz, qty]) => (sz === "Custom" ? sum : sum + qty),
      0
    );

    const selectedCol = collections.find((c) => c.id === collectionId);
    const parsedTags = tagsInput
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);

    const cleanSlug =
      slug.trim() ||
      name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)+/g, "");

    const primaryImg = images.find((img) => img.isPrimary) || images[0];

    if (editingProduct) {
      // Edit
      const updated = products.map((p) => {
        if (p.id === editingProduct.id) {
          return {
            ...p,
            name: name.trim(),
            slug: cleanSlug,
            collectionId,
            collectionName: selectedCol?.title || p.collectionName,
            basePriceInr: Number(basePriceInr),
            discountedPriceInr: discountedPriceInr ? Number(discountedPriceInr) : undefined,
            fabric: fabric.trim(),
            occasion,
            badge: badge || undefined,
            tagline: tagline.trim(),
            description: description.trim(),
            craftsmanshipDetails: craftsmanshipDetails.trim(),
            washCare: washCare.trim(),
            tags: parsedTags,
            sizeStock,
            stockCount: totalStock,
            images,
            secondaryImageUrl: images[1]?.imageUrl || primaryImg.imageUrl,
            colors: colorSwatches,
          };
        }
        return p;
      });
      saveProductsToStorage(updated);
      toast({
        title: "Garment Updated",
        message: `"${name}" details, sizes, and imagery saved successfully.`,
        type: "success",
      });
    } else {
      // Create New
      const newProduct: Product = {
        id: "prod-" + Date.now(),
        name: name.trim(),
        slug: cleanSlug,
        collectionId,
        collectionName: selectedCol?.title || "Custom Collection",
        basePriceInr: Number(basePriceInr),
        discountedPriceInr: discountedPriceInr ? Number(discountedPriceInr) : undefined,
        fabric: fabric.trim(),
        occasion,
        badge: badge || undefined,
        tagline: tagline.trim(),
        description: description.trim(),
        craftsmanshipDetails: craftsmanshipDetails.trim(),
        washCare: washCare.trim(),
        tags: parsedTags,
        sizeStock,
        stockCount: totalStock,
        images,
        secondaryImageUrl: images[1]?.imageUrl || primaryImg.imageUrl,
        colors: colorSwatches,
        isCustomizable: true,
        isFeatured: true,
        isPublished: true,
        createdAt: new Date().toISOString(),
      };
      const updated = [newProduct, ...products];
      saveProductsToStorage(updated);
      toast({
        title: "Garment Published",
        message: `"${name}" added to boutique and inventory.`,
        type: "success",
      });
    }

    setIsModalOpen(false);
  };

  // Quick adjust total stock
  const handleQuickAdjustStock = (productId: string, delta: number) => {
    const updated = products.map((p) => {
      if (p.id === productId) {
        const newTotal = Math.max(0, (p.stockCount ?? 0) + delta);
        return { ...p, stockCount: newTotal };
      }
      return p;
    });
    saveProductsToStorage(updated);
    toast({
      title: "Inventory Adjusted",
      type: "success",
    });
  };

  const handleDeleteProduct = () => {
    if (!deletingProduct) return;
    const updated = products.filter((p) => p.id !== deletingProduct.id);
    saveProductsToStorage(updated);
    toast({
      title: "Garment Removed",
      message: `"${deletingProduct.name}" removed from inventory.`,
      type: "success",
    });
    setDeletingProduct(null);
  };

  // Filtering
  const filteredProducts = products.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.slug.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.fabric?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (p.tags && p.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase())));

    const matchesCollection =
      selectedCollection === "all" || p.collectionId === selectedCollection;

    const matchesStock =
      stockFilter === "all" ||
      (stockFilter === "low" && (p.stockCount ?? 0) > 0 && (p.stockCount ?? 0) <= 2) ||
      (stockFilter === "out" && (p.stockCount ?? 0) === 0);

    return matchesSearch && matchesCollection && matchesStock;
  });

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl text-charcoal-900 font-medium">
            Products & Studio Inventory
          </h1>
          <p className="font-sans text-xs text-charcoal-500 mt-1">
            Manage made-to-measure styles, multiple gallery views, size stock, fabric notes, and colorways.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link href="/shop" target="_blank">
            <Button variant="secondary" size="sm" rightIcon={<ExternalLink className="w-3.5 h-3.5" />}>
              Shop
            </Button>
          </Link>
          <Button
            variant="primary"
            size="sm"
            onClick={handleOpenCreateModal}
            leftIcon={<Plus className="w-4 h-4" />}
          >
            Add New Dress
          </Button>
        </div>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="bg-white rounded-3xl border border-tulip-200/80 shadow-soft p-4 sm:p-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-charcoal-400" />
          <input
            type="text"
            placeholder="Search silhouettes, fabric, tags..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-xs font-sans rounded-xl border border-tulip-200 bg-white focus:outline-none focus:ring-2 focus:ring-rose-400"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto font-sans text-xs">
          {/* Collection Filter */}
          <select
            value={selectedCollection}
            onChange={(e) => setSelectedCollection(e.target.value)}
            className="px-3 py-2 rounded-xl border border-tulip-200 bg-white text-xs font-sans text-charcoal-700 focus:outline-none focus:ring-2 focus:ring-rose-400"
          >
            <option value="all">All Lookbooks</option>
            {collections.map((col) => (
              <option key={col.id} value={col.id}>
                {col.title}
              </option>
            ))}
          </select>

          {/* Stock Filter Pills */}
          <div className="flex items-center gap-1.5 bg-blush-50 p-1 rounded-xl border border-tulip-100">
            {[
              { id: "all", label: "All Stock" },
              { id: "low", label: "Low (≤2)" },
              { id: "out", label: "Sold Out" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setStockFilter(tab.id as any)}
                className={`px-3 py-1 rounded-lg text-xs font-medium transition-all ${
                  stockFilter === tab.id
                    ? "bg-white text-rose-700 shadow-xs font-semibold"
                    : "text-charcoal-500 hover:text-charcoal-800"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Products Table */}
      <div className="bg-white rounded-3xl border border-tulip-200/80 shadow-soft overflow-hidden">
        {filteredProducts.length === 0 ? (
          <div className="p-16 text-center">
            <ShoppingBag className="w-12 h-12 text-rose-300 mx-auto mb-3" />
            <h3 className="font-serif text-xl text-charcoal-900 mb-1">No Silhouettes Found</h3>
            <p className="font-sans text-xs text-charcoal-500">
              Try adjusting your search criteria or add a new dress.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left font-sans text-xs">
              <thead className="bg-blush-50/70 border-b border-tulip-100 text-charcoal-500 uppercase text-[10px] tracking-wider">
                <tr>
                  <th className="py-3.5 px-6 font-semibold">Silhouette</th>
                  <th className="py-3.5 px-4 font-semibold">Lookbook</th>
                  <th className="py-3.5 px-4 font-semibold">Price</th>
                  <th className="py-3.5 px-4 font-semibold">Stock per Size</th>
                  <th className="py-3.5 px-4 font-semibold">Total Stock</th>
                  <th className="py-3.5 px-6 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-tulip-100/60">
                {filteredProducts.map((p) => {
                  const primaryImg = p.images?.find((img) => img.isPrimary) || p.images?.[0];
                  return (
                    <tr key={p.id} className="hover:bg-blush-50/40 transition-colors">
                      {/* Product Preview */}
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-3">
                          <div className="relative w-12 h-16 rounded-xl overflow-hidden bg-tulip-100 shrink-0 border border-tulip-200">
                            {primaryImg?.imageUrl && (
                              <Image
                                src={primaryImg.imageUrl}
                                alt={p.name}
                                fill
                                className="object-cover"
                              />
                            )}
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-serif text-sm font-medium text-charcoal-900">
                                {p.name}
                              </span>
                              {p.badge && (
                                <span className="px-2 py-0.5 rounded-full text-[9px] uppercase tracking-wider font-bold bg-rose-100 text-rose-800">
                                  {p.badge}
                                </span>
                              )}
                            </div>
                            <span className="text-[11px] text-charcoal-500 block">
                              {p.fabric || "Pure Mulberry Silk"}
                            </span>
                            {p.tags && p.tags.length > 0 && (
                              <div className="flex items-center gap-1 mt-1 flex-wrap">
                                {p.tags.slice(0, 3).map((t, idx) => (
                                  <span
                                    key={idx}
                                    className="text-[9px] px-1.5 py-0.5 rounded bg-tulip-50 text-charcoal-600 border border-tulip-100"
                                  >
                                    #{t}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
                      </td>

                      {/* Collection */}
                      <td className="py-4 px-4 text-charcoal-700">
                        <span className="font-medium text-charcoal-800 block">
                          {p.collectionName || "Collection"}
                        </span>
                        <span className="text-[10px] text-charcoal-400 capitalize">
                          {p.occasion || "Festive"}
                        </span>
                      </td>

                      {/* Price */}
                      <td className="py-4 px-4">
                        <span className="font-medium text-charcoal-900 block">
                          {formatINR(p.basePriceInr)}
                        </span>
                        {p.discountedPriceInr && (
                          <span className="text-[10px] text-charcoal-400 line-through">
                            {formatINR(p.discountedPriceInr)}
                          </span>
                        )}
                      </td>

                      {/* Stock per Size */}
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-1 flex-wrap max-w-xs">
                          {DRESS_SIZES.map((sz) => {
                            const count = p.sizeStock?.[sz] ?? 0;
                            return (
                              <span
                                key={sz}
                                className={`px-1.5 py-0.5 rounded text-[10px] font-mono font-medium ${
                                  count === 0
                                    ? "bg-gray-100 text-charcoal-400"
                                    : count <= 2
                                    ? "bg-amber-100 text-amber-800 font-bold"
                                    : "bg-rose-50 text-rose-700"
                                }`}
                              >
                                {sz}:{count}
                              </span>
                            );
                          })}
                        </div>
                      </td>

                      {/* Total Stock */}
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleQuickAdjustStock(p.id, -1)}
                            className="p-1 rounded bg-gray-100 hover:bg-tulip-100 text-charcoal-700"
                            title="Decrement stock"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                              (p.stockCount ?? 0) === 0
                                ? "bg-red-100 text-red-700"
                                : (p.stockCount ?? 0) <= 2
                                ? "bg-amber-100 text-amber-800"
                                : "bg-emerald-50 text-emerald-700"
                            }`}
                          >
                            {p.stockCount ?? 0}
                          </span>
                          <button
                            onClick={() => handleQuickAdjustStock(p.id, 1)}
                            className="p-1 rounded bg-gray-100 hover:bg-tulip-100 text-charcoal-700"
                            title="Increment stock"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </td>

                      {/* Actions */}
                      <td className="py-4 px-6 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Button
                            variant="secondary"
                            size="sm"
                            onClick={() => handleOpenEditModal(p)}
                            className="text-xs"
                            leftIcon={<Edit2 className="w-3 h-3" />}
                          >
                            Edit
                          </Button>
                          <button
                            onClick={() => setDeletingProduct(p)}
                            className="p-1.5 text-charcoal-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                            title="Delete Dress"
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
        )}
      </div>

      {/* ADD / EDIT PRODUCT MODAL */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingProduct ? "Edit Made-to-Measure Dress" : "Add New Dress Creation"}
        size="lg"
      >
        <form onSubmit={handleSaveProduct} className="space-y-6 font-sans text-xs">
          {/* Basic Info */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] uppercase tracking-wider text-charcoal-600 font-semibold mb-1">
                Dress Name *
              </label>
              <Input
                type="text"
                value={name}
                onChange={(e) => handleNameChange(e.target.value)}
                placeholder="e.g. Chandni Pearl Column Dress"
                required
              />
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-wider text-charcoal-600 font-semibold mb-1">
                Slug (URL Identifier) *
              </label>
              <Input
                type="text"
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                placeholder="chandni-pearl-column-dress"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-[11px] uppercase tracking-wider text-charcoal-600 font-semibold mb-1">
                Collection *
              </label>
              <select
                value={collectionId}
                onChange={(e) => setCollectionId(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-tulip-200 bg-white text-xs font-sans focus:outline-none focus:ring-2 focus:ring-rose-400"
              >
                {collections.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-wider text-charcoal-600 font-semibold mb-1">
                Base Price (₹) *
              </label>
              <Input
                type="number"
                min={1000}
                value={basePriceInr}
                onChange={(e) => setBasePriceInr(Number(e.target.value))}
                required
              />
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-wider text-charcoal-600 font-semibold mb-1">
                Badge / Highlight
              </label>
              <select
                value={badge}
                onChange={(e) => setBadge(e.target.value as any)}
                className="w-full px-3 py-2 rounded-xl border border-tulip-200 bg-white text-xs font-sans focus:outline-none focus:ring-2 focus:ring-rose-400"
              >
                <option value="">No Badge</option>
                <option value="New">New</option>
                <option value="Bestseller">Bestseller</option>
                <option value="Limited">Limited Edition</option>
                <option value="Exclusive">Boutique Exclusive</option>
              </select>
            </div>
          </div>

          {/* Fabric, Occasion & Tags */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-[11px] uppercase tracking-wider text-charcoal-600 font-semibold mb-1">
                Fabric *
              </label>
              <Input
                type="text"
                value={fabric}
                onChange={(e) => setFabric(e.target.value)}
                placeholder="Mulberry Silk, Velvet, Organza"
                required
              />
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-wider text-charcoal-600 font-semibold mb-1">
                Occasion
              </label>
              <select
                value={occasion}
                onChange={(e) => setOccasion(e.target.value as any)}
                className="w-full px-3 py-2 rounded-xl border border-tulip-200 bg-white text-xs font-sans focus:outline-none focus:ring-2 focus:ring-rose-400"
              >
                <option value="Bridal">Bridal</option>
                <option value="Festive">Festive</option>
                <option value="Party Wear">Party Wear</option>
                <option value="Cocktail">Cocktail</option>
                <option value="Casual">Casual</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-wider text-charcoal-600 font-semibold mb-1">
                Tags (Comma separated)
              </label>
              <Input
                type="text"
                value={tagsInput}
                onChange={(e) => setTagsInput(e.target.value)}
                placeholder="Silk, Hand Embroidery, Corset"
              />
            </div>
          </div>

          {/* STOCK PER SIZE */}
          <div className="p-4 rounded-2xl bg-blush-50/70 border border-tulip-200">
            <div className="flex items-center justify-between mb-3">
              <div>
                <span className="font-serif text-sm font-medium text-charcoal-900 block">
                  Inventory Allocation (Stock per Size)
                </span>
                <span className="text-[10px] text-charcoal-500 font-sans">
                  Define exact pieces in studio stock for each ready-to-wear size.
                </span>
              </div>
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
              {DRESS_SIZES.map((sz) => (
                <div key={sz} className="bg-white p-2.5 rounded-xl border border-tulip-100 text-center">
                  <span className="text-[11px] font-bold text-rose-700 block mb-1 font-mono">
                    {sz}
                  </span>
                  <input
                    type="number"
                    min={0}
                    value={sizeStock[sz] ?? 0}
                    onChange={(e) => handleSizeStockChange(sz, parseInt(e.target.value) || 0)}
                    className="w-full text-center py-1 text-xs border border-tulip-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-rose-400 font-mono font-semibold"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* MULTIPLE IMAGES UPLOAD (Supabase Storage with fallback) */}
          <div className="p-4 rounded-2xl bg-white border border-tulip-200 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <span className="font-serif text-sm font-medium text-charcoal-900 block">
                  Dress Imagery & Editorial Angles
                </span>
                <span className="text-[10px] text-charcoal-500 font-sans">
                  Upload multiple portraits (front, back detail, drape) to Supabase Storage.
                </span>
              </div>

              <label className="cursor-pointer px-4 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-800 text-xs font-semibold flex items-center gap-1.5 transition-colors self-start sm:self-auto">
                <Upload className="w-3.5 h-3.5" />
                <span>{isUploading ? "Uploading to Storage..." : "Upload Photos"}</span>
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleImageFileUpload}
                  className="hidden"
                  disabled={isUploading}
                />
              </label>
            </div>

            {/* URL Input option */}
            <div className="flex gap-2">
              <Input
                type="text"
                value={imageUrlInput}
                onChange={(e) => setImageUrlInput(e.target.value)}
                placeholder="Or paste external image URL..."
              />
              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={handleAddImageUrl}
              >
                Add URL
              </Button>
            </div>

            {/* Gallery Preview Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              {images.map((img) => (
                <div
                  key={img.id}
                  className={`relative rounded-xl overflow-hidden border-2 h-32 group ${
                    img.isPrimary ? "border-rose-500 shadow-xs" : "border-tulip-200"
                  }`}
                >
                  <Image
                    src={img.imageUrl}
                    alt="Gallery photo"
                    fill
                    className="object-cover"
                  />
                  {img.isPrimary && (
                    <span className="absolute top-1.5 left-1.5 px-2 py-0.5 rounded-full text-[9px] font-bold bg-rose-600 text-white shadow-xs">
                      Primary
                    </span>
                  )}
                  <div className="absolute inset-0 bg-charcoal-900/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                    {!img.isPrimary && (
                      <button
                        type="button"
                        onClick={() => handleSetPrimaryImage(img.id)}
                        className="px-2 py-1 rounded bg-white text-charcoal-900 text-[10px] font-semibold hover:bg-rose-50"
                      >
                        Set Main
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => handleRemoveImage(img.id)}
                      className="p-1.5 rounded bg-red-600 text-white hover:bg-red-700"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* COLOUR SWATCHES BUILDER */}
          <div className="p-4 rounded-2xl bg-blush-50/70 border border-tulip-200 space-y-3">
            <span className="font-serif text-sm font-medium text-charcoal-900 block">
              Color Palette Swatches
            </span>

            <div className="flex flex-wrap items-center gap-2">
              {colorSwatches.map((swatch, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white border border-tulip-200 text-xs"
                >
                  <span
                    className="w-3.5 h-3.5 rounded-full border border-black/10 shrink-0"
                    style={{ backgroundColor: swatch.hex }}
                  />
                  <span className="text-charcoal-800 font-medium">{swatch.name}</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveColor(idx)}
                    className="text-charcoal-400 hover:text-red-600 ml-1"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-2 pt-1">
              <input
                type="color"
                value={newColorHex}
                onChange={(e) => setNewColorHex(e.target.value)}
                className="w-8 h-8 rounded-lg cursor-pointer border border-tulip-300"
              />
              <Input
                type="text"
                placeholder="Swatch Name (e.g. Mulberry Noir)"
                value={newColorName}
                onChange={(e) => setNewColorName(e.target.value)}
              />
              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={handleAddColor}
              >
                Add Swatch
              </Button>
            </div>
          </div>

          {/* Description & Craftsmanship Details */}
          <div className="space-y-3">
            <div>
              <label className="block text-[11px] uppercase tracking-wider text-charcoal-600 font-semibold mb-1">
                Editorial Description *
              </label>
              <textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-tulip-200 bg-white text-xs font-sans focus:outline-none focus:ring-2 focus:ring-rose-400"
                required
              />
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-wider text-charcoal-600 font-semibold mb-1">
                Craftsmanship & Stitching Details
              </label>
              <Input
                type="text"
                value={craftsmanshipDetails}
                onChange={(e) => setCraftsmanshipDetails(e.target.value)}
                placeholder="18-point internal corsetry, French Chantilly lace, hand pleating..."
              />
            </div>
          </div>

          {/* Form Actions */}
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
              {editingProduct ? "Save Garment Changes" : "Publish to Storefront"}
            </Button>
          </div>
        </form>
      </Modal>

      {/* DELETE CONFIRMATION MODAL */}
      <Modal
        isOpen={Boolean(deletingProduct)}
        onClose={() => setDeletingProduct(null)}
        title="Delete Garment"
      >
        <div className="space-y-4 font-sans text-xs">
          <p className="text-charcoal-600">
            Are you sure you wish to delete{" "}
            <strong className="text-charcoal-900 font-serif text-sm">
              "{deletingProduct?.name}"
            </strong>
            ? This will remove the silhouette from inventory and customer catalogs.
          </p>
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-tulip-100">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setDeletingProduct(null)}
            >
              Cancel
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={handleDeleteProduct}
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
