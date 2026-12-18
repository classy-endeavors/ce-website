import type { Metadata } from "next";
import { absoluteUrl, getSiteUrl } from "./site-url";

export const SITE_NAME = "Classy Endeavors";
export const DEFAULT_OG_IMAGE = "/og";
export const OG_WIDTH = 1200;
export const OG_HEIGHT = 630;

/** True only for the production deployment. Preview and local dev stay out of the index. */
export function isProductionHost(): boolean {
  if (process.env.VERCEL_ENV) {
    return process.env.VERCEL_ENV === "production";
  }
  return process.env.NODE_ENV === "production";
}

const NOINDEX: Metadata["robots"] = {
  index: false,
  follow: false,
  googleBot: { index: false, follow: false },
};

type BuildPageMetadataInput = {
  title: string;
  description: string;
  path?: string;
  ogImage?: string;
  noIndex?: boolean;
  type?: "website" | "article";
};

export function buildPageMetadata({
  title,
  description,
  path = "/",
  ogImage,
  noIndex = false,
  type = "website",
}: BuildPageMetadataInput): Metadata {
  const url = absoluteUrl(path);
  const imagePath = ogImage ?? DEFAULT_OG_IMAGE;
  const imageUrl = imagePath.startsWith("http") ? imagePath : absoluteUrl(imagePath);

  return {
    metadataBase: new URL(getSiteUrl()),
    title,
    description,
    alternates: { canonical: url },
    robots: noIndex
      ? NOINDEX
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
    openGraph: {
      type,
      url,
      title,
      description,
      siteName: SITE_NAME,
      locale: "en_US",
      images: [{ url: imageUrl, width: OG_WIDTH, height: OG_HEIGHT, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
  };
}

export function buildNoIndexMetadata(title: string, description: string): Metadata {
  return buildPageMetadata({ title, description, noIndex: true });
}
