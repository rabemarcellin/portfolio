"use client";

import { useEffect, useState } from "react";
import AppContext from "@/src/app/context/App/AppContext";
import TextVisibilityProvider from "@/src/app/context/TextVisibility/TextVisibilityProvider";

type Props = {
  children: React.ReactNode;
};

const themeKey = "theme";

const applyTheme = (dark: boolean) => {
  document.documentElement.classList.toggle("dark", dark);
  localStorage.setItem(themeKey, dark ? "dark" : "light");
};

export const AppProvider: React.FC<Props> = ({ children }) => {
  const [isDarkMode, setDarkMode] = useState(true);
  const [navbarHeight, setNavbarHeight] = useState(0);

  const toggleDarkMode = () => {
    setDarkMode((current) => {
      const next = !current;
      applyTheme(next);
      return next;
    });
  };

  useEffect(() => {
    const dark = localStorage.getItem(themeKey) !== "light";
    setDarkMode(dark);
    document.documentElement.classList.toggle("dark", dark);
  }, []);

  const value = {
    navbarHeight,
    setNavbarHeight,
    isDarkMode,
    toggleDarkMode,
  };
  return (
    <AppContext.Provider value={value}>
      <TextVisibilityProvider>
        {children}
      </TextVisibilityProvider>
    </AppContext.Provider>
  );
};
