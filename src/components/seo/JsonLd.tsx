import React from "react";
import { Product } from "@/types";

export const OrganizationJsonLd: React.FC = () => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FashionBrand",
    name: "Ramya Designs",
    alternateName: "Ramya Boutique",
    url: "https://ramyadesigns.com",
    logo: "https://ramyadesigns.com/logo.png",
    founder: {
      "@type": "Person",
      name: "Ramya",
      jobTitle: "Founder & Creative Director",
    },
    sameAs: [
      "https://www.instagram.com/ramyadesigns_7?cplk=ZnM1czhub2x2ZW9u",
      "https://www.facebook.com/share/1kbkGgDq1E/",
      "https://youtube.com/@ramyadesigns.7?si=D_0GvdqF1telGqpd",
      "https://pin.it/2iaa196Wi",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+91-92145-17402",
      contactType: "customer service",
      areaServed: "IN",
      availableLanguage: ["English", "Hindi"],
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: "Studio 4, Heritage Arts Enclave, Rampart Row, Kala Ghoda, Fort",
      addressLocality: "Mumbai",
      addressRegion: "Maharashtra",
      postalCode: "400001",
      addressCountry: "IN",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
};

export const ProductJsonLd: React.FC<{ product: Product }> = ({ product }) => {
  const primaryImg = product.images?.find((img) => img.isPrimary) || product.images?.[0];
  const schema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: primaryImg?.imageUrl || product.secondaryImageUrl,
    description: product.description,
    brand: {
      "@type": "Brand",
      name: "Ramya Designs",
    },
    offers: {
      "@type": "Offer",
      url: `https://ramyadesigns.com/dresses/${product.slug}`,
      priceCurrency: "INR",
      price: product.basePriceInr,
      itemCondition: "https://schema.org/NewCondition",
      availability:
        (product.stockCount ?? 1) > 0
          ? "https://schema.org/InStock"
          : "https://schema.org/OutOfStock",
      seller: {
        "@type": "Organization",
        name: "Ramya Designs",
      },
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
};
