// src/context/ThemeContext.jsx
import React, { createContext, useContext, useEffect, useState } from "react";

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const getInitial = () => {
    try {
      const stored = localStorage.getItem("theme");
      if (stored) return stored;
      if (typeof window !== "undefined" && window.matchMedia) {
        return window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light";
      }
    } catch (e) {}
    return "light";
  };

  const [theme, setTheme] = useState(getInitial);

  useEffect(() => {
    try {
      localStorage.setItem("theme", theme);
      // optional attribute for other CSS or libraries:
      document.documentElement.setAttribute("data-theme", theme);
      // also keep a small helper class if any non-Tailwind code needs it:
      if (theme === "dark") document.documentElement.classList.add("dark-mode");
      else document.documentElement.classList.remove("dark-mode");
    } catch (e) {}
  }, [theme]);

  const toggleTheme = () => setTheme((t) => (t === "dark" ? "light" : "dark"));

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used inside ThemeProvider");
  return ctx;
};
