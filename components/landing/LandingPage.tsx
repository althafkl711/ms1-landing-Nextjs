"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { LandingLocale, Locale, useLandingText } from "./language";
import Journey from "./Journey";
import Sections from "./Sections";
import Footer from "./Footer";

function Header({ switchLanguage }: { switchLanguage: () => void }) {
  const { t, locale } = useLandingText();
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function close(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        menu.current?.focus();
      }
    }
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);

  return (
    <>
      <a className="skip" href="#main">
        {t("Skip to content")}
      </a>
      <header>
        <a className="logo" href="#top" aria-label={t("MS1 Cold Chain Technologies, home")}>
          <Image
            unoptimized
            loading="eager"
            src="/landing/assets/logo-white.svg"
            width="200"
            height="38"
            alt="MS1 Cold Chain Technologies"
          />
        </a>
        <button
          id="lang"
          type="button"
          lang={locale === "ar" ? "en" : "ar"}
          onClick={() => {
            setOpen(false);
            switchLanguage();
          }}
        >
          {locale === "ar" ? "English" : "العربية"}
        </button>
        <button
          ref={menu}
          id="menu"
          type="button"
          aria-expanded={open}
          aria-controls="nav"
          onClick={() => setOpen(!open)}
        >
          {t(open ? "Close" : "Menu")}
        </button>
        <nav
          id="nav"
          className={open ? "open" : undefined}
          aria-label={t("Main")}
          onClick={() => setOpen(false)}
        >
          <a href="#sectors">{t("Sectors")}</a>
          <a href="#services">{t("Services")}</a>
          <a href="#about">{t("Why MS1")}</a>
          <a href="#temperatures">{t("Temperatures")}</a>
          <a href="#process">{t("How we work")}</a>
          <a className="btn" href="#contact">
            {t("Request a visit")}
          </a>
        </nav>
      </header>
    </>
  );
}

export default function LandingPage({ initialLocale }: { initialLocale: Locale }) {
  const [locale, setLocale] = useState(initialLocale);
  const position = useRef<{ section: Element; top: number } | null>(null);

  useLayoutEffect(() => {
    if (location.hash === "#ar") setLocale("ar");
  }, []);

  useLayoutEffect(() => {
    const root = document.documentElement;
    root.lang = locale;
    root.dir = locale === "ar" ? "rtl" : "ltr";
    if (position.current) {
      const { section, top } = position.current;
      window.scrollBy({ top: section.getBoundingClientRect().top - top, behavior: "instant" });
      position.current = null;
    }
    window.dispatchEvent(new Event("languagechanged"));

    // Keep next-intl's locale cookie and the current URL in sync without restarting the films.
    const path = "/" + locale;
    if (location.pathname !== path) {
      document.cookie = `NEXT_LOCALE=${locale}; Path=/; SameSite=Lax`;
      const hash = location.hash === "#ar" ? "" : location.hash;
      history.replaceState(null, "", path + location.search + hash);
    }
  }, [locale]);

  function switchLanguage() {
    // The translated paragraphs change height. Keep the same section in view.
    const section = document
      .elementsFromPoint(innerWidth / 2, innerHeight / 2)
      .map((element) => element.closest("section"))
      .find(Boolean);
    if (section) position.current = { section, top: section.getBoundingClientRect().top };
    setLocale(locale === "ar" ? "en" : "ar");
  }

  return (
    <LandingLocale.Provider value={locale}>
      <Header switchLanguage={switchLanguage} />
      <main id="main">
        <Journey />
        <Sections />
      </main>
      <Footer />
    </LandingLocale.Provider>
  );
}
