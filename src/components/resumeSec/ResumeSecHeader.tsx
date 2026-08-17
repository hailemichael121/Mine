"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaGraduationCap, FaDownload, FaCheck } from "react-icons/fa";
import { generateResumePdf } from "../../utils/generateResumePdf";
import { useColorMode } from "@/context/ThemeContext";

const ResumeSecHeader: React.FC = () => {
  const { colorMode } = useColorMode();
  const isLight = colorMode === "light";
  const [isGenerating, setIsGenerating] = useState(false);

  const handleDownload = () => {
    try {
      setIsGenerating(true);
      generateResumePdf();
      setTimeout(() => setIsGenerating(false), 1500);
    } catch (e) {
      console.error(e);
      setIsGenerating(false);
    }
  };

  return (
    <div className="mb-6 md:mb-10 w-full">
      {/* Header & Download button strictly aligned in a clean responsive row */}
      <div className="flex flex-row items-center justify-between gap-3 w-full">
        <div className="flex items-center gap-2.5 sm:gap-3 md:gap-4 min-w-0">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex-shrink-0"
          >
            <FaGraduationCap className="text-xl sm:text-2xl md:text-3xl text-teal-400" />
          </motion.div>
          <div className="min-w-0">
            <h2 className="text-lg sm:text-2xl md:text-3xl font-bold tracking-tight truncate">
              Resume &amp; Education
            </h2>
            <p className="text-[11px] sm:text-xs md:text-sm opacity-75 mt-0.5 hidden sm:block">
              Academic background, technical stack &amp; production experience
            </p>
          </div>
        </div>

        {/* Irregular Shaped Responsive Download Button */}
        <button
          type="button"
          onClick={handleDownload}
          disabled={isGenerating}
          className={`flex-shrink-0 flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-semibold rounded-[20px] md:rounded-[30%_50px_10px] border border-[#F5C542] shadow-[0px_2px_8px_rgba(245,197,66,0.3)] hover:-translate-y-0.5 hover:shadow-[0_0_14px_rgba(245,197,66,0.6)] transition-all duration-200 cursor-pointer whitespace-nowrap ${
            isLight
              ? "bg-black text-white hover:bg-[#F5C542] hover:text-black"
              : "bg-[#1A1A1A] text-white hover:bg-[#F5C542] hover:text-black"
          }`}
        >
          {isGenerating ? <FaCheck className="text-xs" /> : <FaDownload className="text-xs" />}
          <span className="hidden sm:inline">{isGenerating ? "Downloaded!" : "Download CV (PDF)"}</span>
          <span className="sm:hidden">{isGenerating ? "Ready" : "CV"}</span>
        </button>
      </div>

      <div className="mt-3 md:mt-6 h-[1px] w-full md:w-[70%] bg-current opacity-20" />
    </div>
  );
};

export default ResumeSecHeader;
