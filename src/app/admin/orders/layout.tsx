import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Admin Orders Fulfilment",
  description:
    "Manage Ramya Designs customer orders, tailoring status milestones, courier tracking IDs, and refunds.",
  path: "/admin/orders",
  index: false,
});

export default function AdminOrdersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
