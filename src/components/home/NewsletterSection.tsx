"use client";

import React, { useState } from "react";
import { Send, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/Toast";

export const NewsletterSection: React.FC = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) {
      toast({
        title: "Please enter a valid email address",
        type: "error",
      });
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setEmail("");
      toast({
        title: "Welcome to Ramya Designs Studio Family",
        message: "You are now on our list for new dress drops and styling tips.",
        type: "success",
      });
    }, 500);
  };

  return (
    <section className="py-16 sm:py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="p-8 sm:p-12 md:p-16 rounded-3xl bg-gradient-to-b from-tulip-100/70 via-blush-100/60 to-tulip-100/40 border border-tulip-200/90 shadow-soft">
          <div className="inline-flex items-center gap-1.5 text-rose-600 text-xs font-sans tracking-widest uppercase font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Ramya Designs Studio Family</span>
            <Sparkles className="w-3.5 h-3.5" />
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light text-charcoal-900 leading-tight mb-3">
            New Dress Drops & Studio News
          </h2>

          <p className="max-w-xl mx-auto font-sans text-xs sm:text-sm md:text-base text-charcoal-600 font-light leading-relaxed mb-8">
            Be the first to see our new handmade dresses and seasonal collections. No spam, only beautiful dress drops.
          </p>

          <form
            onSubmit={handleSubscribe}
            className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              className="w-full sm:w-80 px-4 py-3 rounded-DEFAULT bg-white border border-rose-200 text-charcoal-900 text-xs sm:text-sm font-sans placeholder:text-charcoal-400 focus:outline-none focus:border-rose-500 focus:ring-2 focus:ring-tulip-200/50 shadow-xs"
            />
            <Button
              type="submit"
              variant="primary"
              size="md"
              isLoading={loading}
              rightIcon={<Send className="w-3.5 h-3.5" />}
              className="w-full sm:w-auto shrink-0 shadow-md text-xs sm:text-sm font-medium"
            >
              Subscribe
            </Button>
          </form>

          <p className="font-sans text-[11px] text-charcoal-500 mt-4 font-light">
            You may unsubscribe at any time. We always respect your privacy.
          </p>
        </div>
      </div>
    </section>
  );
};
