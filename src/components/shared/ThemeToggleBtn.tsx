"use client";

import React from "react";
import { motion, Transition } from "framer-motion";
import { useColorMode } from "@/context/ThemeContext";

type Props = {
  floating: boolean;
};

const ThemeToggle: React.FC<Props> = ({ floating }) => {
  const { colorMode, toggleColorMode } = useColorMode();
  const isDark = colorMode === "dark";

  const springTransition: Transition = {
    type: "spring",
    stiffness: 300,
    damping: 24,
  };

  return (
    <motion.div
      onClick={toggleColorMode}
      className={`cursor-pointer z-[10000] select-none ${
        floating ? "fixed top-6 right-6" : "relative right-2"
      }`}
      layout
      initial={false}
      animate={{ scale: 0.85 }}
      whileTap={{ scale: 0.9 }}
      transition={springTransition}
    >
      <div
        className={`w-[80px] h-[42px] rounded-full flex items-center px-1 overflow-hidden relative transition-colors duration-500 ${
          isDark
            ? "bg-[#0B0E14] shadow-[0_4px_20px_rgba(0,0,0,0.4)]"
            : "bg-[#bbb5b5] shadow-[inset_0_2px_10px_rgba(0,0,0,0.3)]"
        }`}
      >
        {/* Stars in Dark Mode */}
        {isDark && (
          <>
            <span className="absolute top-[10px] left-[20px] w-[2px] h-[2px] bg-white rounded-full animate-pulse" />
            <span className="absolute top-[25px] left-[45px] w-[1.5px] h-[1.5px] bg-white rounded-full animate-pulse delay-300" />
            <span className="absolute top-[15px] left-[55px] w-[2px] h-[2px] bg-white rounded-full animate-pulse delay-700" />
          </>
        )}

        {/* Moving Celestial Orb */}
        <motion.div
          className={`w-[34px] h-[34px] rounded-full relative ${
            isDark
              ? "bg-[radial-gradient(circle_at_30%_30%,#D1D5DB,#A0AEC0)] shadow-[0_0_15px_rgba(255,255,255,0.2)]"
              : "bg-[#F6E05E] shadow-[0_0_20px_#F6E05E]"
          }`}
          animate={{
            x: isDark ? 38 : 0,
            rotate: isDark ? 360 : 0,
          }}
          transition={springTransition}
        >
          {isDark ? (
            <div className="absolute inset-0 rounded-full opacity-60 bg-[radial-gradient(circle_at_30%_30%,#718096_12%,transparent_12.5%),radial-gradient(circle_at_70%_45%,#718096_15%,transparent_15.5%)]" />
          ) : (
            <div className="absolute inset-0 rounded-full blur-[2px] bg-[radial-gradient(circle_at_50%_50%,rgba(237,137,54,0.6)_0%,transparent_70%)]" />
          )}
        </motion.div>
      </div>
    </motion.div>
  );
};

export default ThemeToggle;
