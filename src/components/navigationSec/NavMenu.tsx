"use client";

import React from "react";
import { useRouter } from "next/navigation";
import ThemeToggle from "../shared/ThemeToggleBtn";
import { useColorMode } from "@/context/ThemeContext";

const NavMenu: React.FC<{ floatingToggle: boolean }> = ({ floatingToggle }) => {
  const { colorMode } = useColorMode();
  const router = useRouter();
  const isDark = colorMode === "dark";

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
  };

  const navBtnClasses = `w-[130px] text-[15px] font-medium py-2 px-3 rounded-lg bg-transparent hover:text-teal-400 transition-colors duration-200 text-center cursor-pointer ${
    isDark ? "text-[#D5D5D5]" : "text-black"
  }`;

  return (
    <div className="flex items-center gap-3 pl-8 lg:pl-16">
      <button
        type="button"
        className={navBtnClasses}
        onClick={() => scrollToSection("about")}
      >
        About
      </button>

      <button
        type="button"
        className={navBtnClasses}
        onClick={() => scrollToSection("projects")}
      >
        Projects
      </button>

      <button
        type="button"
        className={navBtnClasses}
        onClick={() => router.push("/blogs/")}
      >
        Featured Writings
      </button>

      <div className="flex items-center gap-2">
        <button
          type="button"
          className={navBtnClasses}
          onClick={() => scrollToSection("contacts")}
        >
          Contact
        </button>

        <ThemeToggle floating={floatingToggle} />
      </div>
    </div>
  );
};

export default NavMenu;
