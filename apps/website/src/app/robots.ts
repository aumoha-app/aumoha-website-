import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const isProductionSite = process.env.NEXT_PUBLIC_SITE_ENV === "production";
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://aumoha.com";

  if (!isProductionSite) {
    return {
      rules: {
        userAgent: "*",
        disallow: "/",
      },
    };
  }

  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${siteUrl.replace(/\/+$/, "")}/sitemap.xml`,
  };
}
