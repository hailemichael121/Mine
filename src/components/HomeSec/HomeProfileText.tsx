"use client";

import React from "react";

const HomeProfileText: React.FC = () => {
  return (
    <div className="w-full md:max-w-2xl font-mono text-black dark:text-white text-center md:text-left pt-6 md:pt-12">
      {/* Name Heading with dynamic underline */}
      <h1 className="group relative inline-block text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-4 transition-all duration-300">
        Yihun Shekuri
        <span className="absolute left-0 -bottom-1 h-[3px] w-full md:w-0 bg-black dark:bg-white rounded-full transition-all duration-400 group-hover:w-full" />
      </h1>

      {/* Hero Description */}
      <div className="mt-4 space-y-3 text-sm md:text-base leading-relaxed text-gray-700 dark:text-gray-200">
        <p>
          I work across the entire stack — frontend, backend, mobile apps, AI systems. TypeScript, Python, and PHP when needed.
        </p>
        <p>
          I don&apos;t specialize in one layer. I ship products. Web apps, mobile apps, AI agents, infrastructure — I&apos;ve built and deployed all of it. From database schema design to AI orchestration to App Store deployment, I own the full pipeline.
        </p>
      </div>
    </div>
  );
};

export default HomeProfileText;
