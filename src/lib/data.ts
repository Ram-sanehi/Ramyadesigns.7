import { Collection, Product, ColorSwatch, AccessoryItem } from "@/types";
import { IMAGES } from "@/constants/images";

export interface HeroSlide {
  id: string;
  image: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaText: string;
  ctaLink: string;
  secondaryCtaText?: string;
  secondaryCtaLink?: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  year: string;
  image: string;
  aspect: "tall" | "wide" | "square";
  description: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  location: string;
  dressName: string;
  avatar?: string;
  dressImage: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "slide-1",
    image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=2000&q=85",
    eyebrow: "Festive & Party Wear 2026",
    title: "Designed with love.\nWorn with grace.",
    subtitle: "A warm boutique collection of handmade dresses crafted with pure silks, soft organza, and delicate embroidery.",
    ctaText: "Explore Shop",
    ctaLink: "/shop",
    secondaryCtaText: "View Lookbook",
    secondaryCtaLink: "/collections/gulmohar-reverie",
  },
  {
    id: "slide-2",
    image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=2000&q=85",
    eyebrow: "Velvet Nights Collection",
    title: "Velvet Nights &\nGentle Silks.",
    subtitle: "Deep rose shades and delicate gold needlework made for joyful celebrations and special evenings.",
    ctaText: "Discover Noor",
    ctaLink: "/collections/noor-velvet-nights",
    secondaryCtaText: "Our Story",
    secondaryCtaLink: "/about",
  },
  {
    id: "slide-3",
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=2000&q=85",
    eyebrow: "Custom Sizing & Tailoring",
    title: "Every stitch is\nmade just for you.",
    subtitle: "Choose standard sizes or get your dress custom stitched to your exact measurements for the perfect fit.",
    ctaText: "Custom Orders",
    ctaLink: "/bespoke",
    secondaryCtaText: "Chat on WhatsApp",
    secondaryCtaLink: "https://wa.me/919214517402?text=Hello%20Ramya%20Designs%20Studio!%20I%20would%20love%20some%20help%20with%20sizing.",
  },
];

export const RAW_COLLECTIONS: Omit<Collection, "itemCount">[] = [
  {
    id: "col-bridal",
    title: "Trousseau Royale",
    slug: "trousseau-royale",
    category: "Bridal",
    tagline: "Heirloom wedding party dresses & festive outfits",
    storyQuote: "Created for special days where you want to look royal and feel completely at ease.",
    description: "Handcrafted Indian festive wear made with fine lace and lightweight raw silks. Each gown features detailed zardozi needlework and hand-set pearls.",
    bannerImageUrl: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=1600&q=85",
    lookbookImages: [
      "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=1000&q=80",
    ],
    isFeatured: true,
    displayOrder: 1,
  },
  {
    id: "col-festive",
    title: "Noor: Velvet Nights",
    slug: "noor-velvet-nights",
    category: "Festive",
    tagline: "Rich rose velvet & delicate zari evening dresses",
    storyQuote: "Rich tones and shimmering threadwork that look magical under evening lights.",
    description: "Crafted in soft mulberry micro-velvet with delicate gold threadwork. Perfect for sangeets, receptions, and festive dinners where you want warmth and comfort.",
    bannerImageUrl: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1600&q=85",
    lookbookImages: [
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1568252542512-9fe8fe9c87bb?auto=format&fit=crop&w=1000&q=80",
    ],
    isFeatured: true,
    displayOrder: 2,
  },
  {
    id: "col-party",
    title: "Gulmohar Reverie",
    slug: "gulmohar-reverie",
    category: "Party Wear",
    tagline: "Crimson & silk organza party dresses",
    storyQuote: "Vibrant, cheerful, and full of life—dresses that turn heads at every celebration.",
    description: "Created for parties and celebratory evenings, Gulmohar Reverie features comfortable inner support, flowing silk flounces, and hand-cut floral accents.",
    bannerImageUrl: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=1600&q=85",
    lookbookImages: [
      "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=1000&q=80",
    ],
    isFeatured: true,
    displayOrder: 3,
  },
  {
    id: "col-casual",
    title: "Blush Monsoon Silk",
    slug: "blush-monsoon-silk",
    category: "Casual",
    tagline: "Lightweight pastel chiffon & breezy resort dresses",
    storyQuote: "Soft, breezy, and completely effortless—like a gentle breath of fresh air.",
    description: "Easy daytime elegance for garden brunches, holiday dinners, and daytime celebrations. Cut from soft silk chiffon that flows with every step.",
    bannerImageUrl: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1600&q=85",
    lookbookImages: [
      "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1000&q=80",
      IMAGES.products.blushDahliaOrganzaGown,
    ],
    isFeatured: true,
    displayOrder: 4,
  },
];

