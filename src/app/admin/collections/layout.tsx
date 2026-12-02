import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Admin Collections Lookbook",
  description:
    "Curate seasonal collections, banners, display ordering, and editorial quotes in the Ramya Designs admin portal.",
  path: "/admin/collections",
  index: false,
});

export default function AdminCollectionsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
