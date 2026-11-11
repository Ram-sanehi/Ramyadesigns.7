"use client";

import React from "react";
import Image from "next/image";
import { INSTAGRAM_POSTS } from "@/lib/data";
import { Instagram } from "lucide-react";
import { Button } from "@/components/ui/Button";

export const InstagramGrid: React.FC = () => {
  const posts = INSTAGRAM_POSTS.slice(0, 6);

  return (
    <section className="py-16 sm:py-24 bg-blush-50/50 border-b border-tulip-200/60 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 text-rose-500 text-xs font-sans tracking-widest uppercase font-semibold mb-2">
            <Instagram className="w-3.5 h-3.5" />
            <span>Follow Our Journey</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-charcoal-900 tracking-tight">
            @ramyadesigns_7 on Instagram
          </h2>
          <p className="font-sans text-xs sm:text-sm text-charcoal-500 font-light mt-2 leading-relaxed">
            Real photos, studio fitting moments, and styling inspiration from Ramya Designs Studio.
          </p>
        </div>

        {/* 6 Square Images Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 mb-10">
          {posts.map((post) => (
            <a
              key={post.id}
              href="https://www.instagram.com/ramyadesigns_7?cplk=ZnM1czhub2x2ZW9u"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-square w-full rounded-2xl overflow-hidden bg-tulip-100 border border-tulip-200/70 shadow-xs block"
            >
              <Image
                src={post.image}
                alt={post.caption}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                className="object-cover object-center transition-transform duration-500 group-hover:scale-108"
              />

              {/* Hover overlay with Instagram icon */}
              <div className="absolute inset-0 bg-deep-rose-950/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-3 text-center text-white backdrop-blur-2xs">
                <Instagram className="w-6 h-6 text-tulip-200" />
              </div>
            </a>
          ))}
        </div>

        {/* Follow us Button */}
        <div className="text-center">
          <a
            href="https://www.instagram.com/ramyadesigns_7?cplk=ZnM1czhub2x2ZW9u"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block"
          >
            <Button
              variant="secondary"
              size="md"
              leftIcon={<Instagram className="w-4 h-4 text-rose-500" />}
            >
              Follow us
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
};
