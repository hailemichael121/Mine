"use client";

import React from "react";
import { FaRegLightbulb, FaLightbulb } from "react-icons/fa";
import { motion } from "framer-motion";
import { useColorMode } from "@/context/ThemeContext";

interface ColorModeSwitchProps {
  isFloating: boolean;
}

const ColorModeSwitch: React.FC<ColorModeSwitchProps> = ({ isFloating }) => {
  const { toggleColorMode, colorMode } = useColorMode();
  const isDark = colorMode === "dark";

  const activeColor = "#f1c008";
  const warmGlow = "rgba(241, 192, 8, 0.7)";
  const inactiveColor = "#262626";

  return (
    <div
      className={`fixed top-0 z-[10000] flex items-start transition-all duration-700 ease-[cubic-bezier(0.4,0,0.2,1)] ${
        isFloating
          ? "left-5"
          : "left-5 md:left-[32%] lg:left-[38%] xl:left-[40%]"
      }`}
    >
      <button
        type="button"
        onClick={toggleColorMode}
        className="flex flex-col items-center justify-start min-h-[240px] w-[120px] bg-transparent border-0 outline-none cursor-pointer group"
      >
        {/* Wire & Socket */}
        <div className="flex flex-col items-center">
          <div
            className="w-[1.5px] h-[70px] transition-colors duration-300"
            style={{
              backgroundColor: isDark ? activeColor : inactiveColor,
              opacity: 0.6,
            }}
          />
          <div
            className="w-[30px] h-[14px] rounded-b-[10px] rounded-t-[4px] border -mt-[1px] transition-colors duration-300"
            style={{
              borderColor: isDark ? activeColor : inactiveColor,
              backgroundColor: isDark ? "#1A1608" : "#F7F7F7",
            }}
          />
        </div>

        {/* Bulb */}
        <div className="relative -mt-[2px]">
          {isDark ? (
            <motion.div className="flex items-center justify-center relative">
              <div
                className="absolute w-[70px] h-[70px] rounded-full blur-[10px]"
                style={{
                  background: `radial-gradient(circle, ${warmGlow} 0%, transparent 70%)`,
                }}
              />
              <FaLightbulb
                className="rotate-180"
                style={{
                  filter: `drop-shadow(0 0 15px ${warmGlow})`,
                  color: activeColor,
                }}
                size={48}
              />
            </motion.div>
          ) : (
            <FaRegLightbulb
              className="rotate-180"
              style={{ color: inactiveColor }}
              size={48}
            />
          )}
        </div>

        {/* Ambient Light Cone */}
        <motion.div
          className="absolute top-[95px] left-1/2 -translate-x-1/2 pointer-events-none blur-[20px]"
          style={{
            clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)",
            background: `linear-gradient(to bottom, ${activeColor}99, transparent)`,
          }}
          initial={false}
          animate={{
            opacity: isDark ? (isFloating ? 0.6 : 0) : 0,
            width: isFloating ? "180px" : "480px",
            height: isFloating ? "160px" : "200px",
          }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        />
      </button>
    </div>
  );
};

export default ColorModeSwitch;
