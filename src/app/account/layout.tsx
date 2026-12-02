import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "My Account",
  description:
    "Manage your Ramya Designs profile, saved delivery addresses, wishlist pieces, and order tailoring progress.",
  path: "/account",
  index: false,
});

export default function AccountLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
