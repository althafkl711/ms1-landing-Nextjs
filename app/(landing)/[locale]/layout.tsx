import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./landing.css";

export const metadata: Metadata = {
  title: "MS1 Cold Chain Technologies",
  description:
    "Smart refrigeration. Stronger logistics. Integrated cold chain services across Saudi Arabia — reefer servicing, truck bodies, chillers, and cold stores.",
  icons: { icon: "/landing/assets/submark-navy.svg" },
};

// Keep the supplied global styles and fonts isolated from the existing admin layout.
export default async function LandingLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <html
      lang={locale}
      dir={locale === "ar" ? "rtl" : "ltr"}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        {/* Reserve the scroll scenes before the browser resolves a deep link like #contact. */}
        <script>{`if (!matchMedia('(prefers-reduced-motion: reduce)').matches) document.documentElement.classList.add('is3d');`}</script>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>{children}</body>
    </html>
  );
}
