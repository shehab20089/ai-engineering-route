import { useEffect } from "react";
import { useTranslation } from "react-i18next";

import { LANG_KEY } from "@/localization/i18n";

export type Lang = "en" | "ar";

const DATE_LOCALES: Record<Lang, string> = { en: "en-GB", ar: "ar-EG-u-nu-latn" };
const UNIT_LOCALES: Record<Lang, string> = { en: "en-US", ar: "ar-EG-u-nu-latn" };

/** Current language with helpers for bilingual content, durations and dates. */
export function useLanguage() {
  const { t, i18n } = useTranslation();
  const lang: Lang = i18n.language === "ar" ? "ar" : "en";

  const pick = (text: Record<Lang, string>) => text[lang];

  const unit = (value: number, name: "hour" | "minute") =>
    new Intl.NumberFormat(UNIT_LOCALES[lang], {
      style: "unit",
      unit: name,
      unitDisplay: lang === "ar" ? "long" : "short",
    }).format(value);

  const formatMinutes = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const rest = minutes % 60;
    if (hours === 0) return unit(rest, "minute");
    if (rest === 0) return unit(hours, "hour");
    return lang === "ar"
      ? `${unit(hours, "hour")} و${unit(rest, "minute")}`
      : `${unit(hours, "hour")} ${unit(rest, "minute")}`;
  };

  const formatDate = (date: Date) =>
    new Intl.DateTimeFormat(DATE_LOCALES[lang], { day: "numeric", month: "long", year: "numeric" }).format(
      date,
    );

  const switchLanguage = () => {
    const next: Lang = lang === "en" ? "ar" : "en";
    void i18n.changeLanguage(next);
    try {
      localStorage.setItem(LANG_KEY, next);
    } catch {
      // Private windows can refuse storage; the switch still works for this visit.
    }
  };

  return {
    t,
    lang,
    isRtl: lang === "ar",
    pick,
    formatMinutes,
    formatHours: (m: number) => unit(Math.round(m / 60), "hour"),
    formatDate,
    switchLanguage,
  };
}

/** Keeps <html lang dir> and the page title in step with the language. */
export function useDocumentLanguage() {
  const { t, lang, isRtl } = useLanguage();
  const title = t("header.title");
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = isRtl ? "rtl" : "ltr";
    document.title = title;
  }, [lang, isRtl, title]);
}
