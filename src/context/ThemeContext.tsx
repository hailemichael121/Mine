"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

type ColorMode = "light" | "dark";

interface ThemeContextType {
  colorMode: ColorMode;
  toggleColorMode: () => void;
  setColorMode: (mode: ColorMode) => void;
}

const ThemeContext = createContext<ThemeContextType>({
  colorMode: "light",
  toggleColorMode: () => {},
  setColorMode: () => {},
});

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [colorMode, setColorModeState] = useState<ColorMode>("light");

  useEffect(() => {
    // Read saved theme from localStorage or system preference
    const saved = localStorage.getItem("chakra-ui-color-mode") as ColorMode | null;
    if (saved === "dark" || saved === "light") {
      setColorModeState(saved);
      if (saved === "dark") {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, []);

  const setColorMode = (mode: ColorMode) => {
    setColorModeState(mode);
    localStorage.setItem("chakra-ui-color-mode", mode);
    if (mode === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  const toggleColorMode = () => {
    const next = colorMode === "light" ? "dark" : "light";
    setColorMode(next);
  };

  return (
    <ThemeContext.Provider value={{ colorMode, toggleColorMode, setColorMode }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useColorMode = () => useContext(ThemeContext);
export const useTheme = () => useContext(ThemeContext);
