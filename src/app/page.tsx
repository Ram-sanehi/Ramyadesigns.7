import React from "react";
import type { Metadata } from "next";
import { createPageMetadata, SITE_NAME } from "@/lib/seo";
import { HeroSection } from "@/components/home/HeroSection";
import { NewArrivalsSection } from "@/components/home/NewArrivalsSection";
import { HowBespokeWorks } from "@/components/home/HowBespokeWorks";
import { InstagramGrid } from "@/components/home/InstagramGrid";
import { CustomerReviews } from "@/components/home/CustomerReviews";
import { OurStoryTeaser } from "@/components/home/OurStoryTeaser";
import { NewsletterSection } from "@/components/home/NewsletterSection";

export const metadata: Metadata = createPageMetadata({
  title: `${SITE_NAME} | Handmade Designer Dresses & Custom Tailoring`,
  description:
    "Handmade designer dresses, festive silk gowns, and bridal party outfits tailored to your exact measurements with pure silks, delicate handwork, and free delivery across India.",
  path: "/",
  absoluteTitle: true,
});

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen bg-blush-50 overflow-hidden">
      {/* 1. Hero: short headline, subline, price line, 2 action buttons */}
      <HeroSection />

      {/* 2. New Arrivals: 4 to 6 product cards with horizontal scroll on mobile */}
      <NewArrivalsSection />

      {/* 3. "How Bespoke Works": 3 simple steps with icons */}
      <HowBespokeWorks />

      {/* 4. "@ramyadesigns on Instagram": grid of 6 square images with Follow us button */}
      <InstagramGrid />

      {/* 5. Customer reviews: 3 reviews with first name and city only */}
      <CustomerReviews />

      {/* 6. "Our Story" teaser: short paragraph and Read our story link */}
      <OurStoryTeaser />

      {/* 7. Newsletter signup: one form only */}
      <NewsletterSection />
    </div>
  );
}
