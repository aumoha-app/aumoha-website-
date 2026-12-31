import type { NextConfig } from "next";
import routes from "./src/routes.json";
const config: NextConfig = {
  transpilePackages: ["@aumoha/ui"],
  trailingSlash: true,
  async rewrites() {
    return routes.map((source) => ({ source, destination: source + "index.html" }));
  },
  poweredByHeader: false,
  productionBrowserSourceMaps: false,
};
export default config;
