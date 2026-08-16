"use client";

import React from "react";
import { IoIosSwitch } from "react-icons/io";
import { useColorMode } from "@/context/ThemeContext";

const MobileColorModeSwitch: React.FC = () => {
  const { toggleColorMode } = useColorMode();

  return (
    <div className="fixed top-10 right-20 z-[1000] pr-[10px] flex items-center justify-center">
      <button
        type="button"
        aria-label="Toggle color mode"
        onClick={toggleColorMode}
        className="p-2 rounded-lg bg-transparent hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors focus:outline-none"
      >
        <IoIosSwitch size={30} className="text-black dark:text-white" />
      </button>
    </div>
  );
};

export default MobileColorModeSwitch;
