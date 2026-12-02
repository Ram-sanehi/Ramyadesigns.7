import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";
import { AdminLayoutClient } from "@/components/admin/AdminLayoutClient";

export const metadata: Metadata = createPageMetadata({
  title: "Admin Studio Suite",
  description:
    "Ramya Designs Studio management console for orders, inventory, lookbooks, portfolio items, customers, and promotional codes.",
  path: "/admin",
  index: false,
});

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AdminLayoutClient>{children}</AdminLayoutClient>;
}
