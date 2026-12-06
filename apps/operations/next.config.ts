import type { NextConfig } from "next";
const config: NextConfig = {
  transpilePackages: ["@aumoha/ui"],
  poweredByHeader: false,
  productionBrowserSourceMaps: false,
};
export default config;
