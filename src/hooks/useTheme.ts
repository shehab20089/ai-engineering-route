import { useEffect, useState } from "react";

import { useMediaQuery } from "./useMediaQuery";

type Theme = "light" | "dark";
const THEME_KEY = "ai-route-theme";

function savedTheme(): Theme | null {
  try {
    const value = localStorage.getItem(THEME_KEY);
    return value === "light" || value === "dark" ? value : null;
  } catch {
    return null;
  }
}

/** Follows the system theme until the visitor picks one. */
export function useTheme() {
  const systemIsDark = useMediaQuery("(prefers-color-scheme: dark)");
  const [chosen, setChosen] = useState<Theme | null>(savedTheme);
  const theme: Theme = chosen ?? (systemIsDark ? "dark" : "light");

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const toggleTheme = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    setChosen(next);
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      // Private windows can refuse storage; the switch still works for this visit.
    }
  };

  return { isDark: theme === "dark", toggleTheme };
}
