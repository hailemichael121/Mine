"use client";

import React from "react";
import { FaPhone } from "react-icons/fa6";
import { useColorMode } from "@/context/ThemeContext";

const HomeContactBtn: React.FC = () => {
  const { colorMode } = useColorMode();
  const isLight = colorMode === "light";

  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId);
    if (section) section.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <button
      type="button"
      onClick={() => scrollToSection("contacts")}
      className={`w-full md:w-auto px-6 py-3 rounded-[20px] md:rounded-[30%_12px_45px] font-semibold text-base md:text-lg relative overflow-hidden transition-all duration-400 border border-[#F5C542] shadow-[0px_5px_10px_rgba(245,197,66,0.6)] hover:-translate-y-1 hover:shadow-[0_0_16px_rgba(245,197,66,0.7)] active:translate-y-0 cursor-pointer flex items-center justify-center gap-3 group ${
        isLight
          ? "bg-[#1E2A4A] text-white hover:bg-gradient-to-r hover:from-[#F5C542] hover:to-[#FFD966] hover:text-[#0B0F1A]"
          : "bg-[#F5C542] text-[#0B0F1A] hover:bg-gradient-to-r hover:from-[#FFD966] hover:to-[#E0B93F]"
      }`}
    >
      <FaPhone className="transition-transform group-hover:translate-x-1 group-hover:rotate-12 text-sm" />
      <span>Contact</span>
    </button>
  );
};

export default HomeContactBtn;
