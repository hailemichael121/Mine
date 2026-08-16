"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { FiFilter, FiChevronDown } from "react-icons/fi";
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
  const isLight = colorMode === "light";

  const categories = [
    { name: "Web", count: projectCounts.web },
    { name: "Mobile", count: projectCounts.mobile },
    { name: "Others", count: projectCounts.others },
  ].filter((category) => category.count > 0);

  return (
    <div className="w-full mb-8">
      {/* Mobile Dropdown */}
      <div className="md:hidden flex justify-center relative">
        <button
          type="button"
          onClick={() => setDropdownOpen(!dropdownOpen)}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-full border text-sm font-semibold shadow-md transition-colors ${
            isLight
              ? "bg-white text-black border-black/20"
              : "bg-[#222222] text-white border-white/20"
          }`}
        >
          <FiFilter className="text-base" />
          <span>{activeCategory}</span>
          <span className="ml-1.5 px-2 py-0.5 text-xs rounded-full border border-current">
            {categories.find((cat) => cat.name === activeCategory)?.count || 0}
          </span>
          <FiChevronDown
            className={`text-base transition-transform ${
              dropdownOpen ? "rotate-180" : "rotate-0"
            }`}
          />
        </button>

        {dropdownOpen && (
          <div
            className={`absolute top-12 z-50 min-w-[200px] rounded-2xl border p-2 shadow-2xl animate-in zoom-in-95 duration-150 ${
              isLight
                ? "bg-white border-gray-200 text-black"
                : "bg-[#1A1A1A] border-gray-800 text-white"
            }`}
          >
            {categories.map((category) => (
              <button
                key={category.name}
                type="button"
                onClick={() => {
                  onCategoryChange(category.name);
                  setDropdownOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-sm font-medium transition-colors ${
                  activeCategory === category.name
                    ? "bg-gray-100 dark:bg-gray-800 font-bold"
                    : "hover:bg-gray-50 dark:hover:bg-gray-900"
                }`}
              >
                <span>{category.name}</span>
                <span
                  className={`px-2 py-0.5 text-xs rounded-full border ${
                    activeCategory === category.name
                      ? "bg-black text-white dark:bg-white dark:text-black border-transparent"
                      : "border-current"
                  }`}
                >
                  {category.count}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Desktop Horizontal Pills */}
      <div className="hidden md:flex flex-wrap items-center justify-center gap-3 px-4">
        {categories.map((category) => {
          const isActive = activeCategory === category.name;
          return (
            <motion.div
              key={category.name}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
            >
              <button
                type="button"
                onClick={() => onCategoryChange(category.name)}
                className={`relative px-5 py-2 rounded-full border text-sm font-semibold transition-all duration-200 flex items-center gap-2 cursor-pointer ${
                  isActive
                    ? isLight
                      ? "bg-black text-white border-black shadow-md"
                      : "bg-white text-black border-white shadow-md"
                    : isLight
                    ? "bg-transparent text-black border-black/30 hover:border-black"
                    : "bg-transparent text-white border-white/30 hover:border-white"
                }`}
              >
                <span>{category.name}</span>
                <span
                  className={`px-2 py-0.5 text-xs rounded-full border font-mono ${
                    isActive
                      ? isLight
                        ? "bg-white text-black border-transparent"
                        : "bg-[#222222] text-white border-transparent"
                      : "border-current"
                  }`}
                >
                  {category.count}
                </span>

                {isActive && (
                  <span
                    className={`absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3/5 h-[3px] rounded-full ${
                      isLight ? "bg-black" : "bg-white"
                    }`}
                  />
                )}
              </button>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default ProjectSecCategory;