export const ALL_PRODUCTS: Product[] = [
  {
    id: "dress-1",
    name: "The Rosewood Silk Gown",
    slug: "rosewood-silk-gown",
    collectionId: "col-party",
    collectionName: "Gulmohar Reverie",
    tagline: "Pure mulberry silk with French lace corset detailing",
    description: "Handcrafted from pure 100% mulberry silk crepe with a structured bodice, soft tulip lining, and flowing skirt that sways gracefully with every step.",
    craftsmanshipDetails: "Over 48 hours of hand-beading along the sweetheart neckline; comfortable interior corset with flexible support and French lace trim.",
    washCare: "Dry Clean Only. Store in the breathable cloth garment bag provided.",
    basePriceInr: 28500,
    discountedPriceInr: undefined,
    isCustomizable: true,
    isFeatured: true,
    isPublished: true,
    badge: "New",
    fabric: "Mulberry Silk",
    occasion: "Party Wear",
    stockCount: 4,
    colors: [
      { name: "Rosewood", hex: "#8E2F4A" },
      { name: "Tulip Blush", hex: "#F4C2D0" },
      { name: "Ivory", hex: "#FFFDF9" },
    ],
    detailsList: [
      "100% Mulberry Silk Crepe",
      "Internal corset boning for a comfortable fit",
      "Concealed back zipper with hand-covered silk buttons",
      "Floor-sweeping flared skirt",
    ],
    shippingInfo: "Free insured delivery within 4-6 business days across India. Custom sizing ships in 10-12 business days.",
    images: [
      {
        id: "img-1a",
        imageUrl: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=1200&q=85",
        altText: "The Rosewood Silk Gown Front View",
        displayOrder: 1,
        isPrimary: true,
      },
    ],
  },
  {
    id: "dress-2",
    name: "Noor Velvet Corset Midi",
    slug: "noor-velvet-corset-midi",
    collectionId: "col-festive",
    collectionName: "Noor: Velvet Nights",
    tagline: "Plush deep-rose velvet with delicate gold needlepoint",
    description: "Rich jewel-toned velvet midi dress with structured sweetheart neckline, fitted waist, and delicate petal hemline with micro-zardozi embroidery.",
    craftsmanshipDetails: "Hand-worked zardozi gold thread and micro-pearls along the cuff and hemline.",
    washCare: "Dry Clean Only. Steam gently on reverse side.",
    basePriceInr: 34000,
    discountedPriceInr: 31500,
    isCustomizable: true,
    isFeatured: true,
    isPublished: true,
    badge: "Bestseller",
    fabric: "Velvet",
    occasion: "Festive",
    stockCount: 2,
    colors: [
      { name: "Deep Rose", hex: "#8E2F4A" },
      { name: "Midnight Black", hex: "#1C1417" },
      { name: "Crimson", hex: "#9E1C38" },
    ],
    detailsList: [
      "Pure silk-blend micro-velvet",
      "Zardozi gold bullion embroidery",
      "Full stretch silk-satin lining for effortless comfort",
      "Side in-seam pockets tailored seamlessly",
    ],
    shippingInfo: "Free insured delivery within 4-6 business days across India.",
    images: [
      {
        id: "img-2a",
        imageUrl: "https://images.unsplash.com/photo-1568252542512-9fe8fe9c87bb?auto=format&fit=crop&w=1200&q=85",
        altText: "Noor Velvet Corset Midi Front View",
        displayOrder: 1,
        isPrimary: true,
      },
    ],
  },
  {
    id: "dress-3",
    name: "Blush Dahlia Organza Gown",
    slug: "blush-dahlia-organza-gown",
    collectionId: "col-casual",
    collectionName: "Blush Monsoon Silk",
    tagline: "Layered whisper-thin silk organza with floral threadwork",
    description: "Featherlight tiered dress in soft tulip pink, catching sunlight and evening lights beautifully. Features delicate hand-cut dahlia petals.",
    craftsmanshipDetails: "Individual silk dahlia petals cut by hand and carefully stitched by skilled artisans.",
    washCare: "Delicate dry clean.",
    basePriceInr: 38000,
    discountedPriceInr: undefined,
    isCustomizable: true,
    isFeatured: true,
    isPublished: true,
    badge: "Limited",
    fabric: "Organza",
    occasion: "Casual",
    stockCount: 3,
    colors: [
      { name: "Blush Pink", hex: "#FCE8EF" },
      { name: "Rose Quartz", hex: "#EAA5B8" },
      { name: "Champagne", hex: "#F7EBD2" },
    ],
    detailsList: [
      "Layered 100% silk organza",
      "Hand-cut floral petal appliqués",
      "Breathable modal lining for comfort",
      "Detachable self-tie silk sash",
    ],
    shippingInfo: "Ready to ship. Delivered in 3-5 business days across India.",
    images: [
      {
        id: "img-3a",
        imageUrl: IMAGES.products.blushDahliaOrganzaGown,
        altText: "Blush Dahlia Organza Gown Front",
        displayOrder: 1,
        isPrimary: true,
      },
    ],
  },
  {
    id: "dress-4",
    name: "The Chandni Pearl Column Dress",
    slug: "chandni-pearl-column-dress",
    collectionId: "col-bridal",
    collectionName: "Trousseau Royale",
    tagline: "Ivory raw silk with freshwater pearl embroidery",
    description: "A show-stopping dress designed for wedding dinners and festive galas, framed with a delicate back cowl and tasteful side slit.",
    craftsmanshipDetails: "Over 600 freshwater pearls hand-sewn into raw silk threads with crystal accents.",
    washCare: "Dry Clean Only. Handle delicate pearls with care.",
    basePriceInr: 42500,
    discountedPriceInr: undefined,
    isCustomizable: true,
    isFeatured: true,
    isPublished: true,
    badge: "Exclusive",
    fabric: "Raw Silk",
    occasion: "Bridal",
    stockCount: 1,
    colors: [
      { name: "Ivory Pearl", hex: "#FFFDF9" },
      { name: "Blush Champagne", hex: "#FBECE8" },
    ],
    detailsList: [
      "Hand-loomed raw silk with natural luster",
      "600+ hand-sewn natural pearls",
      "Interior bust support for great posture",
      "Complimentary matching organza stole included",
    ],
    shippingInfo: "Free insured express courier delivery.",
    images: [
      {
        id: "img-4a",
        imageUrl: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=1200&q=85",
        altText: "Chandni Pearl Column Dress Front",
        displayOrder: 1,
        isPrimary: true,
      },
    ],
  },
  {
    id: "dress-5",
    name: "Aura Pleated Chiffon Kaftan Gown",
    slug: "aura-pleated-chiffon-kaftan",
    collectionId: "col-casual",
    collectionName: "Blush Monsoon Silk",
    tagline: "Hand-pleated ombre rose silk with jewel neckband",
    description: "Relaxed elegance at its best. Moves effortlessly with graceful volume and fluid drape, perfect for destination dinners and parties.",
    craftsmanshipDetails: "Sunburst accordion pleating finished by skilled artisans.",
    washCare: "Dry clean only. Hang on padded hanger.",
    basePriceInr: 24500,
    discountedPriceInr: 22000,
    isCustomizable: true,
    isFeatured: true,
    isPublished: true,
    badge: "New",
    fabric: "Chiffon",
    occasion: "Casual",
    stockCount: 5,
    colors: [
      { name: "Ombre Rose", hex: "#DF829B" },
      { name: "Tulip Pink", hex: "#F4C2D0" },
      { name: "Blush Nude", hex: "#FFF0F2" },
    ],
    detailsList: [
      "Lightweight micro-pleated silk chiffon",
      "Hand-embroidered sequin choker neckline",
      "Easy, flattering fit suitable for all heights",
      "Fully lined in breathable soft silk",
    ],
    shippingInfo: "Ships within 24 hours.",
    images: [
      {
        id: "img-5a",
        imageUrl: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1200&q=85",
        altText: "Aura Pleated Chiffon Kaftan Front",
        displayOrder: 1,
        isPrimary: true,
      },
    ],
  },
  {
    id: "dress-6",
    name: "Sitara Embroidered Cape Dress",
    slug: "sitara-embroidered-cape-dress",
    collectionId: "col-party",
    collectionName: "Gulmohar Reverie",
    tagline: "Detachable cascading cape with starburst zari embroidery",
    description: "Versatile 2-in-1 party dress. Wear the sheath dress alone or add the shimmering starburst cape for extra glam.",
    craftsmanshipDetails: "Delicate gota-patti and hand-cut sequins creating a shimmering starry effect.",
    washCare: "Dry Clean Only.",
    basePriceInr: 36000,
    discountedPriceInr: undefined,
    isCustomizable: true,
    isFeatured: true,
    isPublished: true,
    badge: "Limited",
    fabric: "Mulberry Silk",
    occasion: "Party Wear",
    stockCount: 2,
    colors: [
      { name: "Burgundy Rose", hex: "#6E2036" },
      { name: "Golden Rose", hex: "#C2556F" },
    ],
    detailsList: [
      "Includes structured inner dress and detachable cape",
      "Intricate hand-worked zari motif",
      "Flattering scoop back with secure clasp",
    ],
    shippingInfo: "Free insured delivery within 4-6 business days across India.",
    images: [
      {
        id: "img-6a",
        imageUrl: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1200&q=85",
        altText: "Sitara Embroidered Cape Dress Front",
        displayOrder: 1,
        isPrimary: true,
      },
    ],
  },
  {
    id: "dress-7",
    name: "Zariyah Bridal Silk Anarkali Gown",
    slug: "zariyah-bridal-silk-anarkali-gown",
    collectionId: "col-bridal",
    collectionName: "Trousseau Royale",
    tagline: "24-kali flared dress in pure raw silk with antique gold border",
    description: "A sweeping bridal dress that twirls gracefully. Features 24 hand-stitched kalis with a dramatic 5-meter flare.",
    craftsmanshipDetails: "Hand-worked marodi embroidery with metallic threads and kundan stone highlights.",
    washCare: "Dry Clean Only. Store in cloth bag.",
    basePriceInr: 48000,
    discountedPriceInr: undefined,
    isCustomizable: true,
    isFeatured: true,
    isPublished: true,
    badge: "Exclusive",
    fabric: "Raw Silk",
    occasion: "Bridal",
    stockCount: 1,
    colors: [
      { name: "Crimson Rose", hex: "#9E1C38" },
      { name: "Blush Rani", hex: "#AB455D" },
    ],
    detailsList: [
      "24 hand-stitched kalis with 5-meter flare",
      "Antique embroidery on hemline and sleeve cuffs",
      "Includes double-draped tissue silk dupatta",
    ],
    shippingInfo: "Complimentary boutique packaging with wooden hanger.",
    images: [
      {
        id: "img-7a",
        imageUrl: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=1200&q=85",
        altText: "Zariyah Bridal Silk Anarkali Front",
        displayOrder: 1,
        isPrimary: true,
      },
    ],
  },
  {
    id: "dress-8",
    name: "Roshni Velvet Halter Slit Dress",
    slug: "roshni-velvet-halter-slit-dress",
    collectionId: "col-festive",
    collectionName: "Noor: Velvet Nights",
    tagline: "Dramatic halter neckline with comfortable slit and gold tassels",
    description: "A gorgeous dress blending modern style with royal velvet texture.",
    craftsmanshipDetails: "Hand-braided silk cord halter with antique brass bells and miniature floral rosettes.",
    washCare: "Dry Clean Only.",
    basePriceInr: 29500,
    discountedPriceInr: undefined,
    isCustomizable: true,
    isFeatured: true,
    isPublished: true,
    badge: "New",
    fabric: "Velvet",
    occasion: "Festive",
    stockCount: 3,
    colors: [
      { name: "Plum Rose", hex: "#5E182A" },
      { name: "Emerald", hex: "#1C3F34" },
    ],
    detailsList: [
      "Comfortable halter back with hand-tied tassels",
      "Side slit with smooth soft binding",
      "Flattering fit hugging natural curves gracefully",
    ],
    shippingInfo: "Ships in 3-5 business days across India.",
    images: [
      {
        id: "img-8a",
        imageUrl: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1200&q=85",
        altText: "Roshni Velvet Halter Slit Dress Front",
        displayOrder: 1,
        isPrimary: true,
      },
    ],
  },
];

