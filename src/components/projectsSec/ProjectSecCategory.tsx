"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiChevronDown } from "react-icons/fi";
import { useColorMode } from "@/context/ThemeContext";

interface Props {
  onCategoryChange: (category: string) => void;
  activeCategory: string;
  projectCounts: {
    all: number;
    web: number;
    mobile: number;
    others: number;
  };
}

const ProjectSecCategory: React.FC<Props> = ({
  onCategoryChange,
  activeCategory,
  projectCounts,
}) => {
  const { colorMode } = useColorMode();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const isLight = colorMode === "light";

  const isOthersActive = activeCategory === "Others" || activeCategory === "Machine Learning" || activeCategory === "ML";

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const otherOptions = [
    { name: "Others", count: projectCounts.others },
  ];

  return (
    <div className="w-full mb-8 flex justify-center px-2">
      {/* Side-by-side tabs: Web, Mobile, and Others dropdown with chevron */}
      <div className="inline-flex items-center gap-2 sm:gap-3 p-1.5 rounded-full border border-gray-200 dark:border-gray-800 bg-gray-50/70 dark:bg-[#1A1A1A]/70 backdrop-blur-sm shadow-sm relative">
        {/* 1. Web Pill */}
        <motion.button
          type="button"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => {
            onCategoryChange("Web");
            setDropdownOpen(false);
          }}
          className={`relative px-4 sm:px-5 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
            activeCategory === "Web"
              ? isLight
                ? "bg-black text-white shadow-sm"
                : "bg-white text-black shadow-sm"
              : "text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white"
          }`}
        >
          <span>Web</span>
          <span
            className={`px-1.5 py-0.2 text-[10px] sm:text-xs rounded-full font-mono ${
              activeCategory === "Web"
                ? isLight
                  ? "bg-white text-black"
                  : "bg-black text-white"
                : "bg-current/10"
            }`}
          >
            {projectCounts.web}
          </span>
        </motion.button>

        {/* 2. Mobile Pill */}
        <motion.button
          type="button"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => {
            onCategoryChange("Mobile");
            setDropdownOpen(false);
          }}
          className={`relative px-4 sm:px-5 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
            activeCategory === "Mobile"
              ? isLight
                ? "bg-black text-white shadow-sm"
                : "bg-white text-black shadow-sm"
              : "text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white"
          }`}
        >
          <span>Mobile</span>
          <span
            className={`px-1.5 py-0.2 text-[10px] sm:text-xs rounded-full font-mono ${
              activeCategory === "Mobile"
                ? isLight
                  ? "bg-white text-black"
                  : "bg-black text-white"
                : "bg-current/10"
            }`}
          >
            {projectCounts.mobile}
          </span>
        </motion.button>

        {/* 3. Others with Chevron Dropdown */}
        <div ref={dropdownRef} className="relative">
          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className={`relative px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
              isOthersActive
                ? isLight
                  ? "bg-black text-white shadow-sm"
                  : "bg-white text-black shadow-sm"
                : "text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white"
            }`}
          >
            <span>Others</span>
            <span
              className={`px-1.5 py-0.2 text-[10px] sm:text-xs rounded-full font-mono ${
                isOthersActive
                  ? isLight
                    ? "bg-white text-black"
                    : "bg-black text-white"
                  : "bg-current/10"
              }`}
            >
              {projectCounts.others}
            </span>
            <FiChevronDown
              className={`text-xs sm:text-sm transition-transform duration-200 ${
                dropdownOpen ? "rotate-180" : "rotate-0"
              }`}
            />
          </motion.button>

          {/* Dropdown Menu */}
          <AnimatePresence>
            {dropdownOpen && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.95 }}
                transition={{ duration: 0.15 }}
                className={`absolute right-0 top-full mt-2 z-50 min-w-[160px] rounded-2xl border p-1.5 shadow-xl ${
                  isLight
                    ? "bg-white border-gray-200 text-black shadow-gray-200/50"
                    : "bg-[#1A1A1A] border-gray-800 text-white shadow-black/50"
                }`}
              >
                {otherOptions.map((opt) => (
                  <button
                    key={opt.name}
                    type="button"
                    onClick={() => {
                      onCategoryChange(opt.name);
                      setDropdownOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                      activeCategory === opt.name
                        ? isLight
                          ? "bg-black text-white font-bold"
                          : "bg-white text-black font-bold"
                        : "hover:bg-gray-100 dark:hover:bg-gray-800"
                    }`}
                  >
                    <span>{opt.name}</span>
                    <span className="text-xs opacity-75 font-mono">{opt.count}</span>
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default ProjectSecCategory;
