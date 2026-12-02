"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Product, DressSize } from "@/types";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { getDiscountPercentage } from "@/lib/utils";
import { isComingSoon } from "@/lib/site-mode";
import { Price } from "@/components/price";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { useToast } from "@/components/ui/Toast";
import { ColorSwatchPicker } from "@/components/products/ColorSwatchPicker";
import { SaleBadge } from "@/components/products/SaleBadge";
import { ShoppingBag, Heart, ArrowRight, Sparkles } from "lucide-react";

interface QuickViewModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({
  product,
  isOpen,
  onClose,
}) => {
  const [selectedSize, setSelectedSize] = useState<DressSize>("M");
  const [selectedColor, setSelectedColor] = useState<string>(
    product?.colors?.[0]?.name || "Original"
  );
  const [currentImgIndex, setCurrentImgIndex] = useState(0);

  const { addItem } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { toast } = useToast();

  useEffect(() => {
    if (product) {
      setSelectedSize("M");
      setSelectedColor(product.colors?.[0]?.name || "Original");
      setCurrentImgIndex(0);
    }
  }, [product]);

  if (!product) return null;

  const inWishlist = isInWishlist(product.id);
  const activePrice = product.discountedPriceInr || product.basePriceInr;
  const SIZES: DressSize[] = ["XS", "S", "M", "L", "XL", "Custom"];

  const handleAddToCart = () => {
    addItem({
      productId: product.id,
      productName: product.name,
      slug: product.slug,
      image: product.images[0].imageUrl,
      size: selectedSize,
      color: selectedColor || product.colors?.[0]?.name,
      priceInr: activePrice,
      quantity: 1,
      maxStock: product.stockCount || 5,
    });
    toast({
      title: "Added to Bag",
      message: `${product.name} (Size ${selectedSize}) is in your bag.`,
      type: "success",
    });
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} maxWidth="xl">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        {/* Left: Product Imagery with Thumbnails */}
        <div className="flex flex-col gap-3">
          <div className="relative aspect-[4/5] w-full rounded-2xl overflow-hidden bg-[#FFF8F8] border border-tulip-200">
            <Image
              src={
                product.images[currentImgIndex]?.imageUrl ||
                product.images[0].imageUrl
              }
              alt={product.name}
              fill
              sizes="(max-width: 768px) 100vw, 400px"
              className="object-cover object-top transition-all duration-300"
            />
            {product.badge && (
              <div className="absolute top-3 left-3 z-10">
                <Badge variant="new">{product.badge}</Badge>
              </div>
            )}
          </div>

          {/* Thumbnail switcher if multiple images */}
          {product.images.length > 1 && (
            <div className="flex gap-2">
              {product.images.map((img, idx) => (
                <button
                  key={img.id}
                  onClick={() => setCurrentImgIndex(idx)}
                  className={`relative aspect-[4/5] w-16 rounded-lg overflow-hidden bg-[#FFF8F8] border-2 transition-all ${
                    idx === currentImgIndex
                      ? "border-rose-500 shadow-xs"
                      : "border-tulip-200 opacity-70 hover:opacity-100"
                  }`}
                >
                  <Image
                    src={img.imageUrl}
                    alt="Thumbnail"
                    fill
                    className="object-cover object-top"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Product Details & Purchase Form */}
        <div className="flex flex-col justify-between h-full text-left">
          <div>
            {product.collectionName && (
              <span className="text-[10px] uppercase font-sans tracking-widest text-rose-500 font-semibold mb-1 block">
                {product.collectionName}
              </span>
            )}

            <h3 className="font-serif text-2xl sm:text-3xl text-charcoal-900 leading-tight">
              {product.name}
            </h3>

            <div className="flex flex-wrap items-center gap-2.5 my-3">
              <Price
                amount={activePrice}
                size="md"
                className={!isComingSoon ? "font-serif text-2xl font-medium text-charcoal-900" : undefined}
              />
              {!isComingSoon &&
                getDiscountPercentage(product.basePriceInr, product.discountedPriceInr) !== null && (
                  <>
                    <span className="font-sans text-sm text-charcoal-400 line-through">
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

            <p className="font-sans text-xs sm:text-sm text-charcoal-600 font-light leading-relaxed mb-5">
              {product.description}
            </p>

            {/* Color Swatches */}
            {product.colors && product.colors.length > 0 && (
              <div className="mb-5">
                <span className="text-xs font-sans font-medium uppercase tracking-wider text-charcoal-700 block mb-2">
                  Colour: <span className="font-normal text-rose-600">{selectedColor}</span>
                </span>
                <ColorSwatchPicker
                  colors={product.colors}
                  selectedColor={selectedColor}
                  onSelect={setSelectedColor}
                  size="sm"
                  ringOffsetClass="ring-offset-white"
                />
              </div>
            )}

            {/* Size Selector */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-sans font-medium uppercase tracking-wider text-charcoal-700">
                  Select Size
                </span>
                <Link
                  href="/custom-fitting"
                  onClick={onClose}
                  className="text-[11px] font-sans text-rose-600 hover:underline"
                >
                  Size Guide &rarr;
                </Link>
              </div>

              <div className="grid grid-cols-6 gap-2">
                {SIZES.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`py-2 text-xs font-sans font-medium rounded-lg border transition-all text-center ${
                      selectedSize === size
                        ? "bg-rose-500 text-white border-rose-500 shadow-xs"
                        : "bg-white text-charcoal-800 border-tulip-200 hover:border-rose-300"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Delivery indicator */}
            <div className="mb-6 flex items-center gap-2 text-xs font-sans text-charcoal-700 bg-tulip-50 border border-tulip-200/80 px-3 py-1.5 rounded-lg">
              <span className="w-2 h-2 rounded-full bg-rose-500 shrink-0" />
              <span>Made to order: delivery in 3-4 weeks</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col gap-3 pt-4 border-t border-tulip-100">
            <div className="flex gap-2">
              <Button
                variant="primary"
                onClick={handleAddToCart}
                leftIcon={<ShoppingBag className="w-4 h-4" />}
                className="flex-1 justify-center py-3"
              >
                Add to Bag
              </Button>
              <button
                onClick={() =>
                  toggleWishlist({
                    productId: product.id,
                    name: product.name,
                    slug: product.slug,
                    image: product.images[0].imageUrl,
                    priceInr: activePrice,
                    tagline: product.tagline,
                  })
                }
                className={`p-3 rounded-DEFAULT border transition-colors flex items-center justify-center ${
                  inWishlist
                    ? "bg-rose-500 text-white border-rose-500"
                    : "bg-white text-charcoal-700 border-tulip-200 hover:text-rose-600"
                }`}
                aria-label="Wishlist"
              >
                <Heart className={`w-5 h-5 ${inWishlist ? "fill-white" : ""}`} />
              </button>
            </div>

            <Link
              href={`/product/${product.slug}`}
              onClick={onClose}
              className="text-center font-sans text-xs uppercase tracking-widest text-charcoal-600 hover:text-rose-600 pt-1 transition-colors"
            >
              View Full Dress Details & Fabric Story &rarr;
            </Link>
          </div>
        </div>
      </div>
    </Modal>
  );
};
