import { describe, it, expect } from "vitest";
import {
  seoConfig,
  serializeJsonLd,
  generateAlternates,
  generateOgMetadata,
  generateTwitterMetadata,
  generateWebsiteJsonLd,
  generateOrganizationJsonLd,
  generateBreadcrumbJsonLd,
  generateRobotsMetadata,
  createRootMetadata,
  createPageMetadata,
  createArticleMetadata,
  createNoIndexMetadata,
  generatePageSeo,
} from "../seo";

describe("SEO Helpers & Metadata Templates", () => {
  it("should have clean base URL without trailing slash", () => {
    expect(seoConfig.siteUrl.endsWith("/")).toBe(false);
  });

  it("should escape '<' in JSON-LD serialization to prevent XSS", () => {
    const serialized = serializeJsonLd({
      "@type": "Organization",
      name: "</script><script>alert(1)</script>",
    });
    expect(serialized).not.toContain("<");
    expect(serialized).toContain("\\u003c/script>");
  });

  it("should generate canonical URLs properly without double or trailing slashes", () => {
    expect(generateAlternates("/").canonical).toBe(seoConfig.siteUrl);
    expect(generateAlternates("/about/").canonical).toBe(
      `${seoConfig.siteUrl}/about`
    );
    expect(generateAlternates("contact").canonical).toBe(
      `${seoConfig.siteUrl}/contact`
    );
  });

  it("should generate Open Graph metadata and omit images when unset", () => {
    const og = generateOgMetadata({
      title: "Test Page",
      description: "Test Description",
      locale: "id",
      pathname: "/test",
    });

    expect(og?.title).toBe("Test Page");
    expect(og?.description).toBe("Test Description");
    expect(og?.locale).toBe("id_ID");
    expect(og?.url).toBe(`${seoConfig.siteUrl}/test`);
    expect("images" in (og ?? {})).toBe(false);
  });

  it("should include explicit Open Graph and Twitter images when provided", () => {
    const customImages = [`${seoConfig.siteUrl}/custom-banner.png`];
    const og = generateOgMetadata({
      title: "Banner Page",
      description: "Custom image",
      locale: "en",
      pathname: "/banner",
      images: customImages,
    });
    expect(og?.images).toEqual(customImages);

    const twitter = generateTwitterMetadata({
      title: "Banner Page",
      description: "Custom image",
      images: customImages,
    });
    expect(twitter?.images).toEqual(customImages);
  });

  it("should generate Twitter metadata accurately and omit images when unset", () => {
    const twitter = generateTwitterMetadata({
      title: "Twitter Title",
      description: "Twitter Description",
    });

    if (twitter && "card" in twitter) {
      expect(twitter.card).toBe("summary_large_image");
      expect(twitter.title).toBe("Twitter Title");
      expect("images" in twitter).toBe(false);
    } else {
      throw new Error("Expected twitter card metadata to be defined");
    }
  });

  it("should generate valid JSON-LD objects for WebSite, Organization, and BreadcrumbList", () => {
    const websiteJsonLd = generateWebsiteJsonLd("id", {
      description: "Starter app",
    });
    expect(websiteJsonLd["@type"]).toBe("WebSite");
    expect(websiteJsonLd.inLanguage).toBe("id-ID");
    expect(websiteJsonLd.potentialAction).toBeUndefined();

    const websiteWithSearch = generateWebsiteJsonLd("en", {
      searchUrlTemplate: `${seoConfig.siteUrl}/search?q={search_term_string}`,
    });
    expect(websiteWithSearch.potentialAction).toBeDefined();

    const orgJsonLd = generateOrganizationJsonLd();
    expect(orgJsonLd["@type"]).toBe("Organization");
    expect(orgJsonLd.name).toBe(seoConfig.siteName);
    expect(orgJsonLd.logo).toBe(`${seoConfig.siteUrl}/icon-512x512.png`);

    const breadcrumbJsonLd = generateBreadcrumbJsonLd([
      { name: "Home", pathname: "/" },
      { name: "Blog", pathname: "/blog" },
    ]);
    expect(breadcrumbJsonLd["@type"]).toBe("BreadcrumbList");
    const items = breadcrumbJsonLd.itemListElement as Array<{
      position: number;
      name: string;
      item: string;
    }>;
    expect(items).toHaveLength(2);
    expect(items[0]?.position).toBe(1);
    expect(items[1]?.item).toBe(`${seoConfig.siteUrl}/blog`);
  });

  it("should generate indexable and noIndex robots metadata with googleBot rules", () => {
    const indexable = generateRobotsMetadata();
    expect(indexable).toMatchObject({
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    });

    const hidden = generateRobotsMetadata({ noIndex: true, noCache: true });
    expect(hidden).toMatchObject({
      index: false,
      follow: false,
      nocache: true,
      googleBot: {
        index: false,
        follow: false,
        noimageindex: true,
      },
    });
  });

  it("should build root, page, article, and noIndex metadata templates cleanly", () => {
    const root = createRootMetadata({
      title: "Amir App",
      description: "Root desc",
      locale: "id",
      keywords: ["nextjs", "pwa"],
      verification: { google: "abc123" },
    });
    expect(root.title).toEqual({
      default: "Amir App",
      template: `%s — ${seoConfig.siteName}`,
    });
    expect(root.verification).toEqual({ google: "abc123" });
    expect(root.keywords).toEqual(["nextjs", "pwa"]);

    const page = createPageMetadata({
      title: "Tentang",
      description: "Halaman tentang",
      locale: "id",
      pathname: "/about",
    });
    expect(page.title).toBe("Tentang");
    expect(page.alternates?.canonical).toBe(`${seoConfig.siteUrl}/about`);

    const article = createArticleMetadata({
      title: "Panduan SEO",
      description: "Artikel SEO",
      locale: "id",
      pathname: "/blog/seo",
      publishedTime: "2026-12-29T00:00:00.000Z",
      authors: ["Amir"],
      section: "Engineering",
      tags: ["seo", "nextjs"],
    });
    expect(article.openGraph).toMatchObject({
      type: "article",
      publishedTime: "2026-12-29T00:00:00.000Z",
      section: "Engineering",
      tags: ["seo", "nextjs"],
    });

    const noIndex = createNoIndexMetadata({
      title: "Dashboard",
      description: "Private dashboard",
      locale: "en",
      pathname: "/dashboard",
    });
    expect(noIndex.robots).toMatchObject({
      index: false,
      follow: false,
      nocache: true,
    });
  });

  it("should keep generatePageSeo backward compatible", () => {
    const metadata = generatePageSeo({
      title: "Dashboard",
      description: "User dashboard",
      locale: "en",
      pathname: "/dashboard",
    });

    expect(metadata.title).toBe(`Dashboard — ${seoConfig.siteName}`);
    expect(metadata.description).toBe("User dashboard");
    expect(metadata.metadataBase).toBeInstanceOf(URL);
  });
});
