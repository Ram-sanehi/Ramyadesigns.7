import type { Metadata } from "next";

export const SITE_NAME = "Ramya Designs Studio";
export const DEFAULT_SITE_URL = "https://ramyadesigns.com";
export const DEFAULT_OG_IMAGE =
  "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=1200&q=85";

function isPrivateOrLocalHost(hostname: string): boolean {
  const host = hostname.toLowerCase();
  if (
    host === "localhost" ||
    host === "127.0.0.1" ||
    host === "::1" ||
    host === "[::1]" ||
    host === "0.0.0.0" ||
    host.endsWith(".local")
  ) {
    return true;
  }
  if (host.startsWith("10.") || host.startsWith("192.168.")) {
    return true;
  }
  const match172 = /^172\.(\d+)\./.exec(host);
  if (match172) {
    const secondOctet = Number(match172[1]);
    if (secondOctet >= 16 && secondOctet <= 31) {
      return true;
    }
  }
  return false;
}

/**
 * Resolves the canonical public base URL from NEXT_PUBLIC_SITE_URL.
 * Prevents trailing slashes and blocks accidental local/LAN URLs
 * such as http://10.4.3.118:3000 or http://localhost:3000 in metadata.
 */
export function getSiteUrl(): string {
  const raw = (process.env.NEXT_PUBLIC_SITE_URL || "").trim().replace(/\/+$/, "");
  if (!raw) return DEFAULT_SITE_URL;

  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      return DEFAULT_SITE_URL;
    }
    if (isPrivateOrLocalHost(parsed.hostname)) {
      return DEFAULT_SITE_URL;
    }
    return parsed.origin;
  } catch {
    return DEFAULT_SITE_URL;
  }
}

export function buildAbsoluteUrl(path: string = "/"): string {
  const baseUrl = getSiteUrl();
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return normalizedPath === "/" ? `${baseUrl}/` : `${baseUrl}${normalizedPath}`;
}

export interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
  index?: boolean;
  images?: Array<{
    url: string;
    width?: number;
    height?: number;
    alt?: string;
  }>;
}

export function createPageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
  index = true,
  images,
}: PageMetadataOptions): Metadata {
  const canonicalUrl = buildAbsoluteUrl(path);
  const fullTitle = absoluteTitle || title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`;
  const ogImages =
    images && images.length > 0
      ? images
      : [
          {
            url: DEFAULT_OG_IMAGE,
            width: 1200,
            height: 630,
            alt: SITE_NAME,
          },
        ];

  return {
    title: { absolute: fullTitle },
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: canonicalUrl,
      siteName: SITE_NAME,
      title: fullTitle,
      description,
      images: ogImages,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: ogImages.map((img) => img.url),
    },
    robots: index
      ? { index: true, follow: true }
      : { index: false, follow: false },
  };
}
