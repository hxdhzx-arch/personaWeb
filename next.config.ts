import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // PGlite ships a wasm/fs payload and must run as a real Node module, not be
  // bundled. (Dev-only local DB; production will use a Neon driver instead.)
  serverExternalPackages: ["@electric-sql/pglite"],
};

export default nextConfig;
