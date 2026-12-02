"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Product, DressSize, CustomMeasurements } from "@/types";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { Input, Textarea } from "@/components/ui/Input";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { useToast } from "@/components/ui/Toast";
import { getDiscountPercentage } from "@/lib/utils";
import { isComingSoon } from "@/lib/site-mode";
import { Price } from "@/components/price";
import { getMatchingAccessories, getRelatedProducts } from "@/lib/data";
import { DressCard } from "@/components/products/DressCard";
import { QuickViewModal } from "@/components/products/QuickViewModal";
import { ColorSwatchPicker } from "@/components/products/ColorSwatchPicker";
import { SaleBadge } from "@/components/products/SaleBadge";
import { IMAGES } from "@/constants/images";
import { ALTERATIONS_COPY } from "@/config/content";
import {
  Heart,
  ShoppingBag,
  Sparkles,
  Truck,
  ShieldCheck,
  RotateCcw,
  Ruler,
  ChevronDown,
  ChevronRight,
  ChevronLeft,
  Scissors,
  ArrowRight,
  MessageCircle,
} from "lucide-react";

interface ProductDetailViewProps {
  product: Product;
}

export const ProductDetailView: React.FC<ProductDetailViewProps> = ({
  product,
}) => {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState<DressSize>("M");
  const [selectedColor, setSelectedColor] = useState<string>(
    product.colors?.[0]?.name || "Original"
  );
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const [isCustomMeasurementsOpen, setIsCustomMeasurementsOpen] = useState(false);
  const [customMeasurements, setCustomMeasurements] = useState<CustomMeasurements>({
    bust: 36,
    waist: 28,
    hips: 38,
    height: 165,
    notes: "",
  });

  // Accordion state
  const [openAccordion, setOpenAccordion] = useState<string | null>("care-fabric");

  // Pincode checker
  const [pincode, setPincode] = useState("");
  const [pincodeResult, setPincodeResult] = useState<{
    valid: boolean;
    message: string;
  } | null>(null);

  // Zoom lens effect
  const [zoomPos, setZoomPos] = useState({ x: 0, y: 0, show: false });
  const imageContainerRef = useRef<HTMLDivElement>(null);

  // Quick view for recommendations
  const [recommendationQuickView, setRecommendationQuickView] = useState<Product | null>(null);

  const { addItem } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { toast } = useToast();

  const inWishlist = isInWishlist(product.id);
  const activePrice = product.discountedPriceInr || product.basePriceInr;
  const SIZES: DressSize[] = ["XS", "S", "M", "L", "XL", "Custom"];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!imageContainerRef.current) return;
    const { left, top, width, height } =
      imageContainerRef.current.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomPos({ x, y, show: true });
  };

  const handleMouseLeave = () => {
    setZoomPos((prev) => ({ ...prev, show: false }));
  };

  const handleCheckPincode = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^\d{6}$/.test(pincode.trim())) {
      setPincodeResult({
        valid: false,
        message: "Please enter a valid 6-digit Indian PIN code.",
      });
      return;
    }
    setPincodeResult({
      valid: true,
      message: "✨ Complimentary Insured Express Delivery available. Arrives in 3–5 business days.",
    });
  };

  const handleAddToCart = () => {
    addItem({
      productId: product.id,
      productName: product.name,
      slug: product.slug,
      image: product.images[0].imageUrl,
      size: selectedSize,
      color: selectedColor,
      priceInr: activePrice,
      quantity: 1,
      customMeasurements:
        selectedSize === "Custom" ? customMeasurements : undefined,
      maxStock: product.stockCount || 5,
    });
    toast({
      title: "Added to Your Bag",
      message: `${product.name} (Size ${selectedSize}, ${selectedColor}) has been added to your bag.`,
      type: "success",
    });
  };

  const relatedProducts = getRelatedProducts(product);

  const matchingAccessories = getMatchingAccessories(product);

  return (
    <div className="min-h-screen bg-blush-50 pb-28 pt-24 sm:pt-28">
      {/* Breadcrumb Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <nav className="flex items-center gap-2 text-xs font-sans text-charcoal-500">
          <Link href="/" className="hover:text-rose-600 transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link href="/collections" className="hover:text-rose-600 transition-colors">
            Collections
          </Link>
          <span>/</span>
          {product.collectionName && (
            <>
              <span className="text-charcoal-700">{product.collectionName}</span>
              <span>/</span>
            </>
          )}
          <span className="text-rose-600 font-medium truncate max-w-[200px]">
            {product.name}
          </span>
        </nav>
      </div>

      {/* Main Product Presentation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* LEFT 7 COLS: LARGE IMAGE GALLERY WITH THUMBNAILS & ZOOM */}
          <div className="lg:col-span-7 flex flex-col-reverse md:flex-row gap-4 items-start">
            {/* Thumbnails on Left (Desktop) / Bottom (Mobile) */}
            {product.images.length > 1 && (
              <div className="flex md:flex-col gap-3 overflow-x-auto md:overflow-y-auto max-h-[680px] scrollbar-none pb-2 md:pb-0 shrink-0">
                {product.images.map((img, idx) => (
                  <button
                    key={img.id}
                    onClick={() => setActiveImageIndex(idx)}
                    aria-label={`View image ${idx + 1} of ${product.images.length}: ${product.name}`}
                    className={`relative aspect-[4/5] w-16 sm:w-20 rounded-xl overflow-hidden bg-[#FFF8F8] border-2 transition-all shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 ${
                      idx === activeImageIndex
                        ? "border-rose-500 shadow-md ring-2 ring-tulip-200"
                        : "border-tulip-200/80 opacity-70 hover:opacity-100"
                    }`}
                  >
                    <Image
                      src={img.imageUrl}
                      alt={`${product.name} atelier view ${idx + 1}`}
                      fill
                      className="object-cover object-top"
                    />
                  </button>
                ))}
              </div>
            )}

            {/* Main Featured Image with Hover Zoom Lens */}
            <div
              ref={imageContainerRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              className="relative aspect-[4/5] w-full rounded-3xl overflow-hidden bg-[#FFF8F8] shadow-card border border-tulip-200 cursor-crosshair group"
            >
              <Image
                src={
                  product.images[activeImageIndex]?.imageUrl ||
                  product.images[0].imageUrl
                }
                alt={product.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-cover object-top transition-transform duration-300"
                style={
                  zoomPos.show
                    ? {
                        transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`,
                        transform: "scale(1.7)",
                      }
                    : { transform: "scale(1)" }
                }
              />

              {/* Prev / Next arrows for mobile swipe/navigation */}
              {product.images.length > 1 && (
                <>
                  <button
                    onClick={() =>
                      setActiveImageIndex((prev) =>
                        prev === 0 ? product.images.length - 1 : prev - 1
                      )
                    }
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 backdrop-blur-md text-charcoal-800 flex items-center justify-center hover:bg-white shadow-md transition-all"
                    aria-label="Previous image"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() =>
                      setActiveImageIndex((prev) =>
                        prev === product.images.length - 1 ? 0 : prev + 1
                      )
                    }
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 backdrop-blur-md text-charcoal-800 flex items-center justify-center hover:bg-white shadow-md transition-all"
                    aria-label="Next image"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}

            </div>
          </div>

          {/* RIGHT 5 COLS: PRODUCT DETAILS, ACTIONS & ATELIER OPTIONS */}
          <div className="lg:col-span-5 flex flex-col justify-start">
            {/* Collection Eyebrow */}
            {product.collectionName && (
              <span className="text-xs uppercase font-sans tracking-widest text-rose-500 font-semibold mb-2 block">
                {product.collectionName}
              </span>
            )}

            {/* Product Title */}
            <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-charcoal-900 leading-tight">
              {product.name}
            </h1>

            {/* Pricing */}
            <div className="flex flex-wrap items-center gap-3 my-4">
              <Price
                amount={activePrice}
                size="lg"
                className={!isComingSoon ? "font-serif text-3xl font-medium text-charcoal-900" : undefined}
              />
              {!isComingSoon &&
                getDiscountPercentage(product.basePriceInr, product.discountedPriceInr) !== null && (
                  <>
                    <span className="font-sans text-base text-charcoal-400 line-through">
                      <Price amount={product.basePriceInr} />
                    </span>
                    <SaleBadge
                      basePriceInr={product.basePriceInr}
                      discountedPriceInr={product.discountedPriceInr}
                    />
                  </>
                )}
              {!isComingSoon && (
                <span className="text-xs font-sans text-charcoal-500 font-light">
                  (Inclusive of all taxes)
                </span>
              )}
            </div>

            {/* Short Tagline */}
            <p className="font-sans text-sm text-charcoal-600 font-light leading-relaxed mb-6">
              {product.description}
            </p>

            {/* Colour Selector */}
            {product.colors && product.colors.length > 0 && (
              <div className="mb-6 pb-6 border-b border-tulip-200/80">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-sans uppercase tracking-wider text-charcoal-800 font-semibold">
                    Colour Palette:{" "}
                    <span className="font-normal text-rose-600">{selectedColor}</span>
                  </span>
                </div>
                <ColorSwatchPicker
                  colors={product.colors}
                  selectedColor={selectedColor}
                  onSelect={setSelectedColor}
                  size="md"
                  ringOffsetClass="ring-offset-blush-50"
                />
              </div>
            )}

            {/* Size Selector */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-sans uppercase tracking-wider text-charcoal-800 font-semibold">
                  Size Selection
                </span>
                <button
                  type="button"
                  onClick={() => setIsSizeGuideOpen(true)}
                  className="inline-flex items-center gap-1.5 text-xs font-sans text-rose-600 hover:text-deep-rose-800 font-medium"
                >
                  <Ruler className="w-3.5 h-3.5" />
                  <span>Size & Fit Guide</span>
                </button>
              </div>

              <div className="grid grid-cols-6 gap-2 sm:gap-2.5">
                {SIZES.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => {
                      setSelectedSize(size);
                      if (size === "Custom") {
                        setIsCustomMeasurementsOpen(true);
                      }
                    }}
                    className={`py-3 text-xs sm:text-sm font-sans font-medium rounded-xl border transition-all text-center ${
                      selectedSize === size
                        ? "bg-rose-500 text-white border-rose-500 shadow-soft"
                        : "bg-white text-charcoal-800 border-tulip-200 hover:border-rose-300 shadow-xs"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>

              {selectedSize === "Custom" && (
                <div className="mt-3 p-3 bg-tulip-100/60 rounded-xl border border-tulip-200 flex items-center justify-between text-xs font-sans text-charcoal-800">
                  <span className="flex items-center gap-2">
                    <Scissors className="w-4 h-4 text-rose-600" />
                    <span>Custom Measurements Saved</span>
                  </span>
                  <button
                    onClick={() => setIsCustomMeasurementsOpen(true)}
                    className="text-rose-600 font-semibold hover:underline"
                  >
                    Edit Measurements &rarr;
                  </button>
                </div>
              )}
            </div>

            {/* Stock indicator */}
            <div className="mb-6 flex items-center gap-2 text-xs font-sans text-charcoal-700">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse shrink-0" />
              <span>
                {product.stockCount && product.stockCount <= 3
                  ? `Only ${product.stockCount} pieces remaining in size ${selectedSize} • Stitched by hand`
                  : "In Stock at our Studio • Custom Fit Available"}
              </span>
            </div>

            {/* Delivery Timeline: Made to order */}
            <div className="flex items-center gap-2 mb-3.5 text-xs sm:text-sm font-sans font-medium text-charcoal-800 bg-tulip-50 border border-tulip-200/90 px-3.5 py-2.5 rounded-xl">
              <span className="w-2 h-2 rounded-full bg-rose-500 shrink-0" />
              <span>Made to order: delivery in 3-4 weeks</span>
            </div>

            {/* Primary Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 mb-3">
              <Button
                variant="primary"
                size="lg"
                onClick={handleAddToCart}
                leftIcon={<ShoppingBag className="w-5 h-5" />}
                className="flex-1 justify-center py-4 text-sm font-semibold shadow-elevated"
              >
                Add to Bag
              </Button>

              <Button
                variant={inWishlist ? "deep" : "secondary"}
                size="lg"
                onClick={() =>
                  toggleWishlist({
                    productId: product.id,
                    name: product.name,
                    slug: product.slug,
                    image: product.images[0].imageUrl,
                    priceInr: activePrice,
                    discountedPriceInr: product.discountedPriceInr,
                    tagline: product.tagline,
                  })
                }
                leftIcon={
                  <Heart className={`w-5 h-5 ${inWishlist ? "fill-white" : ""}`} />
                }
                className="justify-center sm:px-6"
              >
                {inWishlist ? "Saved" : "Wishlist"}
              </Button>
            </div>

            {/* WhatsApp Direct Inquire Button */}
            <a
              href={`https://wa.me/919214517402?text=${encodeURIComponent(
                isComingSoon
                  ? `Hello Ramya Designs Studio! I'm looking at the ${product.name}. Could you help me with sizing or customization?`
                  : `Hello Ramya Designs Studio! I'm looking at the ${product.name} (₹${activePrice}). Could you help me with sizing or customization?`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full mb-8 py-3 px-4 rounded-xl border border-tulip-300 bg-tulip-50/80 hover:bg-tulip-100/80 text-rose-600 font-sans text-xs font-semibold flex items-center justify-center gap-2 transition-colors shadow-xs"
            >
              <MessageCircle className="w-4 h-4 text-rose-500" />
              <span>Ask Ramya Designs Studio on WhatsApp about this dress</span>
            </a>

            {/* Delivery PIN Code Checker */}
            <div className="p-4 sm:p-5 rounded-2xl bg-white border border-tulip-200/90 shadow-soft mb-8">
              <div className="flex items-center gap-2 text-xs font-sans font-semibold uppercase tracking-wider text-charcoal-800 mb-2">
                <Truck className="w-4 h-4 text-rose-500" />
                <span>Estimate Delivery Across India</span>
              </div>
              <form onSubmit={handleCheckPincode} className="flex gap-2">
                <input
                  type="text"
                  maxLength={6}
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  placeholder="Enter 6-digit PIN code (e.g. 400001)"
                  className="flex-1 px-3.5 py-2.5 rounded-xl border border-rose-200 text-xs font-sans text-charcoal-900 focus:outline-none focus:border-rose-500"
                />
                <Button type="submit" variant="secondary" size="sm">
                  Check
                </Button>
              </form>
              {pincodeResult && (
                <p
                  className={`text-xs font-sans mt-2.5 leading-relaxed ${
                    pincodeResult.valid ? "text-emerald-700 font-medium" : "text-red-500"
                  }`}
                >
                  {pincodeResult.message}
                </p>
              )}
            </div>

            {/* Accordion Sections: Details, Care, Shipping & Returns */}
            <div className="border-t border-tulip-200/80 divide-y divide-tulip-200/70">
              {/* Care & Fabric Accordion */}
              <div className="py-4">
                <button
                  onClick={() =>
                    setOpenAccordion(openAccordion === "care-fabric" ? null : "care-fabric")
                  }
                  className="w-full flex items-center justify-between text-left font-serif text-xl text-charcoal-900 py-1"
                >
                  <span>Care & Fabric</span>
                  <ChevronDown
                    className={`w-5 h-5 text-rose-500 transition-transform duration-300 ${
                      openAccordion === "care-fabric" ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {openAccordion === "care-fabric" && (
                  <div className="pt-3 pb-2 text-xs font-sans text-charcoal-600 leading-relaxed space-y-3">
                    <div className="p-3.5 bg-tulip-50/70 rounded-xl border border-tulip-200/80 space-y-2">
                      <p className="text-charcoal-900 font-medium">
                        <strong className="text-rose-600 font-semibold">Fabric:</strong>{" "}
                        {product.fabric || "Pure Mulberry Silk"}
                      </p>
                      <p className="text-charcoal-700">
                        <strong className="text-rose-600 font-semibold">Care:</strong>{" "}
                        {product.washCare || "Specialist Dry Clean Only. Store in breathable cloth bag."}
                      </p>
                    </div>
                    <p className="text-charcoal-500 font-light">
                      Handcrafted with pure yarns and delicate embroidery. Handle gently and avoid spraying perfume directly on embellishments.
                    </p>
                  </div>
                )}
              </div>

              {/* Details & Craftsmanship */}
              <div className="py-4">
                <button
                  onClick={() =>
                    setOpenAccordion(openAccordion === "details" ? null : "details")
                  }
                  className="w-full flex items-center justify-between text-left font-serif text-xl text-charcoal-900 py-1"
                >
                  <span>Details & Craftsmanship</span>
                  <ChevronDown
                    className={`w-5 h-5 text-rose-500 transition-transform duration-300 ${
                      openAccordion === "details" ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {openAccordion === "details" && (
                  <div className="pt-3 pb-2 text-xs font-sans text-charcoal-600 leading-relaxed space-y-3">
                    <p>{product.craftsmanshipDetails}</p>
                    {product.detailsList && (
                      <ul className="list-disc list-inside space-y-1 pt-1 text-charcoal-700">
                        {product.detailsList.map((item, i) => (
                          <li key={i}>{item}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}
              </div>

              {/* Shipping & Returns */}
              <div className="py-4">
                <button
                  onClick={() =>
                    setOpenAccordion(openAccordion === "shipping" ? null : "shipping")
                  }
                  className="w-full flex items-center justify-between text-left font-serif text-xl text-charcoal-900 py-1"
                >
                  <span>Free Delivery & Easy Alterations</span>
                  <ChevronDown
                    className={`w-5 h-5 text-rose-500 transition-transform duration-300 ${
                      openAccordion === "shipping" ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {openAccordion === "shipping" && (
                  <div className="pt-3 pb-2 text-xs font-sans text-charcoal-600 leading-relaxed space-y-3">
                    <div className="relative h-32 w-full rounded-xl overflow-hidden border border-tulip-200">
                      <Image
                        src="https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=600&q=80"
                        alt="Archival Keepsake Packaging"
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 400px"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/60 to-transparent" />
                      <span className="absolute bottom-2 left-3 text-[10px] font-sans font-semibold uppercase tracking-widest text-white">
                        Archival Keepsake Box & Dust Bag
                      </span>
                    </div>
                    <p>
                      <strong>Shipping:</strong> {product.shippingInfo || "Complimentary insured delivery within 4-6 business days across India."}
                    </p>
                    <p>
                      <strong>Alterations:</strong> {ALTERATIONS_COPY}
                    </p>
                    <p>
                      <strong>Returns &amp; Exchanges:</strong> We accept complimentary size exchanges and returns within 7 days of delivery for unworn garments with original tags intact.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* PAIRS WELL WITH SECTION */}
        {matchingAccessories.length > 0 && (
          <section className="mt-24 sm:mt-32 pt-16 border-t border-tulip-200">
            <div className="mb-10 text-center">
              <span className="text-xs uppercase font-sans tracking-widest text-rose-500 font-semibold mb-1 block">
                Matching Accessories
              </span>
              <h2 className="font-serif text-3xl md:text-4xl font-normal text-charcoal-900">
                Pairs well with
              </h2>
              <p className="font-sans text-xs text-charcoal-500 font-light mt-1">
                Handcrafted jewelry and evening essentials styled to match {product.name}.
              </p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {matchingAccessories.map((acc) => (
                <div
                  key={acc.id}
                  className="group p-3.5 sm:p-5 rounded-2xl bg-white border border-tulip-200/80 shadow-soft hover:shadow-card transition-all flex flex-col justify-between"
                >
                  {/* Uniform 4:5 portrait frame with warm blush background */}
                  <div className="relative aspect-[4/5] w-full rounded-xl overflow-hidden bg-[#FFF8F8] border border-tulip-100 mb-3.5 sm:mb-4">
                    <Image
                      src={acc.image}
                      alt={acc.name}
                      fill
                      className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 1024px) 50vw, 25vw"
                    />
                  </div>

                  {/* Accessory Name and Price */}
                  <div className="mb-3.5 sm:mb-4">
                    <h4 className="font-serif text-sm sm:text-lg text-charcoal-900 group-hover:text-rose-600 transition-colors line-clamp-2 min-h-[2.5rem] sm:min-h-[3.25rem] leading-snug">
                      {acc.name}
                    </h4>
                    <div className="mt-1">
                      <Price
                        amount={acc.priceInr}
                        size="sm"
                        className={!isComingSoon ? "font-serif text-sm sm:text-base font-medium text-charcoal-800" : undefined}
                      />
                    </div>
                  </div>

                  {/* Add to Bag Button */}
                  <Button
                    variant="secondary"
                    size="sm"
                    leftIcon={<ShoppingBag className="w-3.5 h-3.5" />}
                    onClick={() => {
                      const accessoryColor = acc.colorFamilies?.[0]
                        ? acc.colorFamilies[0].replace(/\b\w/g, (c) => c.toUpperCase())
                        : undefined;
                      addItem({
                        productId: acc.id,
                        productName: acc.name,
                        slug: acc.id,
                        image: acc.image,
                        size: "Standard",
                        color: accessoryColor,
                        priceInr: acc.priceInr,
                        quantity: 1,
                        maxStock: 5,
                      });
                      toast({
                        title: "Added to Bag",
                        message: `${acc.name} added to your shopping bag.`,
                        type: "success",
                      });
                    }}
                    className="w-full justify-center text-xs shadow-xs hover:border-rose-400"
                  >
                    Add to Bag
                  </Button>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* YOU MAY ALSO LIKE */}
        {relatedProducts.length >= 3 && (
          <section className="mt-24 pt-16 border-t border-tulip-200">
            <div className="mb-10 text-center">
              <span className="text-xs uppercase font-sans tracking-widest text-rose-500 font-semibold mb-1 block">
                Curated for You
              </span>
              <h2 className="font-serif text-3xl md:text-4xl font-normal text-charcoal-900">
                You May Also Like
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((dress) => (
                <DressCard
                  key={dress.id}
                  product={dress}
                  onQuickView={(p) => setRecommendationQuickView(p)}
                />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* SIZE GUIDE MODAL */}
      <Modal
        isOpen={isSizeGuideOpen}
        onClose={() => setIsSizeGuideOpen(false)}
        title="Ramya Designs Sizing Guide"
        subtitle="Garment measurements in inches. Need help? Our styling team is always available on WhatsApp."
        maxWidth="lg"
      >
        <div className="space-y-4 mt-2">
          {/* Sizing Visual Banner */}
          <div className="relative h-36 w-full rounded-2xl overflow-hidden border border-tulip-200 shadow-soft">
            <Image
              src="https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=900&q=80"
              alt="Dress Measuring Tape and Dress Form"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 600px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/80 via-transparent to-transparent" />
            <div className="absolute bottom-2.5 left-3 right-3 text-white flex items-center justify-between">
              <span className="text-[10px] uppercase tracking-widest font-sans font-semibold text-tulip-200">
                Precision Measurement Standard
              </span>
              <span className="text-[11px] font-sans text-rose-100">
                Bespoke sizing available upon request
              </span>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left font-sans text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-tulip-200 text-charcoal-500 uppercase tracking-wider text-[11px]">
                <th className="py-2.5">Size</th>
                <th className="py-2.5">Bust (in)</th>
                <th className="py-2.5">Waist (in)</th>
                <th className="py-2.5">Hips (in)</th>
                <th className="py-2.5">Length (in)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-tulip-100 text-charcoal-800">
              <tr>
                <td className="py-2.5 font-medium text-rose-600">XS</td>
                <td className="py-2.5">32 - 33</td>
                <td className="py-2.5">25 - 26</td>
                <td className="py-2.5">35 - 36</td>
                <td className="py-2.5">58</td>
              </tr>
              <tr>
                <td className="py-2.5 font-medium text-rose-600">S</td>
                <td className="py-2.5">34 - 35</td>
                <td className="py-2.5">27 - 28</td>
                <td className="py-2.5">37 - 38</td>
                <td className="py-2.5">58.5</td>
              </tr>
              <tr>
                <td className="py-2.5 font-medium text-rose-600">M</td>
                <td className="py-2.5">36 - 37</td>
                <td className="py-2.5">29 - 30</td>
                <td className="py-2.5">39 - 40</td>
                <td className="py-2.5">59</td>
              </tr>
              <tr>
                <td className="py-2.5 font-medium text-rose-600">L</td>
                <td className="py-2.5">38 - 40</td>
                <td className="py-2.5">31 - 33</td>
                <td className="py-2.5">41 - 43</td>
                <td className="py-2.5">59.5</td>
              </tr>
              <tr>
                <td className="py-2.5 font-medium text-rose-600">XL</td>
                <td className="py-2.5">41 - 43</td>
                <td className="py-2.5">34 - 36</td>
                <td className="py-2.5">44 - 46</td>
                <td className="py-2.5">60</td>
              </tr>
              <tr className="bg-tulip-50/70">
                <td className="py-2.5 font-medium text-deep-rose-800">Custom</td>
                <td className="py-2.5" colSpan={4}>
                  Custom fitted to your exact bust, waist, hips, and preferred heel height.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="mt-6 flex justify-end">
          <Button variant="secondary" onClick={() => setIsSizeGuideOpen(false)}>
            Close Guide
          </Button>
        </div>
      </div>
    </Modal>

      {/* CUSTOM MEASUREMENTS MODAL */}
      <Modal
        isOpen={isCustomMeasurementsOpen}
        onClose={() => setIsCustomMeasurementsOpen(false)}
        title="Bespoke Made-to-Measure Specifications"
        subtitle="Our master tailors will create an individual pattern matching your exact proportion."
        maxWidth="md"
      >
        <div className="flex flex-col gap-4 mt-2">
          {/* Bespoke Pattern Drafting Visual */}
          <div className="relative h-28 w-full rounded-xl overflow-hidden border border-tulip-200">
            <Image
              src={IMAGES.studio.tailoringDetail}
              alt="Bespoke Pattern Drafting by Master Karigar"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 500px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/75 via-transparent to-transparent" />
            <span className="absolute bottom-2 left-3 text-[10px] uppercase font-sans tracking-widest font-semibold text-white">
              Individual Sloper Cut to Your Proportions
            </span>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Input
              label="Bust (inches)"
              type="number"
              value={customMeasurements.bust || ""}
              onChange={(e) =>
                setCustomMeasurements((prev) => ({
                  ...prev,
                  bust: Number(e.target.value),
                }))
              }
            />
            <Input
              label="Waist (inches)"
              type="number"
              value={customMeasurements.waist || ""}
              onChange={(e) =>
                setCustomMeasurements((prev) => ({
                  ...prev,
                  waist: Number(e.target.value),
                }))
              }
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Input
              label="Hips (inches)"
              type="number"
              value={customMeasurements.hips || ""}
              onChange={(e) =>
                setCustomMeasurements((prev) => ({
                  ...prev,
                  hips: Number(e.target.value),
                }))
              }
            />
            <Input
              label="Height (cm)"
              type="number"
              value={customMeasurements.height || ""}
              onChange={(e) =>
                setCustomMeasurements((prev) => ({
                  ...prev,
                  height: Number(e.target.value),
                }))
              }
            />
          </div>
          <Textarea
            label="Special Tailoring Instructions"
            placeholder="e.g. Higher neckline, 2-inch heel allowance, sleeve lining..."
            value={customMeasurements.notes || ""}
            onChange={(e) =>
              setCustomMeasurements((prev) => ({
                ...prev,
                notes: e.target.value,
              }))
            }
          />
          <div className="mt-4 flex justify-end gap-2">
            <Button
              variant="secondary"
              onClick={() => setIsCustomMeasurementsOpen(false)}
            >
              Cancel
            </Button>
            <Button
              variant="primary"
              onClick={() => {
                setIsCustomMeasurementsOpen(false);
                toast({
                  title: "Custom Measurements Confirmed",
                  message: "Your personalized measurements will be applied to this dress order.",
                  type: "success",
                });
              }}
            >
              Save Measurements
            </Button>
          </div>
        </div>
      </Modal>

      {/* QUICK VIEW FOR RECOMMENDATIONS */}
      <QuickViewModal
        product={recommendationQuickView}
        isOpen={!!recommendationQuickView}
        onClose={() => setRecommendationQuickView(null)}
      />

      {/* MOBILE STICKY BOTTOM ACTION BAR */}
      <div className="fixed bottom-16 left-0 right-0 z-30 lg:hidden bg-white/95 backdrop-blur-md border-t border-tulip-200 px-4 py-2.5 flex items-center justify-between shadow-elevated">
        <div className="flex flex-col">
          <Price
            amount={activePrice}
            size="sm"
            className={!isComingSoon ? "font-serif text-lg font-semibold text-charcoal-900 leading-tight" : "mb-0.5"}
          />
          <span className="font-sans text-[11px] text-charcoal-500">
            Size: <strong className="text-rose-600 font-semibold">{selectedSize}</strong>
          </span>
        </div>
        <div className="flex items-center gap-2">
          <a
            href={`https://wa.me/919214517402?text=${encodeURIComponent(
              `Hello Ramya Designs Studio! I have a question about the ${product.name} (Size ${selectedSize}).`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-xl border border-tulip-300 bg-tulip-50 text-rose-600 flex items-center justify-center shadow-xs"
            aria-label="WhatsApp question"
          >
            <MessageCircle className="w-5 h-5 text-rose-600" />
          </a>
          <Button
            variant="primary"
            size="md"
            onClick={handleAddToCart}
            leftIcon={<ShoppingBag className="w-4 h-4" />}
            className="px-4 py-2.5 text-xs font-semibold shadow-md"
          >
            Add to Bag
          </Button>
        </div>
      </div>
    </div>
  );
};
