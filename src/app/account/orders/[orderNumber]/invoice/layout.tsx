import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";

interface Props {
  params: Promise<{ orderNumber: string }>;
  children: React.ReactNode;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { orderNumber } = await params;
  return createPageMetadata({
    title: `Invoice #${orderNumber}`,
    description: `GST tax invoice and payment receipt for Ramya Designs Studio order #${orderNumber}.`,
    path: `/account/orders/${orderNumber}/invoice`,
    index: false,
  });
}

export default function OrderInvoiceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
