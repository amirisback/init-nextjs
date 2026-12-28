// SEO configuration, metadata templates, and JSON-LD helpers.
// Centralized SEO settings used across the application.

import type { Metadata } from "next";
import type { Locale } from "@/i18n/config";
import { i18n } from "@/i18n/config";

// Base URL for the site — update in .env for production (trailing slashes stripped)
const rawSiteUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
const SITE_URL = rawSiteUrl.replace(/\/+$/, "");
const SITE_NAME = process.env.NEXT_PUBLIC_APP_NAME || "Amir App";
const SITE_KEYWORDS = (process.env.NEXT_PUBLIC_SITE_KEYWORDS || "")
  .split(",")
  .map((keyword) => keyword.trim())
  .filter(Boolean);
const TWITTER_HANDLE = process.env.NEXT_PUBLIC_TWITTER_HANDLE?.trim() || "";
const GOOGLE_SITE_VERIFICATION =
  process.env.GOOGLE_SITE_VERIFICATION?.trim() || "";

export const seoConfig = {
  siteUrl: SITE_URL,
  siteName: SITE_NAME,
  defaultLocale: i18n.defaultLocale,
  locales: i18n.locales,
  defaultKeywords: SITE_KEYWORDS,
  twitterHandle: TWITTER_HANDLE || undefined,
  googleSiteVerification: GOOGLE_SITE_VERIFICATION || undefined,
} as const;

export interface AlternatesResult {
  canonical: string;
}

export interface BreadcrumbItem {
  name: string;
  pathname: string;
}

export interface OgMetadataOptions {
  title: string;
  description: string;
  locale: Locale;
  pathname?: string;
  images?: string[];
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
  section?: string;
  tags?: string[];
}

export interface PageMetadataOptions {
  title: string;
  description: string;
  locale: Locale;
  pathname?: string;
  images?: string[];
  keywords?: string[];
  noIndex?: boolean;
}

export interface ArticleMetadataOptions {
  title: string;
  description: string;
  locale: Locale;
  pathname: string;
  publishedTime: string;
  modifiedTime?: string;
  authors?: string[];
  section?: string;
  tags?: string[];
  images?: string[];
  keywords?: string[];
}

export interface WebsiteJsonLdOptions {
  description?: string;
  searchUrlTemplate?: string;
}

export interface OrganizationJsonLdOptions {
  description?: string;
  logoPath?: string;
  sameAs?: string[];
}

function normalizePathname(pathname: string): string {
  const trimmed = pathname.trim();
  if (!trimmed || trimmed === "/") {
    return "/";
  }
  const withLeadingSlash = trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
  return withLeadingSlash.replace(/\/+$/, "") || "/";
}

function buildAbsoluteUrl(pathname: string): string {
  const normalized = normalizePathname(pathname);
  return `${seoConfig.siteUrl}${normalized === "/" ? "" : normalized}`;
}

function formatOgLocale(locale: Locale): string {
  return locale === "id" ? "id_ID" : "en_US";
}

function formatBcp47Locale(locale: Locale): string {
  return locale === "id" ? "id-ID" : "en-US";
}

const DEFAULT_ICONS: NonNullable<Metadata["icons"]> = {
  icon: [
    { url: "/icon-192x192.png", sizes: "192x192", type: "image/png" },
    { url: "/icon-512x512.png", sizes: "512x512", type: "image/png" },
    { url: "/icon-192x192.svg", sizes: "192x192", type: "image/svg+xml" },
    { url: "/icon-512x512.svg", sizes: "512x512", type: "image/svg+xml" },
  ],
  apple: [{ url: "/icon-192x192.png", sizes: "192x192", type: "image/png" }],
};

/**
 * Safely serialize JSON-LD payload to prevent script breakout XSS.
 * Replaces "<" with its Unicode escape sequence as recommended by Next.js docs.
 */
export function serializeJsonLd(data: Record<string, unknown>): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

/**
 * Generate canonical URL alternates (clean, without trailing slashes).
 */
export function generateAlternates(pathname: string): AlternatesResult {
  return {
    canonical: buildAbsoluteUrl(pathname),
  };
}

/**
 * Generate robots metadata for indexable or non-indexable pages.
 */
export function generateRobotsMetadata({
  noIndex = false,
  noCache = false,
}: {
  noIndex?: boolean;
  noCache?: boolean;
} = {}): NonNullable<Metadata["robots"]> {
  if (noIndex) {
    return {
      index: false,
      follow: false,
      ...(noCache ? { nocache: true } : {}),
      googleBot: {
        index: false,
        follow: false,
        noimageindex: true,
      },
    };
  }

  return {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  };
}

