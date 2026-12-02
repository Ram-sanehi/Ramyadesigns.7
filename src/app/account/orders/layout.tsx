import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Your Orders & Tailoring Timeline",
  description:
    "Track made-to-measure dress tailoring milestones, courier dispatch updates, invoices, and return requests.",
  path: "/account/orders",
  index: false,
});

export default function OrdersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
