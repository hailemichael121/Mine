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
      className={`border-none bg-transparent hover:bg-transparent transition-all duration-200 ml-2.5 flex items-center relative cursor-pointer ${
        isActive ? "opacity-100 scale-110" : "opacity-60 hover:opacity-100"
      } ${isLight ? "text-black" : "text-white"}`}
    >
      <div className="flex items-center relative">
        {isActive && (
          <span className="absolute -left-10 md:-left-12 text-[10px] font-semibold whitespace-nowrap">
            {label}
          </span>
        )}
        <Icon className={`${isActive ? "text-[16px] md:text-[20px]" : "text-[18px] md:text-[22px]"}`} />
      </div>
    </button>
  );
};

export default MenuItem;
