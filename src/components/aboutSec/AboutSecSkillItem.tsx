"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useColorMode } from "@/context/ThemeContext";

interface SkillItemProps {
  imgSrc: string;
  altText: string;
  label: string;
  imgWidth?: string;
  onClick?: () => void;
  href?: string;
}

const AboutSecSkillItem: React.FC<SkillItemProps> = ({
  imgSrc,
  altText,
  label,
  onClick,
  href,
}) => {
  const { colorMode } = useColorMode();
  const [hovered, setHovered] = useState(false);
  const isLight = colorMode === "light";

  const content = (
    <>
      <div className="w-11 h-11 md:w-14 md:h-14 flex-shrink-0 flex items-center justify-center p-2 relative">
        <div className="relative w-6 h-6 md:w-8 md:h-8">
          <Image
            src={imgSrc}
            alt={altText}
            fill
            className={`object-contain transition-all duration-200 ${
              hovered ? "grayscale-0" : "grayscale"
            }`}
          />
        </div>
      </div>

      <span
        className={`text-xs md:text-sm font-semibold tracking-wide whitespace-nowrap overflow-hidden transition-all duration-300 ${
          hovered ? "max-w-[140px] opacity-100 pr-3" : "max-w-0 opacity-0 pr-0"
        }`}
      >
        {label}
      </span>
    </>
  );

  const containerClasses = `inline-flex items-center rounded-full border cursor-pointer select-none transition-all duration-300 ${
    isLight
      ? "border-black/20 bg-white hover:border-black hover:shadow-[0_10px_24px_-16px_rgba(0,0,0,0.5)]"
      : "border-white/20 bg-[#222222] hover:border-white hover:shadow-[0_10px_24px_-16px_rgba(255,255,255,0.4)]"
  } ${hovered ? "scale-105" : "scale-100"}`;

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className={containerClasses}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={containerClasses}
    >
      {content}
    </button>
  );
};

export default AboutSecSkillItem;
