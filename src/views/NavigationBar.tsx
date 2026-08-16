"use client";

import React, { useState, useEffect } from "react";
import ColorModeSwitch from "../components/shared/ColorModeSwitch";
import NavLogoSection from "../components/navigationSec/NavLogoSection";
import NavMenu from "../components/navigationSec/NavMenu";
import SideMenu from "../components/shared/SideMenu";
import ThemeToggle from "../components/shared/ThemeToggleBtn";

const NavigationBar: React.FC = () => {
  const [floatingToggle, setFloatingToggle] = useState(false);

  useEffect(() => {
    const onScroll = () => setFloatingToggle(window.scrollY > 80);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="relative w-full z-[1000] px-4 md:px-10 pt-4 md:pt-8 pb-2 mb-1 flex items-center justify-between bg-transparent">
      {/* Mobile Nav View */}
      <div className="flex md:hidden items-center justify-between w-full">
        <NavLogoSection />
        <div className="flex items-center gap-2">
          <ThemeToggle floating={floatingToggle} />
          <SideMenu />
        </div>
      </div>

      {/* Desktop Nav View */}
      <div className="hidden md:flex items-center justify-between w-full">
        <ColorModeSwitch isFloating={floatingToggle} />
        <div className="flex items-center justify-between w-full ml-5 lg:ml-24">
          <NavLogoSection />
          <NavMenu floatingToggle={floatingToggle} />
        </div>
      </div>
    </header>
  );
};

export default NavigationBar;
