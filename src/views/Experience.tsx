"use client";

import React from "react";
import Image from "next/image";
import { FaBriefcase } from "react-icons/fa";
import { useColorMode } from "@/context/ThemeContext";

type ExperienceItem = {
  title: string;
  company: string;
  companyUrl?: string;
  dateRange: string;
  location?: string;
  description?: string;
  logo: string;
  logoDark?: string;
  logoAlt: string;
};

const experiences: ExperienceItem[] = [
  {
    title: "Full Stack Engineer",
    company: "Snapwre",
    companyUrl: "http://snapwre.com/",
    dateRange: "April 2026 – Present",
    location: "Addis Ababa, Ethiopia",
    logo: "/images/experience/snapwre.svg",
    logoDark: "/images/experience/snapwre-inverted.svg",
    logoAlt: "Snapwre logo",
  },
  {
    title: "IT Trainee",
    company: "Bank of Abyssinia",
    companyUrl: "https://www.bankofabyssinia.com/",
    dateRange: "July 2025 – July 2026",
    location: "Addis Ababa, Ethiopia",
    logo: "/images/experience/abyssinia-logo.png",
    logoAlt: "Bank of Abyssinia logo",
  },
  {
    title: "JavaScript/Go Backend Developer",
    company: "TapToSign (via Upwork)",
    companyUrl: "https://taptosign.com",
    dateRange: "March 2024 – May 2024",
    location: "Remote",
    description:
      "Maintained backend services for e-signature platform, implemented and optimized PDF processing features with Go, and collaborated with remote team on feature development.",
    logo: "/images/experience/tapToSignLogo.png",
    logoAlt: "TapToSign logo",
  },
  {
    title: "Front-end Developer Intern",
    company: "Addissystems",
    companyUrl: "https://www.addissystems.et/",
    dateRange: "May 2024 – November 2025",
    location: "Addis Ababa, Ethiopia",
    description:
      "Collaborated with cross-functional teams (designers, product managers, backend developers) to create responsive web interfaces using React and optimize overall user experience.",
    logo: "/images/experience/addis_system_logo.svg",
    logoAlt: "Addissystems logo",
  },
];

const Experience: React.FC = () => {
  const { colorMode } = useColorMode();
  const isDark = colorMode === "dark";

  return (
    <section
      id="experience-section"
      className="w-full px-5 md:px-8 lg:px-16 py-10 md:py-16 max-w-7xl mx-auto"
    >
      <div className="max-w-6xl mx-auto pl-0 md:pl-28">
        {/* Header */}
        <div className="flex items-center gap-4 mb-10">
          <FaBriefcase className="text-2xl md:text-3xl text-teal-400 flex-shrink-0" />
          <div>
            <h2 className="text-2xl md:text-4xl font-bold tracking-tight">
              Work Experience
            </h2>
            <p className="text-sm md:text-base opacity-75 mt-1">
              Roles and contributions across industry and freelance work
            </p>
          </div>
        </div>

        {/* Experience Cards List */}
        <div className="flex flex-col divide-y divide-gray-200 dark:divide-gray-800">
          {experiences.map((exp) => {
            const logoSrc = isDark && exp.logoDark ? exp.logoDark : exp.logo;

            return (
              <div
                key={`${exp.title}-${exp.company}`}
                className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 md:gap-8 py-6 md:py-8"
              >
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg md:text-xl font-bold mb-1">
                    {exp.title}
                  </h3>
                  <div className="font-semibold text-sm md:text-base mb-1">
                    {exp.companyUrl ? (
                      <a
                        href={exp.companyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:underline hover:text-teal-400 transition-colors"
                      >
                        {exp.company}
                      </a>
                    ) : (
                      exp.company
                    )}
                  </div>
                  <p className="text-xs md:text-sm opacity-70 mb-2">
                    {exp.dateRange}
                    {exp.location ? ` · ${exp.location}` : ""}
                  </p>
                  {exp.description && (
                    <p className="text-sm opacity-85 leading-relaxed max-w-2xl mt-2">
                      {exp.description}
                    </p>
                  )}
                </div>

                <div className="flex-shrink-0 self-start md:self-center ml-0 md:ml-4">
                  {exp.companyUrl ? (
                    <a
                      href={exp.companyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${exp.company} website`}
                      className="block relative h-10 md:h-12 w-36 md:w-48 hover:opacity-80 transition-opacity"
                    >
                      <Image
                        src={logoSrc}
                        alt={exp.logoAlt}
                        fill
                        className="object-contain object-left md:object-right"
                      />
                    </a>
                  ) : (
                    <div className="relative h-10 md:h-12 w-36 md:w-48">
                      <Image
                        src={logoSrc}
                        alt={exp.logoAlt}
                        fill
                        className="object-contain object-left md:object-right"
                      />
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Experience;
