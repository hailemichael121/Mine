"use client";

import React from "react";
import ResumeSecEducation from "../components/resumeSec/ResumeSecEducation";
import ResumeSecHeader from "../components/resumeSec/ResumeSecHeader";
import ResumeSecSkills from "../components/resumeSec/ResumeSecSkills";

const Resume: React.FC = () => {
  return (
    <section className="w-full px-4 sm:px-6 md:px-8 md:pl-28 py-8 md:py-12 max-w-7xl mx-auto overflow-visible">
      <ResumeSecHeader />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-10 lg:gap-16 items-stretch">
        <div className="flex flex-col gap-4 md:gap-6 w-full min-w-0">
          <ResumeSecEducation />
        </div>
        <div className="w-full min-w-0 h-auto lg:h-full">
          <ResumeSecSkills />
        </div>
      </div>
    </section>
  );
};

export default Resume;
