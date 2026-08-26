"use client";

import React from "react";

const HomeProfileText: React.FC = () => {
  return (
    <div className="w-full md:max-w-2xl text-black dark:text-white text-center md:text-left pt-6 md:pt-12">
      {/* Name Heading with display font & dynamic underline */}
      <h1 className="group relative inline-block text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-wider uppercase mb-3 transition-all duration-300 font-display">
        Yihun Shekuri
        <span className="absolute left-0 -bottom-1 h-[3px] w-full md:w-0 bg-black dark:bg-white rounded-full transition-all duration-400 group-hover:w-full" />
      </h1>

      {/* Hero Description - bare plain text directly attached below heading */}
      <p className="font-mono text-sm md:text-base text-gray-700 dark:text-gray-200 mt-2 mb-4 leading-relaxed">
        Full-stack developer from Addis Ababa. I create clean &amp; efficient web &amp; mobile apps.
      </p>
    </div>
  );
};

export default HomeProfileText;
