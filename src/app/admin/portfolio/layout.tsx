import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Admin Portfolio Showcase",
  description:
    "Manage archival custom dresses, bespoke gallery commissions, and imagery in the Ramya Designs admin suite.",
  path: "/admin/portfolio",
  index: false,
});

export default function AdminPortfolioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
