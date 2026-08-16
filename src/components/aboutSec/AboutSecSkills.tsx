"use client";

import React from "react";
import AboutSecSkillItem from "./AboutSecSkillItem";
import { skillData } from "./skillData";
import { useColorMode } from "@/context/ThemeContext";

const AboutSecSkills: React.FC = () => {
  const { colorMode } = useColorMode();
  const isLight = colorMode === "light";

  const handleSkillClick = (category?: string) => {
    if (!category) return;
    window.dispatchEvent(
      new CustomEvent("skillCategorySelect", { detail: { category } }),
    );
  };

  return (
    <div className="relative py-4 md:py-8 overflow-hidden w-full">
      <div className="relative max-w-5xl mx-auto px-4 md:px-0">
        {/* Gradient Fade Edges */}
        <div
          className={`absolute left-0 top-0 bottom-0 w-12 md:w-20 pointer-events-none z-10 bg-gradient-to-r ${
            isLight ? "from-white to-transparent" : "from-[#222222] to-transparent"
          }`}
        />
        <div
          className={`absolute right-0 top-0 bottom-0 w-12 md:w-20 pointer-events-none z-10 bg-gradient-to-l ${
            isLight ? "from-white to-transparent" : "from-[#222222] to-transparent"
          }`}
        />

        {/* Marquee Scroller */}
        <div className="overflow-hidden w-full py-2">
          <div className="inline-flex gap-3 md:gap-5 items-center animate-[marquee_30s_linear_infinite] hover:[animation-play-state:paused] whitespace-nowrap min-w-max">
            {[...skillData, ...skillData].map((skill, index) => (
              <AboutSecSkillItem
                key={`${skill.label}-${index}`}
                imgSrc={skill.imgSrc}
                altText={skill.altText}
                label={skill.label}
                onClick={() => handleSkillClick(skill.projectCategory)}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Decorative Bottom Line */}
      <div className="mt-8 h-[1px] w-full max-w-4xl mx-auto bg-current opacity-10" />

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
};

export default AboutSecSkills;
