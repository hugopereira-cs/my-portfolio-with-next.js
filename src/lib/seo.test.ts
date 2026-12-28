import { describe, expect, it } from "vitest";
import { getProfile } from "@/lib/data";
import {
  createPageMetadata,
  getDefaultDescription,
  getDefaultSocialImage,
  getStructuredData,
  OG_IMAGE_HEIGHT,
  OG_IMAGE_WIDTH,
  SITE_LANGUAGE,
  SITE_LOCALE,
  serializeJsonLd,
} from "@/lib/seo";
import { siteUrl } from "@/lib/site-url";

describe("SEO helpers", () => {
  it("builds complete page metadata with canonical, Open Graph, and Twitter card fields", () => {
    const profile = getProfile();
    const metadata = createPageMetadata({
      title: "Projetos",
      description: "Descrição de teste para a página de projetos.",
      path: "/projects",
    });

    expect(metadata.title).toBe("Projetos");
    expect(metadata.description).toBe("Descrição de teste para a página de projetos.");
    expect(metadata.alternates).toEqual({ canonical: "/projects" });
    expect(metadata.openGraph).toEqual({
      type: "website",
      locale: SITE_LOCALE,
      siteName: profile.name,
      url: "/projects",
      title: `Projetos | ${profile.name}`,
      description: "Descrição de teste para a página de projetos.",
      images: [getDefaultSocialImage(profile)],
    });
    expect(metadata.twitter).toEqual({
      card: "summary_large_image",
      title: `Projetos | ${profile.name}`,
      description: "Descrição de teste para a página de projetos.",
      images: [
        {
          url: profile.photos.banner,
          alt: `${profile.name} — ${profile.role}`,
        },
      ],
    });
    expect(OG_IMAGE_WIDTH).toBe(2752);
    expect(OG_IMAGE_HEIGHT).toBe(1536);
  });

  it("builds valid Person and WebSite JSON-LD structured data from profile", () => {
    const profile = getProfile();
    const data = getStructuredData();
    const baseUrl = new URL("/", siteUrl).toString();
    const [person, website] = data["@graph"];

    expect(data["@context"]).toBe("https://schema.org");
    expect(person).toEqual({
      "@type": "Person",
      "@id": `${baseUrl}#person`,
      name: profile.name,
      jobTitle: profile.role,
      description: profile.slogan,
      url: baseUrl,
      image: new URL(profile.photos.about, siteUrl).toString(),
      sameAs: ["https://www.linkedin.com/in/hugopereiradev", "https://github.com/hugopereira-cs"],
      address: {
        "@type": "PostalAddress",
        addressLocality: "Paraíba do Sul",
        addressRegion: "RJ",
        addressCountry: "BR",
      },
    });
    expect(website).toEqual({
      "@type": "WebSite",
      "@id": `${baseUrl}#website`,
      url: baseUrl,
      name: `${profile.name} | ${profile.role}`,
      description: getDefaultDescription(profile),
      inLanguage: SITE_LANGUAGE,
      author: {
        "@id": `${baseUrl}#person`,
      },
    });
  });

  it("escapes '<' characters when serializing JSON-LD", () => {
    const serialized = serializeJsonLd({ html: "</script><script>alert(1)</script>" });

    expect(serialized).not.toContain("<");
    expect(serialized).toContain("\\u003c/script>");
  });
});
