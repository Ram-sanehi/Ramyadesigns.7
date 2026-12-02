import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Shopping Bag",
  description:
    "Review handcrafted dresses in your shopping bag, adjust sizing or quantities, and enjoy free delivery across India.",
  path: "/cart",
  index: false,
});

export default function CartLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
