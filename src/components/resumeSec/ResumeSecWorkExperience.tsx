"use client";

import React from "react";
import { FiCheckCircle } from "react-icons/fi";
import { FaBriefcase } from "react-icons/fa";
import ResumeSecCard from "./ResumeSecCard";

const ResumeSecWorkExperience: React.FC = () => {
  const experiences = [
    {
      title: "Full Stack Engineer",
      subtitle: (
        <a
          href="http://snapwre.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:underline hover:text-teal-400"
        >
          Snapwre
        </a>
      ),
      dateRange: "April 2026 – Present",
      description: (
        <div className="flex flex-col gap-2 mt-2">
          <div className="flex items-start gap-2">
            <FiCheckCircle className="text-teal-400 mt-1 flex-shrink-0" />
            <p>Architecting full-stack web and mobile application features.</p>
          </div>
          <div className="flex items-start gap-2">
            <FiCheckCircle className="text-teal-400 mt-1 flex-shrink-0" />
            <p>Building scalable backend APIs and secure cloud persistence.</p>
          </div>
        </div>
      ),
    },
    {
      title: "JavaScript/Go Backend Developer",
      subtitle: (
        <a
          href="https://taptosign.com"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:underline hover:text-teal-400"
        >
          TapToSign (via Upwork)
        </a>
      ),
      dateRange: "March 2024 - May 2024",
      description: (
        <div className="flex flex-col gap-2 mt-2">
          <div className="flex items-start gap-2">
            <FiCheckCircle className="text-teal-400 mt-1 flex-shrink-0" />
            <p>Maintained backend services for e-signature platform.</p>
          </div>
          <div className="flex items-start gap-2">
            <FiCheckCircle className="text-teal-400 mt-1 flex-shrink-0" />
            <p>Implemented and Optimized PDF processing features with Go.</p>
          </div>
        </div>
      ),
    },
  ];

  return (
    <div className="flex flex-col gap-4 w-full">
      {experiences.map((exp, index) => (
        <ResumeSecCard
          key={index}
          title={exp.title}
          subtitle={exp.subtitle}
          dateRange={exp.dateRange}
          description={exp.description}
          icon={<FaBriefcase />}
          variant="work"
        />
      ))}
    </div>
  );
};

export default ResumeSecWorkExperience;
