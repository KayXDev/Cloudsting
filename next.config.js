const { PHASE_DEVELOPMENT_SERVER } = require("next/constants");

module.exports = (phase) => {
  /** @type {import('next').NextConfig} */
  const nextConfig = {
    reactStrictMode: true,
    distDir: phase === PHASE_DEVELOPMENT_SERVER ? ".next-dev" : ".next",
    // Esta web ya no se usa: todas las páginas redirigen a blockmarket.eu.
    // Las rutas /api se mantienen para no romper webhooks (p. ej. Stripe).
    async redirects() {
      return [
        {
          source: "/:path((?!api(?:/|$)).*)",
          destination: "https://blockmarket.eu",
          permanent: true,
        },
      ];
    },
  };

  return nextConfig;
};
