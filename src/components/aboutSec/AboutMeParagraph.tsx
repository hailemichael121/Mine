"use client";

import React from "react";

const AboutMeParagraph: React.FC = () => {
  return (
    <div className="flex flex-col gap-4 text-justify leading-relaxed text-gray-800 dark:text-gray-200 text-sm md:text-base">
      <p>
        I work across the entire stack — frontend, backend, mobile apps, AI
        systems. TypeScript, Python, and PHP when needed.
      </p>
      <p>
        I don&apos;t specialize in one layer. I ship products. Web apps, mobile
        apps, AI agents, infrastructure — I&apos;ve built and deployed all of
        it. From database schema design to AI orchestration to App Store
        deployment, I own the full pipeline.
      </p>
    </div>
  );
};

export default AboutMeParagraph;
