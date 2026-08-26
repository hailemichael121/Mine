"use client";

import React from "react";
import { FaCode } from "react-icons/fa";
import ResumeSecCard from "./ResumeSecCard";

const skillCategories = [
  {
    name: "Frontend",
    skills: [
      "React",
      "Next.js",
      "Angular",
      "TypeScript",
      "TailwindCSS",
      "Chakra UI",
    ],
  },
  {
    name: "Backend",
    skills: ["Node.js", "Spring Boot", "Express", "Python", "Java"],
  },
  {
    name: "Tools",
    skills: ["Git", "Docker", "Figma", "Postman", "VS Code"],
  },
];

const ResumeSecSkills: React.FC = () => {
  return (
    <div className="h-full w-full">
      <ResumeSecCard
        title="Technical Skills"
        description={
          <div className="flex flex-col gap-4 mt-3">
            {skillCategories.map((category) => (
              <div key={category.name}>
                <p className="font-semibold text-sm mb-2">{category.name}</p>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 text-xs font-medium rounded-full border border-current opacity-85"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        }
        icon={<FaCode />}
        variant="skills"
      />
    </div>
  );
};

export default ResumeSecSkills;
