import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Admin Coupons & Discounts",
  description:
    "Create and manage promotional privilege codes, validity dates, and order thresholds at Ramya Designs Studio.",
  path: "/admin/coupons",
  index: false,
});

export default function AdminCouponsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
