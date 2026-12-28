import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import type { ReactNode } from "react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { getProfile } from "@/lib/data";
import {
  getDefaultDescription,
  getDefaultSocialImage,
  getStructuredData,
  SITE_LOCALE,
  serializeJsonLd,
} from "@/lib/seo";
import { siteUrl } from "@/lib/site-url";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/geist-latin.woff2",
  variable: "--font-geist-sans",
  weight: "100 900",
  display: "swap",
});

const geistMono = localFont({
  src: "./fonts/geist-mono-latin.woff2",
  variable: "--font-geist-mono",
  weight: "100 900",
  display: "swap",
});

const sourceSerif4 = localFont({
  src: "./fonts/source-serif-4-latin.woff2",
  variable: "--font-source-serif-4",
  weight: "400 700",
  display: "swap",
});

const PROFILE = getProfile();
const DEFAULT_TITLE = `${PROFILE.name} | ${PROFILE.role}`;
const DEFAULT_DESCRIPTION = getDefaultDescription(PROFILE);
const SOCIAL_IMAGE = getDefaultSocialImage(PROFILE);
const STRUCTURED_DATA_JSON = serializeJsonLd(getStructuredData());

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: DEFAULT_TITLE,
    template: `%s | ${PROFILE.name}`,
  },
  description: DEFAULT_DESCRIPTION,
  alternates: {
    canonical: "/",
  },
  authors: [{ name: PROFILE.name, url: siteUrl }],
  creator: PROFILE.name,
  openGraph: {
    type: "website",
    locale: SITE_LOCALE,
    url: "/",
    siteName: PROFILE.name,
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [
      {
        url: SOCIAL_IMAGE.url,
        alt: SOCIAL_IMAGE.alt,
      },
    ],
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="pt-BR"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${sourceSerif4.variable} h-full antialiased`}
    >
      <body className={`${geistSans.className} min-h-full flex flex-col`}>
        <script
          type="application/ld+json"
          // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD structured data is serialized with "<" escaped as \u003c
          dangerouslySetInnerHTML={{ __html: STRUCTURED_DATA_JSON }}
        />
        <Script id="theme-script" strategy="beforeInteractive">
          {`try{var s=localStorage.getItem("theme");var p=window.matchMedia("(prefers-color-scheme: dark)").matches;if(s==="dark"||(!s&&p)){document.documentElement.classList.add("dark");document.documentElement.style.colorScheme="dark";}else{document.documentElement.classList.remove("dark");document.documentElement.style.colorScheme="light";}}catch(e){}`}
        </Script>
        <Header />
        {children}
        <Footer />
        {process.env.VERCEL === "1" ? <Analytics /> : null}
      </body>
    </html>
  );
}
