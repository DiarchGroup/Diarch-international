import type { Metadata } from "next";

export const SITE_URL = "https://www.diarchinternational.com";
export const SITE_NAME = "Diarch International";

/**
 * Builds page metadata with canonical + Open Graph + Twitter Card tags applied
 * consistently, so every route shares the same social-preview behaviour.
 */
export function pageMetadata({
  title,
  description,
  path,
  image = "/heroAbout.jpg",
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
}): Metadata {
  const url = `${SITE_URL}${path}`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      images: [{ url: image }],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}
