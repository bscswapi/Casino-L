import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  eslint: { ignoreDuringBuilds: true },
  poweredByHeader: false,
  experimental: { serverActions: { bodySizeLimit: "2mb" } },
  // Старые английские адреса → новые немецкие (301, чтобы не терять ссылки)
  async redirects() {
    const types: [string, string][] = [
      ["welcome", "willkommensbonus"],
      ["no-deposit", "ohne-einzahlung"],
      ["free-spins", "freispiele"],
      ["cashback", "cashback"],
      ["reload", "reload-bonus"],
      ["high-roller", "high-roller"],
    ];
    return [
      ...types.map(([from, to]) => ({
        source: "/bonuses",
        has: [{ type: "query" as const, key: "type", value: from }],
        destination: `/boni/${to}`,
        permanent: true,
      })),
      { source: "/bonuses", destination: "/boni", permanent: true },
      { source: "/guides", destination: "/ratgeber", permanent: true },
      { source: "/guides/:slug", destination: "/ratgeber/:slug", permanent: true },
    ];
  },
};

export default nextConfig;
