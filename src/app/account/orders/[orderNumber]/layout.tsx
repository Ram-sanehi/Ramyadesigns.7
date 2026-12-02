import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";

interface Props {
  params: Promise<{ orderNumber: string }>;
  children: React.ReactNode;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { orderNumber } = await params;
  return createPageMetadata({
    title: `Order #${orderNumber}`,
    description: `Live tailoring milestones, courier tracking details, and invoice access for Ramya Designs order #${orderNumber}.`,
    path: `/account/orders/${orderNumber}`,
    index: false,
  });
}

export default function OrderDetailLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