// Calculate collection itemCount dynamically from ALL_PRODUCTS so it is NEVER hardcoded
export const ALL_COLLECTIONS: Collection[] = RAW_COLLECTIONS.map((col) => ({
  ...col,
  itemCount: ALL_PRODUCTS.filter(
    (p) =>
      p.collectionId === col.id ||
      p.collectionName?.toLowerCase() === col.title.toLowerCase()
  ).length,
}));

export const FEATURED_COLLECTIONS = ALL_COLLECTIONS;

/**
 * Returns the exact live count of products listed for a given collection
 */
export const getCollectionProductCount = (collectionIdOrSlugOrTitle: string): number => {
  const query = collectionIdOrSlugOrTitle.toLowerCase();
  return ALL_PRODUCTS.filter(
    (p) =>
      p.collectionId?.toLowerCase() === query ||
      p.collectionName?.toLowerCase() === query
  ).length;
};

export const NEW_ARRIVALS = ALL_PRODUCTS.slice(0, 6);

export const PAIRS_WELL_WITH_ACCESSORIES: AccessoryItem[] = [
  {
    id: "acc-pearl-earrings",
    name: "Freshwater Pearl Drop Earrings",
    priceInr: 4200,
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=85",
    colorFamilies: ["ivory", "white", "pearl", "champagne", "gold", "blush", "rose"],
    matchingDressSlugs: ["chandni-pearl-column-dress", "blush-dahlia-organza-gown", "rosewood-silk-gown"],
    description: "Natural baroque freshwater pearls mounted on sterling silver with 18k gold plating.",
  },
  {
    id: "acc-rose-choker",
    name: "Rose Gold Kundan Pendant",
    priceInr: 6500,
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=85",
    colorFamilies: ["rose", "blush", "pink", "tulip", "wine"],
    matchingDressSlugs: ["rosewood-silk-gown", "aura-pleated-chiffon-kaftan", "noor-velvet-corset-midi"],
    description: "Handcrafted rose gold plated filigree with fine polki glass stones on silk cord.",
  },
  {
    id: "acc-silk-clutch",
    name: "Embroidered Zari Silk Box Clutch",
    priceInr: 5800,
    image: "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?auto=format&fit=crop&w=800&q=85",
    colorFamilies: ["crimson", "burgundy", "red", "wine", "deep rose", "plum"],
    matchingDressSlugs: ["zariyah-bridal-silk-anarkali-gown", "sitara-embroidered-cape-dress", "roshni-velvet-halter-slit-dress", "noor-velvet-corset-midi"],
    description: "Hard-case box clutch upholstered in pure Mulberry silk with antique gold zardozi.",
  },
  {
    id: "acc-filigree-earrings",
    name: "Champagne Gold Filigree Earrings",
    priceInr: 4800,
    image: "https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=800&q=85",
    colorFamilies: ["gold", "champagne", "ivory", "velvet", "antique", "crimson"],
    matchingDressSlugs: ["chandni-pearl-column-dress", "zariyah-bridal-silk-anarkali-gown", "sitara-embroidered-cape-dress", "noor-velvet-corset-midi"],
    description: "Featherlight geometric filigree drop earrings hand-cut by heritage goldsmiths.",
  },
  {
    id: "acc-quartz-earrings",
    name: "Blush Rose Quartz Drop Earrings",
    priceInr: 3900,
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=85",
    colorFamilies: ["blush", "pink", "tulip", "pastel", "rose"],
    matchingDressSlugs: ["blush-dahlia-organza-gown", "aura-pleated-chiffon-kaftan"],
    description: "Facetted natural rose quartz drops set in warm gold vermeil bezels.",
  },
];

