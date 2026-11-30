import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Kundenvorschau rebami: statische Seite aus public/rebami/index.html unter /rebami ausliefern
  rewrites() {
    return [{ source: "/rebami", destination: "/rebami/index.html" }];
  },
};

export default nextConfig;
