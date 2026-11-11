import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { NotFoundIllustration } from "@/components/ui/AtelierIllustrations";
import { ArrowRight, Compass, Sparkles, Home } from "lucide-react";

export const metadata: Metadata = {
  title: "404 - Page Not Found | Ramya Designs",
  description:
    "The requested page or dress could not be found in our boutique.",
};

export default function NotFound() {
  return (
    <div className="min-h-screen bg-blush-50 flex items-center justify-center px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
      <div className="max-w-xl w-full text-center flex flex-col items-center">
        {/* Boutique Monogram Logo Emblem */}
        <div className="relative w-16 h-16 rounded-full overflow-hidden border border-tulip-200 shadow-soft bg-white mb-4 animate-scale-in">
          <Image
            src="/logo-circle.png"
            alt="Ramya Designs Logo"
            fill
            className="object-cover"
          />
        </div>

        {/* Handcrafted Arch Illustration */}
        <div className="mb-6 animate-scale-in">
          <NotFoundIllustration className="w-52 h-52 sm:w-60 sm:h-60" />
        </div>

        {/* Eyebrow */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-tulip-100 border border-tulip-200 text-rose-700 text-xs font-sans uppercase tracking-widest font-semibold mb-4">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Page Notice</span>
        </div>

        {/* Main Title */}
        <h1 className="font-serif text-3xl sm:text-5xl text-charcoal-900 font-normal tracking-tight mb-4 leading-tight">
          Dress or Page Not Found
        </h1>

        {/* Editorial Subtitle */}
        <p className="font-sans text-sm sm:text-base text-charcoal-600 max-w-md mx-auto mb-8 leading-relaxed font-light">
          This dress design or page may have moved or been updated. You can explore our new collections below or chat with us for recommendations.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full sm:w-auto">
          <Link href="/shop" className="w-full sm:w-auto">
            <Button
              variant="primary"
              size="lg"
              rightIcon={<ArrowRight className="w-4 h-4" />}
              className="w-full sm:w-auto shadow-elevated"
            >
              Explore Studio Shop
            </Button>
          </Link>

          <Link href="/shop?category=Bridal" className="w-full sm:w-auto">
            <Button
              variant="secondary"
              size="lg"
              leftIcon={<Compass className="w-4 h-4" />}
              className="w-full sm:w-auto"
            >
              Bridal & Festive
            </Button>
          </Link>

          <Link href="/" className="w-full sm:w-auto">
            <Button
              variant="ghost"
              size="lg"
              leftIcon={<Home className="w-4 h-4" />}
              className="w-full sm:w-auto text-charcoal-700 hover:text-rose-600"
            >
              Home
            </Button>
          </Link>
        </div>

        {/* Assistance hint */}
        <p className="font-sans text-xs text-charcoal-500 mt-10">
          Looking for a custom dress or sizing advice?{" "}
          <Link href="/contact" className="text-rose-600 font-semibold hover:underline">
            Chat with Our Studio
          </Link>
        </p>
      </div>
    </div>
  );
}
