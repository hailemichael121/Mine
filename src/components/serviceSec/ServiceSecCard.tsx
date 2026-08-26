"use client";

import React from "react";
import Image from "next/image";
import { useColorMode } from "@/context/ThemeContext";

interface ServiceSecCardProps {
  iconSrc: string;
  altText: string;
  titleText: string;
  serviceText: string;
}

const ServiceSecCard: React.FC<ServiceSecCardProps> = ({
  iconSrc,
  altText,
  serviceText,
  titleText,
}) => {
  const { colorMode } = useColorMode();
  const isLight = colorMode === "light";

  return (
    <div
      className={`rounded-2xl p-6 border text-center transition-all duration-300 hover:-translate-y-1.5 min-w-[280px] max-w-[300px] flex flex-col items-center gap-4 ${
        isLight
          ? "bg-white text-black border-black/15 shadow-[0_22px_40px_-32px_rgba(0,0,0,0.3)] hover:shadow-xl"
          : "bg-[#262626] text-white border-white/15 shadow-[0_22px_40px_-32px_rgba(255,255,255,0.2)] hover:shadow-xl"
      }`}
    >
      <div className="w-16 h-16 rounded-full border border-current/20 p-3 flex items-center justify-center relative">
        <div className="relative w-8 h-8">
          <Image
            src={iconSrc.startsWith("/") ? iconSrc : `/${iconSrc}`}
            alt={altText}
            fill
            className="object-contain grayscale"
          />
        </div>
      </div>
      <h3 className="text-lg font-bold">{titleText}</h3>
      <p className="text-sm opacity-75 leading-relaxed">{serviceText}</p>
    </div>
  );
};

export default ServiceSecCard;
