import React from "react";
import { notFound } from "next/navigation";
import { ALL_COLLECTIONS, ALL_PRODUCTS } from "@/lib/data";
import { CollectionShowcase } from "@/components/collections/CollectionShowcase";
import { createPageMetadata } from "@/lib/seo";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const collection = ALL_COLLECTIONS.find((c) => c.slug === slug);

  if (!collection) {
    return createPageMetadata({
      title: "Collection Not Found",
      description: "The requested dress collection could not be found.",
      path: `/collections/${slug}`,
      index: false,
    });
  }

  return createPageMetadata({
    title: collection.title,
    description: collection.description,
    path: `/collections/${collection.slug}`,
    images: collection.bannerImageUrl
      ? [{ url: collection.bannerImageUrl, alt: collection.title }]
      : undefined,
  });
}

export function generateStaticParams() {
  return ALL_COLLECTIONS.map((c) => ({ slug: c.slug }));
}

export default async function SingleCollectionPage({ params }: Props) {
  const { slug } = await params;
  const collection = ALL_COLLECTIONS.find((c) => c.slug === slug);

  if (!collection) {
    notFound();
  }

  // Filter dresses that belong to this collection, or include all if matching
  const products = ALL_PRODUCTS.filter(
    (p) => p.collectionId === collection.id || p.collectionName === collection.title
  );

  // Products that strictly belong to this collection
  const collectionProducts = products;

  return (
    <div className="min-h-screen bg-blush-50 pb-20">
      <CollectionShowcase
        collection={collection}
        products={collectionProducts}
      />
    </div>
  );
}
