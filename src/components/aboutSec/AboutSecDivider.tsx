"use client";

import React from "react";
import { useColorMode } from "@/context/ThemeContext";

const AboutSecDivider: React.FC = () => {
  const { colorMode } = useColorMode();
  const isDark = colorMode === "dark";

  return (
    <div className="relative w-full max-w-2xl py-8 my-4 flex items-center justify-center">
      <div className="w-full h-[2px] bg-[#30F2F2]" />
      <span
        className={`absolute px-6 text-lg md:text-xl font-bold tracking-wide transition-colors ${
          isDark ? "bg-[#222222] text-white" : "bg-white text-black"
        }`}
      >
        My Skills
      </span>
    </div>
  );
};

export default AboutSecDivider;
