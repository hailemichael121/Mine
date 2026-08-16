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

      {/* Active and Hover Label badge on the RIGHT of the icon - 100% visible and uncluttered */}
      <span
        className={`absolute left-full ml-3 px-2.5 py-1 rounded-md text-[11px] font-bold tracking-wider uppercase whitespace-nowrap pointer-events-none transition-all duration-200 shadow-md ${
          isActive
            ? "opacity-100 translate-x-0 bg-black text-white dark:bg-white dark:text-black"
            : "opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 bg-gray-900 text-white dark:bg-gray-100 dark:text-black"
        }`}
      >
        {label}
      </span>
    </div>
  );
};

export default MenuItem;
