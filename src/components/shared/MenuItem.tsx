"use client";

import React from "react";
import { IconType } from "react-icons";
import { useColorMode } from "@/context/ThemeContext";

interface MenuItemProps {
  isActive: boolean;
  label: string;
  sectionId: string;
  icon: IconType;
  onClick: (sectionId: string) => void;
}

const MenuItem: React.FC<MenuItemProps> = ({
  isActive,
  label,
  sectionId,
  icon: Icon,
  onClick,
}) => {
  const { colorMode } = useColorMode();
  const isLight = colorMode === "light";

  return (
    <div className="relative flex items-center group">
      <button
        type="button"
        aria-label={`Scroll to ${label}`}
        onClick={() => onClick(sectionId)}
        className={`h-10 w-10 flex items-center justify-center bg-transparent border-none transition-all duration-200 cursor-pointer ${
          isActive ? "opacity-100 scale-110" : "opacity-50 hover:opacity-100 hover:scale-105"
        } ${isLight ? "text-black" : "text-white"}`}
      >
        <Icon className={`${isActive ? "text-[22px]" : "text-[22px]"}`} />
      </button>

      {/* Bare label sitting directly on the background with custom display font */}
      <span
        className={`absolute left-full ml-2.5 font-display text-xs md:text-sm font-bold tracking-widest uppercase whitespace-nowrap pointer-events-none transition-opacity duration-200 ${
          isLight ? "text-black" : "text-white"
        } ${
          isActive
            ? "opacity-100"
            : "opacity-0 group-hover:opacity-70"
        }`}
      >
        {label}
      </span>
    </div>
  );
};

export default MenuItem;
