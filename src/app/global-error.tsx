"use client";

import React, { useEffect } from "react";
import "./globals.css";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { ErrorIllustration } from "@/components/ui/AtelierIllustrations";
import { RotateCw, Home } from "lucide-react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Global application error:", error);
  }, [error]);

  return (
    <html lang="en">
      <body className="min-h-screen bg-blush-50 text-charcoal-900 flex items-center justify-center p-6 antialiased">
        <div className="max-w-md w-full text-center flex flex-col items-center">
          <div className="mb-6">
            <ErrorIllustration className="w-48 h-48" />
          </div>

          <span className="text-xs uppercase tracking-widest font-sans font-semibold text-rose-600 block mb-2">
            System Notice
          </span>

          <h1 className="font-serif text-3xl sm:text-4xl text-charcoal-900 font-normal mb-3">
            Page Refresh Required
          </h1>

          <p className="font-sans text-xs sm:text-sm text-charcoal-600 mb-8 font-light leading-relaxed">
            An unexpected glitch occurred in the application shell. Please reload to restore your session.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 w-full justify-center">
            <Button
              onClick={() => reset()}
              variant="primary"
              size="md"
              leftIcon={<RotateCw className="w-4 h-4" />}
            >
              Reload Application
            </Button>
            <Link href="/">
              <Button
                variant="secondary"
                size="md"
                leftIcon={<Home className="w-4 h-4" />}
              >
                Return to Store
              </Button>
            </Link>
          </div>

          {error.digest && (
            <p className="font-sans text-[10px] text-charcoal-400 mt-8">
              Digest: {error.digest}
            </p>
          )}
        </div>
      </body>
    </html>
  );
}
