// import type { NextConfig } from "next";

// const nextConfig: NextConfig = {
//   // Keep it clean and simple – no i18n here, handled by next-intl config
//   reactStrictMode: true
// };

// export default nextConfig;

// next.config.ts
// next.config.ts
import createNextIntlPlugin from 'next-intl/plugin';
import type { NextConfig } from 'next';

const withNextIntl = createNextIntlPlugin('./i18n/request.ts'); // 👈 Add this path

const nextConfig: NextConfig = {
  reactStrictMode: true,
   turbopack: {
    // you can put options here if needed
  }
};

export default withNextIntl(nextConfig);

