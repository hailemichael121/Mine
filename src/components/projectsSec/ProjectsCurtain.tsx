"use client";

import React, { useState, useRef, useEffect } from "react";
import { FiChevronDown } from "react-icons/fi";
import { motion } from "framer-motion";
import Projects from "../../views/Projects";
import { useColorMode } from "@/context/ThemeContext";

const ProjectsCurtain: React.FC = () => {
  const { colorMode } = useColorMode();
  const [isExpanded, setIsExpanded] = useState(false);
  const [mounted, setMounted] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const [visibleHeight, setVisibleHeight] = useState(320);
  const isDark = colorMode === "dark";

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (containerRef.current) {
      const firstCard = containerRef.current.querySelector(".project-card");
      if (firstCard) {
        const cardHeight = firstCard.clientHeight;
        setVisibleHeight(cardHeight * 1.1);
      }
    }
  }, []);

  return (
    <div className="relative overflow-hidden w-full">
      <div
        ref={containerRef}
        style={{
          height: isExpanded ? "auto" : `${visibleHeight}px`,
          overflow: "hidden",
        }}
      >
        <Projects />
      </div>

      {!isExpanded && (
        <div
          className={`absolute inset-0 pointer-events-none opacity-90 bg-gradient-to-b ${
            isDark
              ? "from-transparent via-[#222222]/50 to-[#222222]"
              : "from-transparent via-white/50 to-white"
          }`}
        />
      )}

      <div className="flex justify-center mt-4">
        {mounted ? (
          <motion.div
            animate={{ y: [0, 5, 0] }}
            transition={{
              repeat: Infinity,
              duration: 1.5,
              ease: "easeInOut",
            }}
            className="cursor-pointer p-2"
            onClick={() => setIsExpanded(!isExpanded)}
          >
            <FiChevronDown
              className={`w-10 h-10 transition-transform duration-300 ${
                isExpanded ? "rotate-180" : "rotate-0"
              } ${isDark ? "text-white" : "text-gray-700"}`}
            />
          </motion.div>
        ) : (
          <button
            type="button"
            aria-label="Expand projects"
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-2 cursor-pointer"
          >
            <FiChevronDown
              className={`w-10 h-10 ${
                isExpanded ? "rotate-180" : "rotate-0"
              } ${isDark ? "text-white" : "text-gray-700"}`}
            />
          </button>
        )}
      </div>
    </div>
  );
};

export default ProjectsCurtain;
