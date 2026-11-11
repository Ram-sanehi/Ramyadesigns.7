"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { ErrorIllustration } from "@/components/ui/AtelierIllustrations";
import { RotateCw, Home, MessageCircle, AlertTriangle } from "lucide-react";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log unexpected runtime exception to console or monitoring service
    console.error("Ramya Designs runtime error:", error);
  }, [error]);

  return (
    <div className="min-h-screen bg-blush-50 flex items-center justify-center px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
      <div className="max-w-xl w-full text-center flex flex-col items-center">
        {/* Atelier Monogram Logo Emblem */}
        <div className="relative w-16 h-16 rounded-full overflow-hidden border border-tulip-200 shadow-soft bg-white mb-4 animate-scale-in">
          <Image
            src="/logo-circle.png"
            alt="Ramya Designs Logo"
            fill
            className="object-cover"
          />
        </div>

        {/* Custom Artisan Shears & Thread Illustration */}
        <div className="mb-6 animate-scale-in">
          <ErrorIllustration className="w-52 h-52 sm:w-60 sm:h-60" />
        </div>

        {/* Eyebrow Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-rose-100/80 border border-rose-200 text-rose-800 text-xs font-sans uppercase tracking-widest font-semibold mb-4">
          <AlertTriangle className="w-3.5 h-3.5 text-rose-600" />
          <span>Page Notice</span>
        </div>

        {/* Title */}
        <h1 className="font-serif text-3xl sm:text-5xl text-charcoal-900 font-normal tracking-tight mb-4 leading-tight">
          Something Went Wrong
        </h1>

        {/* Narrative */}
        <p className="font-sans text-sm sm:text-base text-charcoal-600 max-w-md mx-auto mb-8 leading-relaxed font-light">
          We encountered a momentary snag while loading this page. Your shopping bag and saved favorites remain completely safe.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full sm:w-auto">
          <Button
            onClick={() => reset()}
            variant="primary"
            size="lg"
            leftIcon={<RotateCw className="w-4 h-4" />}
            className="w-full sm:w-auto shadow-elevated"
          >
            Refresh Page
          </Button>

          <Link href="/" className="w-full sm:w-auto">
            <Button
              variant="secondary"
              size="lg"
              leftIcon={<Home className="w-4 h-4" />}
              className="w-full sm:w-auto"
            >
              Return Home
            </Button>
          </Link>

          <a
            href="https://wa.me/919214517402"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto"
          >
            <Button
              variant="ghost"
              size="lg"
              leftIcon={<MessageCircle className="w-4 h-4" />}
              className="w-full sm:w-auto text-charcoal-700 hover:text-rose-600"
            >
              WhatsApp Support
            </Button>
          </a>
        </div>

        {/* Error Digest Reference */}
        {error.digest && (
          <p className="font-sans text-[11px] text-charcoal-400 mt-10">
            Reference code: <span className="font-mono text-charcoal-600">{error.digest}</span>
          </p>
        )}
      </div>
    </div>
  );
}
