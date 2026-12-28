import type { Metadata } from "next";
import { getProfile } from "@/lib/data";
import { siteUrl } from "@/lib/site-url";
import type { Profile } from "@/types";

export const OG_IMAGE_WIDTH = 2752;
export const OG_IMAGE_HEIGHT = 1536;
export const SITE_LOCALE = "pt_BR";
export const SITE_LANGUAGE = "pt-BR";

export type PageMetadataInput = {
  title: string;
  description: string;
  path: string;
};

export function getDefaultDescription(profile: Profile): string {
  return `Portfólio de ${profile.name}, ${profile.role.toLowerCase()}. Conheça projetos em destaque, stack técnica, formação e formas de contato.`;
}

export function getDefaultSocialImage(profile: Profile) {
  return {
    url: profile.photos.banner,
    width: OG_IMAGE_WIDTH,
    height: OG_IMAGE_HEIGHT,
    alt: `${profile.name} — ${profile.role}`,
  };
}

export function createPageMetadata({ title, description, path }: PageMetadataInput): Metadata {
  const profile = getProfile();
  const fullTitle = `${title} | ${profile.name}`;
  const socialImage = getDefaultSocialImage(profile);

  return {
    title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      type: "website",
      locale: SITE_LOCALE,
      siteName: profile.name,
      url: path,
      title: fullTitle,
      description,
      images: [socialImage],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [
        {
          url: socialImage.url,
          alt: socialImage.alt,
        },
      ],
    },
  };
}

export function getStructuredData() {
  const profile = getProfile();
  const baseUrl = new URL("/", siteUrl).toString();
  const personId = `${baseUrl}#person`;
  const websiteId = `${baseUrl}#website`;
  const [addressLocality, addressRegion] = profile.location.split(",").map((part) => part.trim());
  const sameAs = profile.contacts
    .map((contact) => contact.url)
    .filter((url) => url.startsWith("https://") || url.startsWith("http://"));

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: profile.name,
        jobTitle: profile.role,
        description: profile.slogan,
        url: baseUrl,
        image: new URL(profile.photos.about, siteUrl).toString(),
        sameAs,
        address: {
          "@type": "PostalAddress",
          ...(addressLocality ? { addressLocality } : {}),
          ...(addressRegion ? { addressRegion } : {}),
          addressCountry: "BR",
        },
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: baseUrl,
        name: `${profile.name} | ${profile.role}`,
        description: getDefaultDescription(profile),
        inLanguage: SITE_LANGUAGE,
        author: {
          "@id": personId,
        },
      },
    ],
  };
}

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
