import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Custom Bespoke Dresses & Tailoring",
  description:
    "Commission a custom made-to-measure bridal, festive, or evening dress stitched to your exact measurements with pure silks and hand embroidery.",
  path: "/bespoke",
});

export default function BespokeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
