import { createContext, useContext } from "react";
import arabic from "./arabic.json";

export type Locale = "en" | "ar";
export const LandingLocale = createContext<Locale>("en");
const translations: Record<string, string> = arabic;

export function useLandingText() {
  const locale = useContext(LandingLocale);
  const t = (text: string) => (locale === "ar" ? (translations[text] ?? text) : text);
  const greeting =
    locale === "ar"
      ? "مرحبًا MS1، أحتاج إلى مساعدة في وحدة التبريد."
      : "Hello MS1, I need help with my reefer unit.";
  const whatsapp = "https://wa.me/966570309983?text=" + encodeURIComponent(greeting);
  return { t, locale, whatsapp };
}
