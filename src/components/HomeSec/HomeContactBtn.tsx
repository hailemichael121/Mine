"use client";

import React from "react";
import { FaPhone } from "react-icons/fa6";

const HomeContactBtn: React.FC = () => {
  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId);
    if (section) section.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <button
      type="button"
      onClick={() => scrollToSection("contacts")}
      className="px-5 py-2 rounded-[20px] md:rounded-[30%_12px_45px] font-bold text-xs md:text-sm relative overflow-hidden transition-all duration-300 border border-[#F5C542] shadow-[0px_3px_8px_rgba(245,197,66,0.35)] hover:-translate-y-0.5 hover:shadow-[0_0_14px_rgba(245,197,66,0.6)] active:translate-y-0 cursor-pointer flex items-center justify-center gap-2 group whitespace-nowrap bg-[#F5C542] text-black hover:bg-[#E0B93F]"
    >
      <FaPhone className="transition-transform group-hover:rotate-12 text-xs" />
      <span>Contact</span>
    </button>
  );
};

export default HomeContactBtn;