export const ACCESSORIES_COMPLETE_LOOK = PAIRS_WELL_WITH_ACCESSORIES;

/**
 * Returns only accessories that genuinely match the dress colour family.
 * Prioritizes explicit dress-slug pairings first and caps at `limit` (default 4)
 * so the 4-column / 2-column accessory grid renders even rows.
 */
export function getMatchingAccessories(dress: Product, limit = 4): AccessoryItem[] {
  if (!dress || limit <= 0) return [];

  // 1. Gather all color keywords for the dress
  const colorKeywords = new Set<string>();

  if (dress.colors) {
    dress.colors.forEach((c) => {
      c.name.toLowerCase().split(/\s+/).forEach((w) => colorKeywords.add(w));
    });
  }

  if (dress.fabric) {
    dress.fabric.toLowerCase().split(/\s+/).forEach((w) => colorKeywords.add(w));
  }

  // Common color aliases
  if (colorKeywords.has("rosewood") || colorKeywords.has("tulip") || colorKeywords.has("blush")) {
    colorKeywords.add("rose");
    colorKeywords.add("blush");
    colorKeywords.add("pink");
  }
  if (colorKeywords.has("ivory") || colorKeywords.has("champagne")) {
    colorKeywords.add("ivory");
    colorKeywords.add("pearl");
    colorKeywords.add("gold");
  }
  if (colorKeywords.has("crimson") || colorKeywords.has("burgundy") || colorKeywords.has("plum")) {
    colorKeywords.add("crimson");
    colorKeywords.add("wine");
    colorKeywords.add("burgundy");
    colorKeywords.add("deep rose");
  }

  // 2. Filter accessories that match dress slug or color family, keeping curated slug matches first
  const slugMatched: AccessoryItem[] = [];
  const colorMatched: AccessoryItem[] = [];

  for (const acc of PAIRS_WELL_WITH_ACCESSORIES) {
    if (acc.matchingDressSlugs?.includes(dress.slug)) {
      slugMatched.push(acc);
    } else if (acc.colorFamilies.some((cf) => colorKeywords.has(cf.toLowerCase()))) {
      colorMatched.push(acc);
    }
  }

  return [...slugMatched, ...colorMatched].slice(0, limit);
}

