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

  const navBtnClasses = `whitespace-nowrap px-3.5 py-1.5 text-[15px] font-medium rounded-lg bg-transparent hover:text-teal-400 dark:hover:text-teal-300 transition-colors duration-200 cursor-pointer ${
    isDark ? "text-[#D5D5D5]" : "text-black"
  }`;

  return (
    <nav className="flex items-center flex-nowrap gap-1 md:gap-3 pl-4 lg:pl-10">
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

      <button
        type="button"
        className={navBtnClasses}
        onClick={() => scrollToSection("contacts")}
      >
        Contact
      </button>

      <div className="flex-shrink-0 ml-1">
        <ThemeToggle floating={floatingToggle} />
      </div>
    </nav>
  );
};

export default NavMenu;
