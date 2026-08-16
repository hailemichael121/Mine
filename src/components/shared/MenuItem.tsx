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
    <button
      type="button"
      onClick={() => onClick(sectionId)}
      className={`group h-10 w-10 flex items-center justify-center bg-transparent border-none transition-all duration-200 relative cursor-pointer ${
        isActive ? "opacity-100 scale-110" : "opacity-60 hover:opacity-100"
      } ${isLight ? "text-black" : "text-white"}`}
    >
      <div className="flex items-center justify-center relative w-full h-full">
        {isActive && (
          <span className="absolute -left-12 text-[11px] font-bold tracking-wider uppercase whitespace-nowrap drop-shadow-sm">
            {label}
          </span>
        )}
        <Icon className={`${isActive ? "text-[22px]" : "text-[24px]"} transition-transform group-hover:scale-115`} />
      </div>
    </button>
  );
};

export default MenuItem;
