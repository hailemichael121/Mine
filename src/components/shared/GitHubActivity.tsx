"use client";

import React, { useEffect, useState } from "react";
import GitHubCalendar from "react-github-calendar";
import axios from "axios";
import { FaStar, FaGithub } from "react-icons/fa";
import { useColorMode } from "@/context/ThemeContext";

const GitHubActivity: React.FC = () => {
  const [starCount, setStarCount] = useState(0);
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const { colorMode } = useColorMode();
  const isDark = colorMode === "dark";

  useEffect(() => {
    const fetchGitHubData = async () => {
      try {
        const reposResponse = await axios.get(
          "https://api.github.com/users/hailemichael121/repos",
        );
        const stars = reposResponse.data.reduce(
          (acc: number, repo: { stargazers_count: number }) =>
            acc + repo.stargazers_count,
          0,
        );
        setStarCount(stars);
      } catch (error) {
        console.error("Error fetching GitHub data:", error);
      }
    };

    fetchGitHubData();
  }, []);

  const handleYearChange = (year: number) => {
    setSelectedYear(year);
  };

  const years = Array.from(
    { length: 5 },
    (_, i) => new Date().getFullYear() - i,
  );

  return (
    <div className="w-full bg-transparent text-black dark:text-white p-2 md:p-4 transition-colors duration-200">
      <div className="flex flex-col items-center">
        {/* Header - responsive single-row with irregular stars pill */}
        <div className="flex flex-row items-center justify-between w-full mb-6 gap-2">
          <div className="flex items-center gap-2">
            <FaGithub className="w-5 h-5 md:w-6 md:h-6 text-black dark:text-white" />
            <h2 className="text-lg sm:text-xl md:text-2xl font-bold tracking-tight">
              GitHub Activity
            </h2>
          </div>

          {/* Irregular shaped pill holding GitHub Stars */}
          <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-[20px] md:rounded-[30%_12px_45px] border border-[#F5C542] shadow-[0px_2px_8px_rgba(245,197,66,0.3)] bg-amber-500/10 dark:bg-amber-400/10 whitespace-nowrap">
            <FaStar className="w-3.5 h-3.5 text-amber-500" />
            <span className="text-xs md:text-sm font-semibold">Stars: {starCount}</span>
          </div>
        </div>

        {/* Year Selector */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex rounded-lg p-1 bg-gray-100 dark:bg-gray-800/50">
            {years.map((year) => (
              <button
                key={year}
                type="button"
                onClick={() => handleYearChange(year)}
                className={`px-2.5 sm:px-3 py-1 text-xs md:text-sm font-medium rounded-md transition-all cursor-pointer ${
                  selectedYear === year
                    ? "bg-black text-white dark:bg-white dark:text-black font-semibold"
                    : "text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white"
                }`}
              >
                {year}
              </button>
            ))}
          </div>
        </div>

        {/* Calendar */}
        <div className="w-full overflow-x-auto flex justify-center py-2 no-scrollbar">
          <div className="min-w-fit">
            <GitHubCalendar
              username="hailemichael121"
              year={selectedYear}
              colorScheme={isDark ? "dark" : "light"}
              fontSize={12}
              blockSize={12}
              blockRadius={3}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default GitHubActivity;
