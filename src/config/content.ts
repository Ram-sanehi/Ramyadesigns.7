/**
 * Content Configuration & Feature/Claim Verification Flags
 *
 * Central configuration for brand content, verified studio details,
 * and feature/amenity claim flags.
 */

import { SOCIAL_LINKS } from "./social";

/**
 * Shared Alterations Promise Copy
 */
export const ALTERATIONS_COPY = "7-day easy alterations for a perfect fit.";

export interface BespokeProcessStep {
  step: string;
  id: "idea" | "measure" | "delivery";
  title: string;
  description: string;
}

/**
 * Shared "How Bespoke Works" Process Steps (used on Homepage & /bespoke)
 */
export const BESPOKE_PROCESS_COPY = {
  title: "How Bespoke Works",
  subtitle:
    "Getting a made-to-measure dress tailored to your exact shape is as simple as sending a message.",
  steps: [
    {
      step: "1",
      id: "idea",
      title: "Tell us your idea",
      description:
        "Share a photo, sketch, or pick any dress from our collection. Let us know the occasion, colors, and fabric you love.",
    },
    {
      step: "2",
      id: "measure",
      title: "We measure and make it",
      description:
        "Share your measurements easily over WhatsApp. Our tailors hand-cut and stitch your piece with pure silks and soft linings.",
    },
    {
      step: "3",
      id: "delivery",
      title: "It arrives at your door",
      description: `Delivered straight to your doorstep across India in our signature pink gift box. ${ALTERATIONS_COPY}`,
    },
  ] as readonly BespokeProcessStep[],
} as const;

export const CONTENT_CONFIG = {
  studio: {
    name: "Ramya Designs Studio",
    tagline: "Designed with love. Created to be different.",
    address: {
      full: "Studio 4, Heritage Arts Enclave, Rampart Row, Kala Ghoda, Fort, Mumbai, Maharashtra 400001",
      short: "Studio 4, Rampart Row, Kala Ghoda, Mumbai",
      locality: "Kala Ghoda, Fort, Mumbai",
    },
    contact: {
      phone: "+91 92145 17402",
      phoneDisplay: "+91 92145 17402",
      whatsapp: "+91 92145 17402",
      email: "hello@ramyadesigns.com",
    },
    hours: {
      display: "Tuesday – Sunday: 11:00 AM – 7:30 PM",
      closedNote: "Mondays reserved for custom pattern cutting and stitching.",
      openHour: 11,
      openMinute: 0,
      closeHour: 19,
      closeMinute: 30,
      closedDayIndices: [1], // 1 = Monday
    },
    /**
     * Unverified Studio Amenities / Claims
     * Set to true only once officially confirmed.
     */
    amenities: {
      showValetParking: false, // "Valet parking available on Rampart Row" (unverified)
    },
  },
  socials: SOCIAL_LINKS,
  policies: {
    alterationsWindowDays: 7,
    alterationsCopy: ALTERATIONS_COPY,
    replyTimeHours: 24,
    shipping: {
      standardDispatch: "3 to 5 business days",
      bespokeDispatch: "7 to 10 business days",
      internationalTransit: "5 to 8 business days",
    },
  },
  bespokeProcess: BESPOKE_PROCESS_COPY,
} as const;

/**
 * Convenient boolean flag to toggle valet parking notice across the UI.
 * Defaults to false until explicitly confirmed.
 */
export const SHOW_VALET_PARKING: boolean = CONTENT_CONFIG.studio.amenities.showValetParking;
export { SOCIAL_LINKS, GOOGLE_REVIEWS_URL } from "./social";
export type { SocialPlatformConfig, SocialLinksConfig } from "./social";
