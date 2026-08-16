"use client";

import React, { useState } from "react";
import { FaDownload, FaCheck } from "react-icons/fa";
import { generateResumePdf } from "../../utils/generateResumePdf";
import { useColorMode } from "@/context/ThemeContext";

const HomeResumeBtn: React.FC = () => {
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

  return (
    <button
      type="button"
      onClick={handleDownloadResume}
      disabled={isGenerating}
      className={`w-full md:w-auto px-6 py-3 rounded-full md:rounded-[30%_50px_10px] font-semibold text-base md:text-lg relative overflow-hidden transition-all duration-300 border border-[#F5C542] shadow-[0px_5px_10px_rgba(245,197,66,0.6)] hover:-translate-y-0.5 hover:shadow-[0_0_18px_rgba(245,197,66,0.7)] active:translate-y-0 cursor-pointer flex items-center justify-center gap-2 group ${
        isLight
          ? "bg-white text-[#0B0F1A] hover:bg-gradient-to-r hover:from-[#F5C542] hover:to-[#FFD966]"
          : "bg-[#222222] text-white hover:bg-gradient-to-r hover:from-[#FFD966] hover:to-[#E0B93F] hover:text-[#0B0F1A]"
      }`}
    >
      {isGenerating ? (
        <FaCheck className="text-base" />
      ) : (
        <FaDownload className="text-base transition-transform group-hover:-translate-y-0.5 group-hover:-rotate-12" />
      )}
      <span>{isGenerating ? "Downloaded!" : "Download Resume"}</span>
    </button>
  );
};

export default HomeResumeBtn;
