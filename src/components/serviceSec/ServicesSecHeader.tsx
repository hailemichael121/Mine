"use client";

import React from "react";
import { GiPapers } from "react-icons/gi";

const ServicesSecHeader: React.FC = () => {
  return (
    <div className="flex items-center gap-3 mb-6">
      <h2 className="text-3xl md:text-5xl font-bold tracking-tight">My Services</h2>
      <GiPapers className="text-2xl text-teal-400" />
    </div>
  );
};

export default ServicesSecHeader;
