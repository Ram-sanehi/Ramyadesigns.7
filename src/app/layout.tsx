import type { Metadata, Viewport } from "next";
import "./globals.css";
import { ToastProvider } from "@/components/ui/Toast";
import { AuthProvider } from "@/context/AuthContext";
import { CartProvider } from "@/context/CartContext";
import { WishlistProvider } from "@/context/WishlistContext";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/navigation/Footer";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { AuthGateModal } from "@/components/auth/AuthGateModal";
import { OrganizationJsonLd } from "@/components/seo/JsonLd";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

export const viewport: Viewport = {
  themeColor: "#F4C2D0",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://ramyadesigns.com"),
  title: {
    default: "Ramya Designs Studio | Handmade Designer Dresses & Custom Tailoring",
    template: "%s | Ramya Designs Studio",
  },
  description:
    "Ramya Designs Studio is a warm atelier crafting made-to-fit dresses, festive gowns, and wedding party outfits with pure silks, delicate handwork, and personal care.",
  keywords: [
    "Ramya Designs",
    "Ramya Designs Studio",
    "Handmade Dresses India",
    "Custom Fit Dresses",
    "Silk Gowns",
    "Festive Dresses",
    "Wedding Party Dresses",
    "Boutique Studio Mumbai",
    "Made to Measure Dresses",
  ],
  authors: [{ name: "Ramya", url: "https://ramyadesigns.com/about" }],
  creator: "Ramya",
  publisher: "Ramya Designs Studio",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://ramyadesigns.com",
    siteName: "Ramya Designs Studio",
    title: "Ramya Designs Studio | Handmade Designer Dresses & Custom Tailoring",
    description:
      "Handmade dresses, pure Mulberry silks, and custom-fit outfits stitched with love and care.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=1200&q=85",
        width: 1200,
        height: 630,
        alt: "Ramya Designs Handmade Dress",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ramya Designs Studio | Handmade Designer Dresses & Custom Tailoring",
    description:
      "Handmade dresses, Mulberry silks, and custom-fit outfits crafted by Ramya.",
    images: [
      "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=1200&q=85",
    ],
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/icon.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      { url: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-icon.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <OrganizationJsonLd />
      </head>
      <body className="min-h-screen flex flex-col bg-blush-50 text-charcoal-900 antialiased selection:bg-tulip-200 selection:text-deep-rose-800">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2.5 focus:bg-rose-500 focus:text-white focus:rounded-xl focus:shadow-elevated focus:outline-none focus:ring-2 focus:ring-rose-300 font-sans text-xs uppercase tracking-wider font-semibold transition-all"
        >
          Skip to main content
        </a>
        <ToastProvider>
          <CartProvider>
            <WishlistProvider>
              <AuthProvider>
                <Navbar />
                <main id="main-content" className="flex-1 w-full focus:outline-none">
                  {children}
                </main>
                <CartDrawer />
                <AuthGateModal />
                <Footer />
                <WhatsAppButton />
              </AuthProvider>
            </WishlistProvider>
          </CartProvider>
        </ToastProvider>
      </body>
    </html>
  );
}
