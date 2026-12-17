import type { Metadata } from "next";

/** Public inbox for editorial, corrections, and newsletter interest. */
export const EDITORIAL_EMAIL = "econography1@gmail.com";
export const SITE_NAME = "Econography";
export const SITE_DESCRIPTION = "Editorial economics and finance analysis.";

function getSiteUrl(): URL | null {
  const value = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!value) return null;

  const url = new URL(value);
  if (url.protocol !== "https:" || url.pathname !== "/" || url.search || url.hash) {
    throw new Error("NEXT_PUBLIC_SITE_URL must be an HTTPS site origin without a path, query, or hash.");
  }

  return url;
}

export const SITE_URL = getSiteUrl();
export const IS_INDEXABLE = process.env.VERCEL_ENV === "production" && SITE_URL !== null;

export function absoluteUrl(pathname: string): string | null {
  return SITE_URL ? new URL(pathname, SITE_URL).toString() : null;
}

export function indexingMetadata(): Pick<Metadata, "robots"> {
  return {
    robots: IS_INDEXABLE
      ? { index: true, follow: true }
      : { index: false, follow: false, noarchive: true },
  };
}

type PageMetadataOptions = {
  title: string;
  description: string;
  pathname: string;
  imagePath?: string;
};

export function createPageMetadata({
  title,
  description,
  pathname,
  imagePath,
}: PageMetadataOptions): Metadata {
  const canonical = absoluteUrl(pathname);
  const image = imagePath ? absoluteUrl(imagePath) : null;

  return {
    title,
    description,
    ...indexingMetadata(),
    ...(canonical ? { alternates: { canonical } } : {}),
    openGraph: {
      title,
      description,
      siteName: SITE_NAME,
      ...(canonical ? { url: canonical } : {}),
      ...(image ? { images: [{ url: image, alt: title }] } : {}),
    },
    twitter: {
      card: image ? "summary_large_image" : "summary",
      title,
      description,
      ...(image ? { images: [image] } : {}),
    },
  };
}
