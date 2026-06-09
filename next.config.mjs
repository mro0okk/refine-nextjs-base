import { dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  // Pin the tracing root to this project (multiple lockfiles exist on the machine).
  outputFileTracingRoot: __dirname,
  // Strict build: do NOT hide lint/type errors (re-enabled per spec Phase 6).
  eslint: { ignoreDuringBuilds: false },
  typescript: { ignoreBuildErrors: false },
};

export default nextConfig;
