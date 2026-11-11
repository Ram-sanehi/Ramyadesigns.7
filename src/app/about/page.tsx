"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  Sparkles,
  ArrowRight,
  Heart,
  Scissors,
  Palette,
  Layers,
  Sparkle,
  Compass,
  MessageCircle,
  CheckCircle2,
  Gem,
} from "lucide-react";

const CRAFTSMANSHIP_STEPS = [
  {
    step: "01",
    title: "The Imagination & Skin-Tone Harmony",
    desc: "Every design begins with a spark of imagination. We study individual undertones to choose hues that radiate natural warmth, blending traditional grace with contemporary silhouettes.",
    icon: <Palette className="w-5 h-5 text-rose-600" />,
    image: "https://images.unsplash.com/photo-1502716119720-b23a93e5fe1b?auto=format&fit=crop&w=800&q=80",
  },
  {
    step: "02",
    title: "Threads, Stones & Pearl Embellishments",
    desc: "Working hands-on with delicate threads, semi-precious stones, natural pearls, and beads. We handcraft detailed motifs that transform simple fabric into bespoke wearable art.",
    icon: <Gem className="w-5 h-5 text-rose-600" />,
    image: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=800&q=80",
  },
  {
    step: "03",
    title: "Cultural Fusion & Distinctive Concepts",
    desc: "Merging Indian heritage textiles with Western draping. From experimental gowns and lehengas to detailed men's blazers and shirts with embellished collars and pockets.",
    icon: <Scissors className="w-5 h-5 text-rose-600" />,
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80",
  },
  {
    step: "04",
    title: "Made-to-Measure Handcrafting",
    desc: "Each piece is tailored to celebrate singular proportions. Sculpted with French seams, internal boning, and flowing hemlines that make you feel truly confident and graceful.",
    icon: <Sparkles className="w-5 h-5 text-rose-600" />,
    image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=800&q=80",
  },
];

