/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  webpack(config) {
    config.module.rules.push({ test: /audio-wordmark\.html$/, type: "asset/source" });
    return config;
  },
  // Send a Location header even when the browser has JavaScript disabled.
  async redirects() {
    const sections = ["about", "experience", "skills", "achievements", "contact"].map(route => ({
      source: "/" + route,
      destination: "/#" + (route === "experience" ? "education" : route),
      permanent: false,
    }));
    return [
      ...sections,
      { source: "/projects/dynamic-train-eta", destination: "/projects", permanent: false },
    ];
  },
  images: {
    // Include actual logo and portrait widths at standard and high pixel densities.
    imageSizes: [16, 24, 30, 32, 48, 60, 64, 96, 128, 240, 256, 384, 480],
  },
};

module.exports = nextConfig;