/**
 * Returns related dresses prioritizing items from the same collection first,
 * then filling remaining slots with other published catalog dresses.
 */
export function getRelatedProducts(
  dress: Product,
  catalog: Product[] = ALL_PRODUCTS,
  limit = 4
): Product[] {
  if (!dress || limit <= 0) return [];

  const candidates = catalog.filter(
    (p) => p.id !== dress.id && p.isPublished !== false
  );

  const sameCollection = candidates.filter(
    (p) =>
      (dress.collectionId && p.collectionId === dress.collectionId) ||
      (dress.collectionName &&
        p.collectionName?.toLowerCase() === dress.collectionName.toLowerCase())
  );

  const sameCollectionIds = new Set(sameCollection.map((p) => p.id));
  const otherCollections = candidates.filter((p) => !sameCollectionIds.has(p.id));

  return [...sameCollection, ...otherCollections].slice(0, limit);
}

export const PORTFOLIO_WORKS: PortfolioItem[] = [
  {
    id: "port-1",
    title: "The Empress Ivory Bridal Trousseau",
    category: "Custom Bridal Dress",
    year: "2026",
    image: "https://images.unsplash.com/photo-1546804784-896d0dca3805?auto=format&fit=crop&w=1000&q=85",
    aspect: "tall",
    description: "A custom 16-kali raw silk bridal gown with Kashmiri needlework and pearls for a destination Lake Como wedding.",
  },
  {
    id: "port-2",
    title: "Red Carpet Velvet Cape Gown",
    category: "Custom Celebrity Outfit",
    year: "2025",
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1000&q=85",
    aspect: "square",
    description: "Rosewood velvet with a sweeping 3-meter train, created for a gala evening in Cannes.",
  },
  {
    id: "port-3",
    title: "The Lotus Pond Cocktail Gown",
    category: "Made-to-Measure Dress",
    year: "2026",
    image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1000&q=85",
    aspect: "tall",
    description: "Pleated rose organza inspired by lotus petals at dawn. Created for a client celebration in Mumbai.",
  },
  {
    id: "port-4",
    title: "Heritage Zardozi Jacket & Dress",
    category: "Heirloom Saree Redesign",
    year: "2025",
    image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=1000&q=85",
    aspect: "wide",
    description: "Re-imagined from a 60-year-old family heirloom saree, preserved and refitted into modern festive elegance.",
  },
  {
    id: "port-5",
    title: "Sultana Silk Chiffon Sangeet Outfit",
    category: "Custom Festive Wear",
    year: "2026",
    image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=1000&q=85",
    aspect: "tall",
    description: "Ombre tulip-to-wine tiered gown with hand-sewn sequin fringe that sways with every dance step.",
  },
];

