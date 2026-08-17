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
      className={`px-5 py-2 rounded-[60px] md:rounded-[30%_50px_10px] font-semibold text-xs md:text-sm relative overflow-hidden transition-all duration-300 border border-[#F5C542] shadow-[0px_3px_8px_rgba(245,197,66,0.35)] hover:-translate-y-0.5 hover:shadow-[0_0_14px_rgba(245,197,66,0.6)] active:translate-y-0 cursor-pointer flex items-center justify-center gap-2 group whitespace-nowrap ${
        isLight
          ? "bg-black text-white hover:bg-[#F5C542] hover:text-black"
          : "bg-[#1A1A1A] text-white hover:bg-[#F5C542] hover:text-black"
      }`}
    >
      {isGenerating ? (
        <FaCheck className="text-xs" />
      ) : (
        <FaDownload className="text-xs transition-transform group-hover:-translate-y-0.5" />
      )}
      <span>{isGenerating ? "Downloaded!" : "Download Resume"}</span>
    </button>
  );
};

export default HomeResumeBtn;
