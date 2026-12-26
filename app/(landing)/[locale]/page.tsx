import LandingPage from "@/components/landing/LandingPage";

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return <LandingPage initialLocale={locale === "ar" ? "ar" : "en"} />;
}