const STUDIO_GALLERY = [
  {
    title: "Embellishment Workstation",
    subtitle: "Hand-threading pearls & zardozi stones",
    image: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Drape & Pattern Sculpting",
    subtitle: "Mulberry silks on the studio dress form",
    image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "The Color Palette Archive",
    subtitle: "Harmonizing tulip pinks, rose, and wine",
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Men's Bespoke Detailing",
    subtitle: "Handmade pocket and shoulder embellishments",
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen pt-32 pb-24 bg-blush-50 text-charcoal-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* EDITORIAL HERO SECTION */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20 sm:mb-28">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 text-rose-600 font-sans text-xs font-semibold uppercase tracking-widest bg-rose-50 px-3.5 py-1.5 rounded-full border border-rose-200/80">
              <Heart className="w-3.5 h-3.5 fill-rose-600 text-rose-600" />
              <span>Meet the Designer & Founder</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-charcoal-900 font-normal tracking-tight leading-[1.12]">
              Designed with love. <br />
              <span className="italic font-normal text-rose-600">
                Created to be different.
              </span>
            </h1>

            <p className="font-sans text-base sm:text-lg text-charcoal-600 leading-relaxed max-w-xl">
              Welcome to the world of Ramya Designs. A boutique born out of a lifelong love for fabrics, intricate handmade embellishments, and the joy of turning an imagination into something you wear with grace.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4 font-sans text-xs">
              <Link href="/shop">
                <Button variant="primary" size="lg" rightIcon={<ArrowRight className="w-4 h-4" />}>
                  Explore Boutique Shop
                </Button>
              </Link>
              <Link href="/bespoke">
                <Button variant="secondary" size="lg" leftIcon={<Scissors className="w-4 h-4" />}>
                  Custom Bespoke Order
                </Button>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="relative aspect-[3/4] rounded-3xl overflow-hidden shadow-hover border border-tulip-200">
              <Image
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=85"
                alt="Ramya - Founder and Creative Director of Ramya Designs"
                fill
                priority
                className="object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/60 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <span className="text-[10px] uppercase tracking-widest text-tulip-200 font-semibold block mb-0.5">
                  Founder & Creative Director
                </span>
                <h3 className="font-serif text-2xl font-medium">Ramya</h3>
                <p className="text-xs text-white/90 font-sans mt-0.5">
                  Designing handmade dresses, delicate embroideries, and thoughtful festive wear.
                </p>
              </div>
            </div>

            {/* Decorative Floating Badge */}
            <div className="absolute -bottom-6 -left-6 bg-white p-5 rounded-2xl border border-tulip-200 shadow-soft max-w-xs hidden sm:block">
              <div className="flex items-center gap-2 text-rose-600 font-serif text-sm font-semibold mb-1">
                <Sparkles className="w-4 h-4" />
                <span>Handmade Embellishment Studio</span>
              </div>
              <p className="font-sans text-[11px] text-charcoal-500 leading-normal">
                Threads, pearls, and stones hand-stitched into every dress.
              </p>
            </div>
          </div>
        </section>

        {/* RAMYA'S AUTHENTIC STORY (VERBATIM BRAND NARRATIVE) */}
        <section className="mb-24 sm:mb-32">
          <div className="bg-white rounded-3xl sm:rounded-[2.5rem] border border-tulip-200/90 shadow-soft p-8 sm:p-14 lg:p-20 relative overflow-hidden">
            {/* Background Decorative Floral Glow */}
            <div className="absolute -top-24 -right-24 w-80 h-80 bg-tulip-100/40 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-rose-100/30 rounded-full blur-3xl pointer-events-none" />

            <div className="max-w-3xl mx-auto space-y-8 relative z-10">
              {/* Header */}
              <div className="text-center space-y-3 pb-6 border-b border-tulip-100">
                <div className="inline-flex items-center justify-center gap-1.5 text-rose-600 font-serif text-2xl sm:text-3xl font-medium">
                  <span>Hi, I&apos;m Ramya!</span>
                  <Heart className="w-6 h-6 fill-rose-600 text-rose-600 inline ml-1" />
                </div>
                <h2 className="font-serif text-xl sm:text-2xl text-charcoal-700 font-light italic">
                  And this is the little story behind Ramya Designs.
                </h2>
              </div>

              {/* Story Narrative in Ramya's Exact Words */}
              <div className="font-sans text-sm sm:text-base text-charcoal-700 leading-relaxed space-y-6">
                <p>
                  My interest in designing started even before I stepped into college. I was always fascinated by creativity, embroidery, and the little details that could turn a simple piece of fabric into something beautiful.
                </p>

                <p>
                  I loved working with threads, stones, pearls, beads, and all kinds of handmade embellishments. Slowly, what started as an interest became something I genuinely loved doing.
                </p>

                {/* Sub-section Photo 1: Embellishments & Threads */}
                <div className="relative h-64 sm:h-80 w-full rounded-2xl overflow-hidden my-6 border border-tulip-200 shadow-soft">
                  <Image
                    src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=1200&q=85"
                    alt="Handmade threads, pearls, and stones embellishment work"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 800px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/70 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <span className="text-[10px] uppercase tracking-widest font-sans font-semibold text-tulip-200 block mb-0.5">
                      The Handcraft Roots
                    </span>
                    <p className="font-serif text-sm sm:text-base text-white">
                      Working with threads, stones, pearls, and delicate beads on the drafting table.
                    </p>
                  </div>
                </div>

                <p>
                  I began experimenting with different outfits like suits, blouses, lehengas, kurtis, gowns, frocks, and many more. But I never wanted my designs to be limited to just traditional styles. I loved trying new concepts, mixing Indian and Western influences, taking inspiration from different cultures, and creating outfits based on unique themes.
                </p>

                <div className="p-6 rounded-2xl bg-blush-50/80 border-l-4 border-rose-400 font-serif text-lg sm:text-xl text-rose-900 italic my-6">
                  &ldquo;Sometimes, it was about combining different styles. Sometimes, it was about choosing the right colours according to skin tones. And sometimes, it was simply about bringing a random idea in my mind to life.&rdquo;
                </div>

                <p>
                  I also explored men&apos;s fashion, designing shirts and blazers with unique handmade detailing. I experimented with threadwork and embellishments around pockets, shoulders, and other areas to give even simple outfits a distinctive look.
                </p>

                {/* Sub-section Photo 2: Men's Tailoring & Fusion */}
                <div className="relative h-64 sm:h-80 w-full rounded-2xl overflow-hidden my-6 border border-tulip-200 shadow-soft">
                  <Image
                    src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1200&q=85"
                    alt="Men's shirts and blazers with handmade embellishments"
                    fill
                    className="object-cover object-top"
                    sizes="(max-width: 768px) 100vw, 800px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/70 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <span className="text-[10px] uppercase tracking-widest font-sans font-semibold text-tulip-200 block mb-0.5">
                      Bespoke Tailoring & Fusion
                    </span>
                    <p className="font-serif text-sm sm:text-base text-white">
                      Exploring men&apos;s shirts, tailored blazers, and unique pocket and shoulder threadwork.
                    </p>
                  </div>
                </div>

                <p>
                  I continued doing all these things for quite some time. But life doesn&apos;t always go the way we imagine. There were so many things happening around me, and at one point, I started feeling that maybe I should stop designing for a while.
                </p>

                <p className="font-serif text-xl sm:text-2xl text-charcoal-900 font-medium py-1">
                  And I did.
                </p>

                <p className="italic text-charcoal-600">
                  I stepped away from something I once loved doing so much.
                </p>

                <p>
                  But somewhere inside, that interest never really disappeared.
                </p>

                <p>
                  After some time, a random thought came to my mind...
                </p>

                <div className="p-8 rounded-2xl bg-gradient-to-r from-tulip-100/60 via-rose-50/70 to-blush-50 border border-tulip-200 text-charcoal-900 font-serif text-xl sm:text-2xl italic leading-snug my-6 text-center shadow-xs">
                  &ldquo;If I know how to do all these things, if I have so many ideas and designs in my mind, why not share them with people? Why not post my work on social media and create an identity of my own?&rdquo;
                </div>

                <p>
                  It was just a simple thought. I didn&apos;t know exactly where it would take me or what would happen next. But I felt like giving it a try.
                </p>

                <p className="font-medium text-charcoal-900">
                  And that little thought, along with my curiosity and love for designing, became <strong className="text-rose-700 font-serif text-lg font-bold">Ramya Designs.</strong> ❤️
                </p>

                <p>
                  For me, this is not just about stitching clothes or creating beautiful outfits. It&apos;s about experimenting, exploring new ideas, trying things that aren&apos;t commonly seen, and giving life to designs that come from imagination.
                </p>

                <p>
                  I don&apos;t know how far this journey will take me, but I&apos;m genuinely excited to see where it goes.
                </p>

                <p>
                  Every design I share here carries a little bit of my creativity, my effort, and my love for this art.
                </p>

                <p className="text-charcoal-800 font-medium pt-2">
                  So, this is me, Ramya, taking a small step towards creating something of my own.
                </p>

                <div className="pt-6 border-t border-tulip-200 text-center space-y-2">
                  <p className="font-serif text-2xl sm:text-3xl font-medium text-rose-700">
                    Welcome to Ramya Designs. <br />
                    Let&apos;s create something different together! ❤️
                  </p>
                  <span className="text-xs font-sans uppercase tracking-widest text-charcoal-500 font-semibold block">
                    — Ramya, Founder & Creative Director
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CRAFTSMANSHIP & DESIGN PILLARS */}
        <section className="mb-24 sm:mb-32">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-widest text-rose-600 font-semibold mb-2 block">
              Our Hands-On Craft
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-charcoal-900 font-normal">
              How Every Piece Comes to Life
            </h2>
            <p className="font-sans text-sm text-charcoal-600 mt-3 leading-relaxed">
              From selecting the right shades according to skin tones to placing each pearl by hand, our process is intimate, creative, and unhurried.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CRAFTSMANSHIP_STEPS.map((item, idx) => (
              <div
                key={idx}
                className="group bg-white rounded-3xl border border-tulip-200/80 shadow-soft overflow-hidden hover:shadow-card transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Step Image */}
                  <div className="relative aspect-[16/11] w-full overflow-hidden bg-tulip-100/50">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/60 via-transparent to-transparent" />
                    <div className="absolute top-3.5 left-3.5 p-2 rounded-xl bg-white/90 backdrop-blur-md shadow-xs">
                      {item.icon}
                    </div>
                    <span className="absolute bottom-3 right-3 font-serif text-lg font-bold text-white drop-shadow-md">
                      {item.step}
                    </span>
                  </div>

                  {/* Card Content */}
                  <div className="p-6">
                    <h3 className="font-serif text-xl font-medium text-charcoal-900 mb-2.5">
                      {item.title}
                    </h3>
                    <p className="font-sans text-xs text-charcoal-600 leading-relaxed font-light">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* STUDIO & WORKSHOP IMAGERY */}
        <section className="mb-24 sm:mb-32">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs uppercase tracking-widest text-rose-600 font-semibold mb-2 block">
              Inside Ramya Designs Studio
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-charcoal-900">
              Moments from the Design Table
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {STUDIO_GALLERY.map((g, idx) => (
              <div
                key={idx}
                className="group relative rounded-3xl overflow-hidden aspect-[4/5] bg-tulip-100 shadow-soft border border-tulip-200"
              >
                <Image
                  src={g.image}
                  alt={g.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/80 via-charcoal-900/20 to-transparent flex flex-col justify-end p-5 text-white">
                  <span className="font-serif text-lg font-medium leading-snug">
                    {g.title}
                  </span>
                  <span className="text-[11px] font-sans text-tulip-200 mt-0.5">
                    {g.subtitle}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* INVITATION TO CREATE TOGETHER */}
        <section className="p-8 sm:p-14 rounded-3xl bg-gradient-to-br from-tulip-100/90 via-white to-blush-50 border border-tulip-200 shadow-soft text-center max-w-4xl mx-auto">
          <Heart className="w-8 h-8 text-rose-500 fill-rose-500 mx-auto mb-3" />
          <h2 className="font-serif text-3xl sm:text-4xl text-charcoal-900 mb-3">
            Have an idea in mind? Let&apos;s bring it to life.
          </h2>
          <p className="font-sans text-sm text-charcoal-600 max-w-xl mx-auto mb-8 leading-relaxed">
            Whether it&apos;s a dream gown, an experimental Indo-Western concept, or a custom piece designed specifically for your skin tone and occasion, Ramya is here to collaborate with you.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/bespoke">
              <Button variant="primary" size="lg" rightIcon={<ArrowRight className="w-4 h-4" />}>
                Start a Bespoke Order
              </Button>
            </Link>
            <a
              href="https://wa.me/919214517402?text=Hello%20Ramya%20Designs%20Studio!%20I%20read%20your%20story%20and%20would%20love%20to%20collaborate%20on%20a%20dress%20design."
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="secondary" size="lg" leftIcon={<MessageCircle className="w-4 h-4 text-rose-500" />}>
                Chat with Ramya on WhatsApp
              </Button>
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}
