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
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3 md:gap-4">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <FaGraduationCap className="text-2xl md:text-3xl text-teal-400" />
          </motion.div>
          <div>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
              Resume &amp; Education
            </h2>
            <p className="text-xs md:text-sm opacity-75 mt-0.5">
              Academic background, technical stack &amp; production experience
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleDownload}
          disabled={isGenerating}
          className={`flex items-center gap-2 px-4 py-2 text-xs md:text-sm font-semibold rounded-full border transition-all duration-200 cursor-pointer ${
            isLight
              ? "border-black text-black hover:bg-black hover:text-white"
              : "border-white text-white hover:bg-white hover:text-black"
          }`}
        >
          {isGenerating ? <FaCheck /> : <FaDownload />}
          <span>{isGenerating ? "Downloaded!" : "Download CV (PDF)"}</span>
        </button>
      </div>

      <div className="mt-4 md:mt-6 h-[1px] w-full md:w-[70%] bg-current opacity-20" />
    </div>
  );
};

export default ResumeSecHeader;
