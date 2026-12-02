import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Contact Us & Studio Appointments",
  description:
    "Get in touch with Ramya Designs Studio in Kala Ghoda, Mumbai for bridal consultations, custom dress orders, sizing advice, and WhatsApp styling support.",
  path: "/contact",
});

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
