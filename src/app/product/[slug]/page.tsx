import React from "react";
import { notFound } from "next/navigation";
import { ALL_PRODUCTS } from "@/lib/data";
import { ProductDetailView } from "@/components/products/ProductDetailView";
import { ProductJsonLd } from "@/components/seo/JsonLd";
import { createPageMetadata } from "@/lib/seo";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = ALL_PRODUCTS.find((p) => p.slug === slug);

  if (!product) {
    return createPageMetadata({
      title: "Dress Not Found",
      description: "The requested handcrafted dress design could not be found.",
      path: `/product/${slug}`,
      index: false,
    });
  }

  const primaryImg =
    product.images?.find((img) => img.isPrimary) || product.images?.[0];

  return createPageMetadata({
    title: product.name,
    description: product.description,
    path: `/product/${product.slug}`,
    images: primaryImg
      ? [{ url: primaryImg.imageUrl, alt: product.name }]
      : undefined,
  });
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

  return (
    <>
      <ProductJsonLd product={product} />
      <ProductDetailView product={product} />
    </>
  );
}
