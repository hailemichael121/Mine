"use client";

import React from "react";
import { GiPapers } from "react-icons/gi";

const AboutSecHeader: React.FC = () => {
  return (
    <div className="flex items-center gap-3 pb-4">
      <h2 className="text-3xl md:text-5xl font-bold tracking-tight">About Me</h2>
      <GiPapers className="text-2xl text-teal-400" />
    </div>
  );
};

export default AboutSecHeader;
