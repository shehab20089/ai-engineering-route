import { useLanguage } from "@/hooks/useLanguage";
import { useTheme } from "@/hooks/useTheme";

const headerButton = "min-h-11 px-3 font-medium underline-offset-4 hover:underline";

export function PageHeader() {
  const { t, lang, switchLanguage } = useLanguage();
  const { isDark, toggleTheme } = useTheme();

  return (
    <header className="flex flex-wrap items-center justify-between gap-x-8 gap-y-1">
      <h1 className="text-3xl sm:text-4xl">{t("header.title")}</h1>
      <div className="-mx-3 flex">
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={t(isDark ? "header.useLight" : "header.useDark")}
          className={headerButton}
        >
          {t(isDark ? "header.light" : "header.dark")}
        </button>
        <button
          type="button"
          lang={lang === "en" ? "ar" : "en"}
          onClick={switchLanguage}
          className={headerButton}
        >
          {t("header.switchLanguage")}
        </button>
      </div>
    </header>
  );
}
