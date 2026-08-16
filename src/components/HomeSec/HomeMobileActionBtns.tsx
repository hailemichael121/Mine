"use client";

import React, { useState } from "react";
import { FaDownload, FaPhone, FaCheck } from "react-icons/fa";
import { generateResumePdf } from "../../utils/generateResumePdf";
import { useColorMode } from "@/context/ThemeContext";

const HomeMobileActionBtns: React.FC = () => {
  const { colorMode } = useColorMode();
  const isLight = colorMode === "light";
  const [isGenerating, setIsGenerating] = useState(false);

  const handleDownloadResume = () => {
    try {
      setIsGenerating(true);
      generateResumePdf();
      setTimeout(() => {
        setIsGenerating(false);
      }, 1500);
    } catch (error) {
      console.error("Failed to generate resume PDF:", error);
      setIsGenerating(false);
    }
  };

  const scrollToContacts = () => {
    const section = document.getElementById("contacts");
    if (section) section.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="flex items-center justify-center gap-4 mt-6 w-full relative z-10">
      {/* Resume Download */}
      <button
        type="button"
        onClick={handleDownloadResume}
        disabled={isGenerating}
        className={`w-[48%] py-3 px-4 rounded-[50px_30%_20%_50%] font-bold text-sm sm:text-base border border-[#F5C542] shadow-[0px_5px_12px_rgba(245,197,66,0.6)] transition-all duration-400 hover:-translate-y-1 hover:-rotate-2 flex items-center justify-center gap-2 cursor-pointer ${
          isLight
            ? "bg-[#1E2A4A] text-white hover:bg-gradient-to-r hover:from-[#F5C542] hover:to-[#FFD966] hover:text-[#0B0F1A]"
            : "bg-[#F5C542] text-[#0B0F1A] hover:bg-gradient-to-r hover:from-[#FFD966] hover:to-[#E0B93F]"
        }`}
      >
        {isGenerating ? <FaCheck /> : <FaDownload />}
        <span>{isGenerating ? "Ready!" : "Resume"}</span>
      </button>

      {/* Contact Button */}
      <button
        type="button"
        onClick={scrollToContacts}
        className={`w-[48%] py-3 px-4 rounded-[30%_50%_50%_20%] font-bold text-sm sm:text-base border border-[#F5C542] shadow-[0px_5px_12px_rgba(245,197,66,0.6)] transition-all duration-400 hover:-translate-y-1 hover:rotate-2 flex items-center justify-center gap-2 cursor-pointer ${
          isLight
            ? "bg-[#1E2A4A] text-white hover:bg-gradient-to-r hover:from-[#F5C542] hover:to-[#FFD966] hover:text-[#0B0F1A]"
            : "bg-[#F5C542] text-[#0B0F1A] hover:bg-gradient-to-r hover:from-[#FFD966] hover:to-[#E0B93F]"
        }`}
      >
        <FaPhone />
        <span>Contact</span>
      </button>
    </div>
  );
};

export default HomeMobileActionBtns;
