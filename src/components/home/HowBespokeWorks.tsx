"use client";

import React from "react";
import Link from "next/link";
import { MessageSquareHeart, Ruler, PackageCheck, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { BESPOKE_PROCESS_COPY } from "@/config/content";

const STEP_ICONS = {
  idea: MessageSquareHeart,
  measure: Ruler,
  delivery: PackageCheck,
} as const;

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
            {BESPOKE_PROCESS_COPY.title}
          </h2>
          <p className="font-sans text-sm text-charcoal-500 font-light mt-2 leading-relaxed">
            {BESPOKE_PROCESS_COPY.subtitle}
          </p>
        </div>

        {/* 3 Simple Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {BESPOKE_PROCESS_COPY.steps.map((item) => {
            const Icon = STEP_ICONS[item.id];
            return (
              <div
                key={item.step}
                className="relative rounded-2xl bg-gradient-to-b from-blush-50 to-tulip-50/50 border border-tulip-200/80 p-6 sm:p-8 flex flex-col items-center text-center shadow-soft hover:shadow-card transition-all duration-300"
              >
                {/* Step Number Badge */}
                <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white border-2 border-rose-300 text-rose-600 font-serif text-base font-bold flex items-center justify-center shadow-xs">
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
                <p className="font-sans text-sm text-charcoal-600 font-light leading-relaxed">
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
