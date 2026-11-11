"use client";

import React from "react";
import Link from "next/link";
import { MessageSquareHeart, Ruler, PackageCheck, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";

const STEPS = [
  {
    step: "1",
    title: "Tell us your idea",
    description: "Share a photo, sketch, or pick any dress from our collection. Let us know the colors, fabric, and neckline you love.",
    icon: MessageSquareHeart,
  },
  {
    step: "2",
    title: "We measure and make it",
    description: "Share your measurements easily over WhatsApp. Our tailors hand-cut and stitch your piece with pure silks and soft linings.",
    icon: Ruler,
  },
  {
    step: "3",
    title: "It arrives at your door",
    description: "Delivered straight to your doorstep across India with safe express shipping and easy 7-day alterations for a perfect fit.",
    icon: PackageCheck,
  },
];

export const HowBespokeWorks: React.FC = () => {
  return (
    <section className="py-16 sm:py-24 bg-white border-b border-tulip-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <span className="text-xs font-sans font-semibold uppercase tracking-widest text-rose-500 mb-2 block">
            Custom Tailored Just for You
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-charcoal-900 tracking-tight">
            How Bespoke Works
          </h2>
          <p className="font-sans text-xs sm:text-sm text-charcoal-500 font-light mt-2 leading-relaxed">
            Getting a made-to-measure dress tailored to your exact shape is as simple as sending a message.
          </p>
        </div>

        {/* 3 Simple Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="relative rounded-2xl bg-gradient-to-b from-blush-50 to-tulip-50/50 border border-tulip-200/80 p-6 sm:p-8 flex flex-col items-center text-center shadow-soft hover:shadow-card transition-all duration-300"
              >
                {/* Step Number Badge */}
                <div className="absolute top-4 right-4 w-7 h-7 rounded-full bg-white border border-tulip-200 text-rose-600 font-serif text-xs font-semibold flex items-center justify-center shadow-2xs">
                  {item.step}
                </div>

                {/* Icon Circle */}
                <div className="w-14 h-14 rounded-full bg-white border-2 border-tulip-200 text-rose-500 flex items-center justify-center mb-5 shadow-xs">
                  <Icon className="w-6 h-6 stroke-[1.75]" />
                </div>

                {/* Title */}
                <h3 className="font-serif text-xl sm:text-2xl text-charcoal-900 font-medium mb-2.5">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="font-sans text-xs sm:text-sm text-charcoal-600 font-light leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center">
          <Link href="/bespoke">
            <Button
              variant="primary"
              size="md"
              rightIcon={<ArrowRight className="w-4 h-4" />}
            >
              Start Your Custom Dress
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};