export const PORTFOLIO_ITEMS = PORTFOLIO_WORKS;

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "test-1",
    quote: "Ramya’s eye for fit is wonderful. I wore the Noor Velvet Dress to my reception, and not only was the fit flawless, but I felt both regal and completely comfortable all evening.",
    author: "Meera K. Singhania",
    role: "Bride & Architect",
    location: "New Delhi",
    dressName: "Custom Noor Velvet Dress",
    dressImage: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "test-2",
    quote: "In a world of mass production, Ramya Designs is a breath of fresh air. The silk moved like water, and the team was so sweet with my customization requests.",
    author: "Radhika Merchant",
    role: "Art Curator",
    location: "Mumbai",
    dressName: "Gulmohar Reverie Gown",
    dressImage: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "test-3",
    quote: "Ordering a custom-fit dress online was so easy! Ramya’s team helped me with my measurements on WhatsApp, and the dress arrived beautifully packed right on time.",
    author: "Siddhima Rao",
    role: "Creative Director",
    location: "Bengaluru",
    dressName: "Chandni Pearl Column Dress",
    dressImage: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=800&q=80",
  },
];

export const INSTAGRAM_POSTS = [
  {
    id: "ig-1",
    image: IMAGES.studio.tailoringDetail,
    caption: "Studio moments: hand-finishing rose petal embroideries. #RamyaDesigns #HandmadeDress",
  },
  {
    id: "ig-2",
    image: "https://images.unsplash.com/photo-1502716119720-b23a93e5fe1b?auto=format&fit=crop&w=600&q=80",
    caption: "Draped in pure mulberry silk under evening lights. #GulmoharReverie",
  },
  {
    id: "ig-3",
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=600&q=80",
    caption: "Soft pleats and flowy comfort. Handcrafted with love.",
  },
  {
    id: "ig-4",
    image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=600&q=80",
    caption: "Designed with love, worn with grace. New festive dresses now online.",
  },
  {
    id: "ig-5",
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=600&q=80",
    caption: "Custom fittings and styling at our design studio.",
  },
  {
    id: "ig-6",
    image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=600&q=80",
    caption: "Twilight celebrations in soft tulip pink. #RamyaDesigns",
  },
];
