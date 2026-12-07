import React, { createContext, useEffect, useState } from "react";

type Theme = "light" | "dark";

type ContextValue = {
  theme: Theme;
  toggleTheme: () => void;
};

const ThemeContext = createContext<ContextValue>({
  theme: "dark",
  toggleTheme: () => {},
});

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<Theme>("light");
  const [themeLoaded, setThemeLoaded] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("theme");
      if (saved === "light" || saved === "dark") {
        setTheme(saved);
        setThemeLoaded(true);
        return;
      }
    } catch (e) {
      // Storage may be unavailable in the browser.
    }
    if (window.matchMedia?.("(prefers-color-scheme: dark)").matches) {
      setTheme("dark");
    }
    setThemeLoaded(true);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    if (themeLoaded) {
      try {
        localStorage.setItem("theme", theme);
      } catch (e) {
        // Storage may be unavailable in the browser.
      }
    }
  }, [theme, themeLoaded]);

  const toggleTheme = () => setTheme((t) => (t === "dark" ? "light" : "dark"));

  return <ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>;
};

export default ThemeContext;
