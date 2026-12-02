import React from "react";
import { Product } from "@/types";
import { SOCIAL_LINKS } from "@/config/social";
import { buildAbsoluteUrl, getSiteUrl } from "@/lib/seo";
import { isComingSoon } from "@/lib/site-mode";

export const OrganizationJsonLd: React.FC = () => {
  const siteUrl = getSiteUrl();
  const schema = {
    "@context": "https://schema.org",
    "@type": "FashionBrand",
    name: "Ramya Designs",
    alternateName: "Ramya Designs Studio",
    url: siteUrl,
    logo: buildAbsoluteUrl("/logo.png"),
    founder: {
      "@type": "Person",
      name: "Ramya",
      jobTitle: "Founder & Creative Director",
    },
    sameAs: [
      SOCIAL_LINKS.instagram.url,
      SOCIAL_LINKS.facebook.url,
      SOCIAL_LINKS.youtube.url,
      SOCIAL_LINKS.pinterest.url,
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
  const offers = isComingSoon
    ? {
        "@type": "Offer",
        url: buildAbsoluteUrl(`/product/${product.slug}`),
        itemCondition: "https://schema.org/NewCondition",
        availability: "https://schema.org/PreOrder",
        seller: {
          "@type": "Organization",
          name: "Ramya Designs",
        },
      }
    : {
        "@type": "Offer",
        url: buildAbsoluteUrl(`/product/${product.slug}`),
        priceCurrency: "INR",
        price: product.discountedPriceInr || product.basePriceInr,
        itemCondition: "https://schema.org/NewCondition",
        availability:
          (product.stockCount ?? 1) > 0
            ? "https://schema.org/InStock"
            : "https://schema.org/OutOfStock",
        seller: {
          "@type": "Organization",
          name: "Ramya Designs",
        },
      };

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
    offers,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
};
