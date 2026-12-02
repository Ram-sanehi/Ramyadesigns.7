import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Your Wishlist",
  description:
    "View and manage your saved designer dresses at Ramya Designs Studio and move favorites directly to your shopping bag.",
  path: "/wishlist",
  index: false,
});

export default function WishlistLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
