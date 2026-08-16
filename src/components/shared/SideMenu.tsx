"use client";

import React, { useState, useEffect } from "react";
import { CiMenuFries } from "react-icons/ci";
import { AiOutlineClose } from "react-icons/ai";
import { menuItems } from "./MenuItemsArray";
import MenuItem from "./MenuItem";

const SideMenu: React.FC = () => {
  const [activeSection, setActiveSection] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
      setActiveSection(sectionId);
      setIsOpen(false);
    }
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.5 },
    );

    // Observe only specific sections
    const sections = document.querySelectorAll("div[id]");
    sections.forEach((section) => {
      observer.observe(section);
    });

    return () => {
      sections.forEach((section) => observer.unobserve(section));
    };
  }, []);

  return (
    <>
      {/* Desktop Fixed Side Navigation with generous spacing centered from left edge */}
      <div className="hidden md:flex flex-col gap-4 fixed top-[210px] left-[48px] lg:left-[56px] z-[9999] pb-[100px]">
        {menuItems.map((item) => (
          <MenuItem
            key={item.id}
            isActive={activeSection === item.id}
            label={item.label}
            sectionId={item.id}
            icon={item.icon}
            onClick={scrollToSection}
          />
        ))}
      </div>

      {/* Mobile Floating Menu Button */}
      <div className="md:hidden">
        <button
          type="button"
          aria-label="Open Menu"
          onClick={() => setIsOpen(true)}
          className="fixed bottom-8 right-6 z-[99999] w-12 h-12 rounded-full bg-white dark:bg-[#1A1A1A] text-black dark:text-white flex items-center justify-center shadow-lg border border-gray-200 dark:border-gray-800 focus:outline-none"
        >
          <CiMenuFries className="text-xl" />
        </button>

        {/* Mobile Backdrop & Drawer */}
        {isOpen && (
          <div className="fixed inset-0 z-[100000] flex">
            <div
              className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
              onClick={() => setIsOpen(false)}
            />
            <div className="relative w-[80%] max-w-[280px] bg-white dark:bg-[#1A1A1A] text-black dark:text-white h-full shadow-2xl rounded-r-2xl z-10 flex flex-col p-6 animate-in slide-in-from-left duration-300">
              <div className="flex items-center justify-between border-b border-gray-200 dark:border-gray-800 pb-4">
                <span className="font-bold text-lg">Navigation</span>
                <button
                  type="button"
                  aria-label="Close Menu"
                  onClick={() => setIsOpen(false)}
                  className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
                >
                  <AiOutlineClose className="text-lg" />
                </button>
              </div>
              <div className="flex flex-col gap-6 mt-8">
                {menuItems.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`flex items-center gap-3 p-2 rounded-lg cursor-pointer transition-colors ${
                      activeSection === item.id
                        ? "bg-gray-100 dark:bg-gray-800 font-bold"
                        : "opacity-75 hover:opacity-100"
                    }`}
                  >
                    <item.icon className="text-xl" />
                    <span>{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default SideMenu;
