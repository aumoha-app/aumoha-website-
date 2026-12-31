import type { MetadataRoute } from "next";
import routes from "../routes.json";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = (
    process.env.NEXT_PUBLIC_SITE_URL || "https://aumoha.com"
  ).replace(/\/+$/, "");

  return routes.map((path) => ({ url: siteUrl + path }));
}
