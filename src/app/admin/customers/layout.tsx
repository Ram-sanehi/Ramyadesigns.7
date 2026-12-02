import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Admin Customers & Clients",
  description:
    "Review customer profiles, lifetime order volume, and delivery details in the Ramya Designs admin suite.",
  path: "/admin/customers",
  index: false,
});

export default function AdminCustomersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