/**
 * Generate Open Graph metadata for a page.
 * Omits `images` when none are provided so Next.js uses the colocated
 * `opengraph-image.tsx` file convention instead of pointing to a missing file.
 */
export function generateOgMetadata({
  title,
  description,
  locale,
  pathname = "",
  images,
  type = "website",
  publishedTime,
  modifiedTime,
  authors,
  section,
  tags,
}: OgMetadataOptions): Metadata["openGraph"] {
  const base = {
    title,
    description,
    siteName: seoConfig.siteName,
    locale: formatOgLocale(locale),
    alternateLocale: seoConfig.locales
      .filter((l) => l !== locale)
      .map(formatOgLocale),
    url: buildAbsoluteUrl(pathname),
    ...(images && images.length > 0 ? { images } : {}),
  };

  if (type === "article") {
    return {
      ...base,
      type: "article",
      ...(publishedTime ? { publishedTime } : {}),
      ...(modifiedTime ? { modifiedTime } : {}),
      ...(authors && authors.length > 0 ? { authors } : {}),
      ...(section ? { section } : {}),
      ...(tags && tags.length > 0 ? { tags } : {}),
    };
  }

  return {
    ...base,
    type: "website",
  };
}

/**
 * Generate Twitter Card metadata.
 * Omits `images` when none are provided so Next.js falls back to the
 * resolved Open Graph image automatically.
 */
export function generateTwitterMetadata({
  title,
  description,
  images,
}: {
  title: string;
  description: string;
  images?: string[];
}): Metadata["twitter"] {
  return {
    card: "summary_large_image",
    title,
    description,
    ...(seoConfig.twitterHandle
      ? {
          site: seoConfig.twitterHandle,
          creator: seoConfig.twitterHandle,
        }
      : {}),
    ...(images && images.length > 0 ? { images } : {}),
  };
}

/**
 * Generate JSON-LD structured data for a WebSite.
 * Only attaches SearchAction when `searchUrlTemplate` is explicitly provided.
 */
export function generateWebsiteJsonLd(
  locale: Locale,
  options: WebsiteJsonLdOptions = {}
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: seoConfig.siteName,
    url: seoConfig.siteUrl,
    inLanguage: formatBcp47Locale(locale),
    ...(options.description ? { description: options.description } : {}),
    ...(options.searchUrlTemplate
      ? {
          potentialAction: {
            "@type": "SearchAction",
            target: {
              "@type": "EntryPoint",
              urlTemplate: options.searchUrlTemplate,
            },
            "query-input": "required name=search_term_string",
          },
        }
      : {}),
  };
}

/**
 * Generate JSON-LD structured data for an Organization.
 * Defaults to the raster PNG logo preferred by Google Search.
 */
export function generateOrganizationJsonLd(
  options: OrganizationJsonLdOptions = {}
): Record<string, unknown> {
  const logoPath = normalizePathname(options.logoPath || "/icon-512x512.png");

  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: seoConfig.siteName,
    url: seoConfig.siteUrl,
    logo: `${seoConfig.siteUrl}${logoPath}`,
    ...(options.description ? { description: options.description } : {}),
    ...(options.sameAs && options.sameAs.length > 0
      ? { sameAs: options.sameAs }
      : {}),
  };
}

/**
 * Generate JSON-LD structured data for BreadcrumbList rich results.
 */
export function generateBreadcrumbJsonLd(
  items: BreadcrumbItem[]
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: buildAbsoluteUrl(item.pathname),
    })),
  };
}

/**
 * Root Layout Metadata Template.
 * Uses Next.js `title.default` and `title.template` so child segments only
 * need to provide their own short title without repeating the site name.
 */
