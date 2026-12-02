import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Our Story & Atelier",
  description:
    "Meet Ramya and discover the story behind Ramya Designs Studio in Kala Ghoda, Mumbai — handmade embroidery, pure silks, and personal made-to-measure tailoring.",
  path: "/about",
});

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
