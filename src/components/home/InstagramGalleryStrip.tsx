"use client";

import React, { useState } from "react";
import Image from "next/image";
import { INSTAGRAM_POSTS } from "@/lib/data";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/Toast";
import { Instagram, Send, Sparkles } from "lucide-react";
import { SOCIAL_LINKS } from "@/config/social";

export const InstagramGalleryStrip: React.FC = () => {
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
    }, 600);
  };

  return (
    <section className="pt-20 pb-12 overflow-hidden bg-white/40">
      {/* Editorial Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-10">
        <div className="inline-flex items-center gap-2 text-rose-500 text-xs font-sans tracking-widest uppercase font-semibold mb-2">
          <Instagram className="w-3.5 h-3.5" />
          <span>Follow Us on Instagram</span>
        </div>
        <h3 className="font-serif text-2xl sm:text-3xl font-normal text-charcoal-900">
          {SOCIAL_LINKS.instagram.handle}
        </h3>
        <p className="font-sans text-xs sm:text-sm text-charcoal-500 font-light mt-1">
          Real photos and videos of our dresses, tailoring, and styling tips from Ramya Designs Studio.
        </p>
      </div>

      {/* 6-Photo Instagram Visual Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 sm:gap-3 px-2 sm:px-4">
        {INSTAGRAM_POSTS.map((post) => (
          <a
            key={post.id}
            href={SOCIAL_LINKS.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative aspect-square w-full rounded-xl overflow-hidden bg-tulip-100 shadow-xs block"
          >
            <Image
              src={post.image}
              alt={post.caption}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
              className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-110"
            />

            {/* Hover Scrim with Instagram Icon */}
            <div className="absolute inset-0 bg-deep-rose-900/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-4 text-center text-white backdrop-blur-2xs">
              <Instagram className="w-6 h-6 mb-2 text-tulip-200 transform scale-75 group-hover:scale-100 transition-transform duration-300" />
              <p className="font-sans text-[11px] text-white/90 line-clamp-3 leading-tight font-light">
                {post.caption}
              </p>
            </div>
          </a>
        ))}
      </div>

      {/* Prominent Airy Newsletter Signup */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-24 text-center">
        <div className="p-10 sm:p-14 rounded-3xl bg-gradient-to-b from-tulip-100/70 via-blush-100/60 to-tulip-100/40 border border-tulip-200/90 shadow-soft">
          <div className="inline-flex items-center gap-1.5 text-rose-600 text-xs font-sans tracking-widest uppercase font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Ramya Designs Studio Family</span>
            <Sparkles className="w-3.5 h-3.5" />
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light text-charcoal-900 leading-tight mb-4">
            New Dress Releases & Early Previews
          </h2>

          <p className="max-w-xl mx-auto font-sans text-sm sm:text-base text-charcoal-600 font-light leading-relaxed mb-8">
            Be the first to see our new handmade dresses and festive collections. No spam, only beautiful dress drops.
          </p>

          <form
            onSubmit={handleSubscribe}
            className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your personal email..."
              className="w-full sm:w-80 px-4 py-3 rounded-DEFAULT bg-white border border-rose-200 text-charcoal-900 text-sm font-sans placeholder:text-charcoal-400 focus:outline-none focus:border-rose-500 focus:ring-2 focus:ring-tulip-200/50 shadow-xs"
            />
            <Button
              type="submit"
              variant="primary"
              size="md"
              isLoading={loading}
              rightIcon={<Send className="w-3.5 h-3.5" />}
              className="w-full sm:w-auto shrink-0 shadow-md"
            >
              Subscribe
            </Button>
          </form>

          <p className="font-sans text-[11px] text-charcoal-500 mt-4 font-light">
            You may unsubscribe at any time. Respecting your privacy is part of our etiquette.
          </p>
        </div>
      </div>
    </section>
  );
};
