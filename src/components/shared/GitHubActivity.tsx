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
    <div className="w-full bg-white dark:bg-[#222222] text-black dark:text-white rounded-xl shadow-lg p-4 md:p-6 transition-colors duration-200 border border-gray-100 dark:border-gray-800">
      <div className="flex flex-col items-center">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-center justify-between w-full mb-6 gap-4">
          <div className="flex items-center gap-2">
            <FaGithub className="w-6 h-6 text-black dark:text-white" />
            <h2 className="text-xl md:text-2xl font-bold tracking-tight">
              GitHub Activity
            </h2>
          </div>

          <div className="flex items-center gap-2 bg-gray-50 dark:bg-gray-800/60 px-3 py-1.5 rounded-full border border-gray-200 dark:border-gray-700">
            <FaStar className="w-4 h-4 text-amber-500" />
            <span className="text-sm font-semibold">Stars: {starCount}</span>
          </div>
        </div>

        {/* Year Selector */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex rounded-lg border border-gray-200 dark:border-gray-700 p-1 bg-gray-50 dark:bg-gray-900/50">
            {years.map((year) => (
              <button
                key={year}
                type="button"
                onClick={() => handleYearChange(year)}
                className={`px-3 py-1 text-xs md:text-sm font-medium rounded-md transition-all ${
                  selectedYear === year
                    ? "bg-teal-500 text-white shadow-sm"
                    : "text-gray-600 dark:text-gray-300 hover:text-black dark:hover:text-white"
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
