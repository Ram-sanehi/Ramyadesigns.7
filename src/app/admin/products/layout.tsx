import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Admin Products & Stock",
  description:
    "Manage Ramya Designs dress catalog, pricing, sale discounts, size stock levels, fabrics, and swatches.",
  path: "/admin/products",
  index: false,
});

export default function AdminProductsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
