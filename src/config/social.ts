/**
 * Social Media & Communication Channels Configuration
 *
 * Central configuration object for all brand social channels with a single handle per platform.
 */

export interface SocialPlatformConfig {
  name: string;
  handle: string;
  url: string;
  description?: string;
}

export interface SocialLinksConfig {
  instagram: SocialPlatformConfig;
  facebook: SocialPlatformConfig;
  youtube: SocialPlatformConfig;
  pinterest: SocialPlatformConfig;
  whatsapp: SocialPlatformConfig;
}

export const SOCIAL_LINKS: SocialLinksConfig = {
  instagram: {
    name: "Instagram",
    handle: "@ramyadesigns__7",
    url: "https://www.instagram.com/ramyadesigns__7",
    description: "Reels, bridal fittings, and handmade dress collections",
  },
  facebook: {
    name: "Facebook",
    handle: "Ramya Designs",
    url: "https://www.facebook.com/share/1kbkGgDq1E/",
    description: "Official studio updates and community announcements",
  },
  youtube: {
    name: "YouTube",
    handle: "@ramyadesigns.7",
    url: "https://youtube.com/@ramyadesigns.7",
    description: "Design tutorials, atelier tours, and craftsmanship videos",
  },
  pinterest: {
    name: "Pinterest",
    handle: "Ramya Designs",
    url: "https://pin.it/2iaa196Wi",
    description: "Moodboards, fabric palettes, and wedding guest styling",
  },
  whatsapp: {
    name: "WhatsApp",
    handle: "+91 92145 17402",
    url: "https://wa.me/919214517402",
    description: "Direct concierge for bespoke orders, styling, and studio appointments",
  },
} as const;

/**
 * Direct Google Reviews URL.
 * Override via NEXT_PUBLIC_GOOGLE_REVIEWS_URL in environment variables when available.
 */
export const GOOGLE_REVIEWS_URL: string =
  process.env.NEXT_PUBLIC_GOOGLE_REVIEWS_URL ||
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    "Ramya Designs Studio, Kala Ghoda, Mumbai"
  )}`;
