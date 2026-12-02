/**
 * Ramya Designs — Centralized Image Constants
 *
 * All image asset paths and remote photography URLs across the boutique
 * are registered here so they can easily be audited, swapped, or updated.
 */

export const IMAGES = {
  // Brand Logos & Emblems
  brand: {
    logo: "/images/logo.png",
    logoCircle: "/logo-circle.png",
    founderPortrait: "/images/ramya-founder-studio.jpg",
  },

  // Studio & Atelier Photography
  studio: {
    // The authentic Ramya Designs Mumbai atelier with illuminated circular neon logo
    founderAtelier: "/images/ramya-founder-studio.jpg",
    // Private trial and bridal fitting suite
    fittingRoom: "/images/studio/fitting-room.jpg",
    // Skilled karigars cutting, stitching, and finishing each dress
    artisanWorkshop: "/images/studio/artisan-workshop.jpg",
    // Boutique exterior at Rampart Row, Kala Ghoda, Mumbai
    exterior: "/images/studio/kala-ghoda-exterior.jpg",
    // Handloom silks, soft organza swatches, and beadwork library
    fabricLibrary: "/images/studio/fabric-library.jpg",
    // Delicate hand-embroidery and tailoring close-up
    tailoringDetail: "/images/studio/tailoring-detail.jpg",
    // Clothes rail of hand-pleated gowns (used strictly once on the About gallery)
    clothesRack: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=800&q=80",
  },

  // Products Catalog Primary Images
  products: {
    rosewoodSilkGown: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=1200&q=85",
    noorVelvetCorsetMidi: "https://images.unsplash.com/photo-1568252542512-9fe8fe9c87bb?auto=format&fit=crop&w=1200&q=85",
    blushDahliaOrganzaGown: "/images/products/blush-dahlia-organza-gown.jpg",
    chandniPearlColumnDress: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=1200&q=85",
    auraPleatedChiffonKaftan: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1200&q=85",
    sitaraEmbroideredCapeDress: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1200&q=85",
    zariyahBridalSilkAnarkali: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=1200&q=85",
    roshniVelvetHalterSlitDress: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1200&q=85",
  },

  // Bespoke Custom Inquiry Inspiration Cards
  bespoke: {
    inspirationBridal: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=800&q=85",
    inspirationPartyWear: "https://images.unsplash.com/photo-1568252542512-9fe8fe9c87bb?auto=format&fit=crop&w=800&q=85",
    inspirationFestive: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=800&q=85",
    inspirationOther: "/images/bespoke/pastel-organza-dress.jpg",
  },
} as const;

export default IMAGES;
