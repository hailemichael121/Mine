"use client";

import React from "react";
import { useColorMode } from "@/context/ThemeContext";

const HomeProfileText: React.FC = () => {
  const { colorMode } = useColorMode();
  const isDark = colorMode === "dark";

  return (
    <div className="w-[90%] md:w-[70%] mx-auto font-mono text-center md:text-left pt-6 md:pt-[70px] relative">
      <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-2 relative inline-block transition-all duration-300 group">
        <span>Yihun Shekuri</span>
        <span
          className={`absolute left-0 bottom-1 h-[3px] rounded transition-all duration-300 w-full md:w-0 group-hover:w-full ${
            isDark ? "bg-white" : "bg-black"
          }`}
        />
      </h1>
      <p className="text-sm md:text-base mt-4 text-gray-700 dark:text-gray-300 font-sans leading-relaxed">
        Full-stack developer from Addis Ababa. I create clean &amp; efficient web &amp; mobile apps.
      </p>
    </div>
  );
};

export default HomeProfileText;
