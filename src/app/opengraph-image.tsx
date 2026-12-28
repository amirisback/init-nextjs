import { ImageResponse } from "next/og";
import { seoConfig } from "@/lib/seo";

export const alt = `${seoConfig.siteName} — Progressive Web Application`;

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  const description =
    process.env.NEXT_PUBLIC_SITE_DESCRIPTION ||
    `${seoConfig.siteName} — Next.js Application`;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "72px",
        background:
          "linear-gradient(135deg, #09090b 0%, #18181b 55%, #27272a 100%)",
        color: "#fafafa",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "16px",
          fontSize: 28,
          fontWeight: 600,
          color: "#a1a1aa",
          letterSpacing: "0.04em",
        }}
      >
        <div
          style={{
            width: 44,
            height: 44,
            borderRadius: 12,
            background: "#fafafa",
            color: "#09090b",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 26,
            fontWeight: 800,
          }}
        >
          {seoConfig.siteName.charAt(0).toUpperCase()}
        </div>
        <span>{seoConfig.siteName}</span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
        <div
          style={{
            fontSize: 68,
            fontWeight: 800,
            lineHeight: 1.1,
            letterSpacing: "-0.03em",
            maxWidth: "960px",
          }}
        >
          {seoConfig.siteName}
        </div>
        <div
          style={{
            fontSize: 30,
            lineHeight: 1.4,
            color: "#d4d4d8",
            maxWidth: "880px",
          }}
        >
          {description}
        </div>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          fontSize: 22,
          color: "#a1a1aa",
        }}
      >
        <span>{seoConfig.siteUrl}</span>
        <span>Next.js · PWA · SEO Ready</span>
      </div>
    </div>,
    {
      ...size,
    }
  );
}
