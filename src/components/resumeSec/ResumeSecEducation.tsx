"use client";

import React from "react";
import { FaGraduationCap } from "react-icons/fa";
import ResumeSecCard from "./ResumeSecCard";

const ResumeSecEducation: React.FC = () => {
  const education = [
    {
      title: "B.Sc. in Software Engineering",
      subtitle: (
        <a
          href="http://www.aastu.edu.et/"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:underline hover:text-teal-400"
        >
          Addis Ababa Science and Technology University
        </a>
      ),
      dateRange: "June 2022 - June 2024",
      description: (
        <div className="flex flex-col gap-1 mt-2">
          <p className="font-medium">Graduated with distinction (CGPA: 3.49)</p>
          <p className="text-xs opacity-75">
            Relevant coursework: Algorithms, Data Structures, Web Development
          </p>
        </div>
      ),
      logoSrc: "/images/education/aastu-logo.webp",
      logoAlt: "AASTU logo",
      logoFade: "left" as const,
    },
    {
      title: "High School Diploma",
      subtitle: "St. Daniel Comboni, Hawassa",
      dateRange: "2016 - 2021",
      description: <p>Completed secondary education with focus on sciences</p>,
      logoSrc: "/images/education/comboni_logo.jpeg",
      logoAlt: "St. Daniel Comboni logo",
      logoFade: "left" as const,
    },
  ];

  return (
    <div className="flex flex-col gap-4 md:gap-6 w-full">
      {education.map((edu, index) => (
        <ResumeSecCard
          key={index}
          title={edu.title}
          subtitle={edu.subtitle}
          dateRange={edu.dateRange}
          description={edu.description}
          icon={<FaGraduationCap />}
          logoSrc={edu.logoSrc}
          logoAlt={edu.logoAlt}
          logoFade={edu.logoFade}
          variant="education"
        />
      ))}
    </div>
  );
};

export default ResumeSecEducation;