export function createRootMetadata({
  title,
  description,
  locale,
  keywords,
  verification,
}: {
  title: string;
  description: string;
  locale: Locale;
  keywords?: string[];
  verification?: Metadata["verification"];
}): Metadata {
  const resolvedKeywords = keywords ?? [...seoConfig.defaultKeywords];
  const resolvedVerification =
    verification ??
    (seoConfig.googleSiteVerification
      ? { google: seoConfig.googleSiteVerification }
      : undefined);

  return {
    metadataBase: new URL(seoConfig.siteUrl),
    applicationName: seoConfig.siteName,
    title: {
      default: title,
      template: `%s — ${seoConfig.siteName}`,
    },
    description,
    ...(resolvedKeywords.length > 0 ? { keywords: resolvedKeywords } : {}),
    referrer: "origin-when-cross-origin",
    robots: generateRobotsMetadata({ noIndex: false }),
    ...(resolvedVerification ? { verification: resolvedVerification } : {}),
    icons: DEFAULT_ICONS,
    alternates: generateAlternates("/"),
    openGraph: generateOgMetadata({
      title,
      description,
      locale,
      pathname: "/",
    }),
    twitter: generateTwitterMetadata({
      title,
      description,
    }),
    appleWebApp: {
      capable: true,
      statusBarStyle: "default",
      title,
    },
    formatDetection: {
      telephone: false,
      email: false,
      address: false,
    },
  };
}

/**
 * Standard Page Metadata Template (for child routes under RootLayout).
 * Returns a plain `title` so RootLayout's `title.template` formats it once.
 */
export function createPageMetadata({
  title,
  description,
  locale,
  pathname = "",
  images,
  keywords,
  noIndex = false,
}: PageMetadataOptions): Metadata {
  const socialTitle =
    pathname === "" || pathname === "/"
      ? title
      : `${title} — ${seoConfig.siteName}`;

  return {
    title,
    description,
    ...(keywords && keywords.length > 0 ? { keywords } : {}),
    robots: generateRobotsMetadata({ noIndex }),
    alternates: generateAlternates(pathname),
    openGraph: generateOgMetadata({
      title: socialTitle,
      description,
      locale,
      pathname,
      images,
    }),
    twitter: generateTwitterMetadata({
      title: socialTitle,
      description,
      images,
    }),
  };
}

/**
 * Article / Blog Post Metadata Template (`og:type="article"`).
 */
export function createArticleMetadata({
  title,
  description,
  locale,
  pathname,
  publishedTime,
  modifiedTime,
  authors,
  section,
  tags,
  images,
  keywords,
}: ArticleMetadataOptions): Metadata {
  const socialTitle = `${title} — ${seoConfig.siteName}`;

  return {
    title,
    description,
    ...(keywords && keywords.length > 0 ? { keywords } : {}),
    ...(authors && authors.length > 0
      ? { authors: authors.map((name) => ({ name })) }
      : {}),
    robots: generateRobotsMetadata({ noIndex: false }),
    alternates: generateAlternates(pathname),
    openGraph: generateOgMetadata({
      title: socialTitle,
      description,
      locale,
      pathname,
      images,
      type: "article",
      publishedTime,
      modifiedTime,
      authors,
      section,
      tags,
    }),
    twitter: generateTwitterMetadata({
      title: socialTitle,
      description,
      images,
    }),
  };
}

/**
 * Private / Utility Route Metadata Template (auth, dashboard, checkout, demo).
 */
export function createNoIndexMetadata({
  title,
  description,
  locale,
  pathname = "",
}: {
  title: string;
  description: string;
  locale: Locale;
  pathname?: string;
}): Metadata {
  return {
    title,
    description,
    robots: generateRobotsMetadata({ noIndex: true, noCache: true }),
    alternates: generateAlternates(pathname),
    openGraph: generateOgMetadata({
      title: `${title} — ${seoConfig.siteName}`,
      description,
      locale,
      pathname,
    }),
  };
}

/**
 * Generate full standalone SEO metadata for a page.
 * Kept for backward compatibility; prefer `createRootMetadata` in RootLayout
 * and `createPageMetadata` / `createArticleMetadata` / `createNoIndexMetadata` in child routes.
 */
export function generatePageSeo({
  title,
  description,
  locale,
  pathname = "",
  images,
  noIndex = false,
}: Omit<PageMetadataOptions, "keywords">): Metadata {
  const fullTitle =
    pathname === "" || pathname === "/"
      ? title
      : `${title} — ${seoConfig.siteName}`;

  return {
    metadataBase: new URL(seoConfig.siteUrl),
    title: fullTitle,
    description,
    robots: generateRobotsMetadata({ noIndex }),
    icons: DEFAULT_ICONS,
    alternates: generateAlternates(pathname),
    openGraph: generateOgMetadata({
      title: fullTitle,
      description,
      locale,
      pathname,
      images,
    }),
    twitter: generateTwitterMetadata({ title: fullTitle, description, images }),
  };
}
