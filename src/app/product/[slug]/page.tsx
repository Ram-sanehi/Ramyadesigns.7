import React from "react";
import { notFound } from "next/navigation";
import { ALL_PRODUCTS } from "@/lib/data";
import { ProductDetailView } from "@/components/products/ProductDetailView";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = ALL_PRODUCTS.find((p) => p.slug === slug);

  if (!product) {
    return {
      title: "Dress Not Found | Ramya Designs",
    };
  }

  return {
    title: `${product.name} | Ramya Designs Studio`,
    description: product.description,
  };
}

export function generateStaticParams() {
  return ALL_PRODUCTS.map((p) => ({ slug: p.slug }));
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;
  const product = ALL_PRODUCTS.find((p) => p.slug === slug);

  if (!product) {
    notFound();
  }

  return <ProductDetailView product={product} />;
}
