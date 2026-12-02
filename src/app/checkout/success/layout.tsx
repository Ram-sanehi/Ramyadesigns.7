import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Order Confirmed",
  description:
    "Your Ramya Designs dress order has been confirmed and scheduled for artisan tailoring and delivery.",
  path: "/checkout/success",
  index: false,
});

export default function CheckoutSuccessLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
