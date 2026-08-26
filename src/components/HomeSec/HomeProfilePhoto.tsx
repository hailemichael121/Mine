"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  FaGithub,
  FaInstagram,
  FaLinkedin,
  FaTelegram,
  FaExpandAlt,
  FaDownload,
} from "react-icons/fa";
import { FaShareNodes, FaXTwitter, FaXmark } from "react-icons/fa6";
import { useColorMode } from "@/context/ThemeContext";

const HomeProfilePhoto: React.FC = () => {
  const { colorMode } = useColorMode();
  const isDark = colorMode === "dark";

  const [isExpandOpen, setIsExpandOpen] = useState(false);
  const [isShareOpen, setIsShareOpen] = useState(false);
  const [hovered, setHovered] = useState(false);

  const profileImg = "/images/ProfilePicture.png";

  const shareText = encodeURIComponent("Check out my portfolio!");
  const shareOptions = [
    {
      icon: FaXTwitter,
      label: "X / Twitter",
      url: `https://twitter.com/intent/tweet?text=${shareText}`,
    },
    {
      icon: FaLinkedin,
      label: "LinkedIn",
      url: `https://www.linkedin.com/sharing/share-offsite/`,
    },
    {
      icon: FaTelegram,
      label: "Telegram",
      url: `https://t.me/share/url?text=${shareText}`,
    },
  ];

  const socialOptions = [
    { icon: FaGithub, url: "https://github.com/Hailemichael121", label: "GitHub" },
    { icon: FaInstagram, url: "https://instagram.com/haile_michael_121", label: "Instagram" },
    { icon: FaLinkedin, url: "https://linkedin.com/in/hailemichael121/", label: "LinkedIn" },
    { icon: FaTelegram, url: "https://t.me/Sholet1234", label: "Telegram" },
    { icon: FaXTwitter, url: "https://www.x.com/hailemichael121", label: "X" },
  ];

  const ActionButtons = [
    { icon: FaExpandAlt, onClick: () => setIsExpandOpen(true), label: "Expand" },
    { icon: FaDownload, onClick: () => window.open(profileImg, "_blank"), label: "Download" },
    { icon: FaShareNodes, onClick: () => setIsShareOpen(true), label: "Share" },
    ...socialOptions.map((opt) => ({
      icon: opt.icon,
      onClick: () => window.open(opt.url, "_blank"),
      label: opt.label,
    })),
  ];

  return (
    <>
      <div
        className="relative w-[260px] sm:w-[320px] md:w-[380px] h-[260px] sm:h-[320px] md:h-[340px] mx-auto select-none overflow-visible"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onClick={() => setIsExpandOpen(true)}
      >
        <div
          className={`w-full h-full rounded-tl-[30px] md:rounded-tl-[30px] rounded-bl-[150px] md:rounded-bl-[200px] rounded-tr-[40px] md:rounded-tr-[50px] rounded-br-[120px] md:rounded-br-[150px] overflow-hidden shadow-xl border-4 transition-all duration-300 cursor-pointer relative ${
            isDark ? "border-[#222222]" : "border-white"
          }`}
        >
          <Image
            src={profileImg}
            alt="Yihun Shekuri Profile"
            fill
            className={`object-cover transition-all duration-300 ${
              hovered ? "grayscale-[40%] scale-105" : "grayscale-0 scale-100"
            }`}
          />
        </div>

        {/* Orbit Action Buttons on desktop hover */}
        {hovered && (
          <div className="hidden md:block">
            {ActionButtons.map((btn, i) => {
              const angleStep = Math.PI / 0.9 / (ActionButtons.length - 0.9);
              const angle = i * angleStep - Math.PI / 4;
              const radius = 180;
              const x = 210 + radius * Math.cos(angle);
              const y = 155 + radius * Math.sin(angle);
              const Icon = btn.icon;

              return (
                <button
                  key={i}
                  type="button"
                  aria-label={btn.label}
                  onClick={(e) => {
                    e.stopPropagation();
                    btn.onClick();
                  }}
                  style={{ left: `${x}px`, top: `${y}px` }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 p-2.5 rounded-xl bg-white dark:bg-[#1A202C] text-black dark:text-white border border-gray-200 dark:border-gray-700 shadow-lg hover:scale-125 hover:text-teal-400 transition-all z-20"
                >
                  <Icon className="w-3.5 h-3.5" />
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Expanded Profile Image Modal */}
      {isExpandOpen && (
        <div className="fixed inset-0 z-[100000] flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/80 backdrop-blur-md"
            onClick={() => setIsExpandOpen(false)}
          />
          <div className="relative max-w-[500px] w-[90vw] bg-transparent flex flex-col items-center gap-4 z-10 animate-in zoom-in-95 duration-200">
            <button
              type="button"
              onClick={() => setIsExpandOpen(false)}
              className="absolute -top-10 right-0 text-white hover:opacity-80 p-2"
            >
              <FaXmark className="w-6 h-6" />
            </button>
            <div className="relative w-full aspect-square max-h-[70vh] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src={profileImg}
                alt="Profile Full"
                fill
                className="object-cover"
              />
            </div>
            <p className="text-white text-center text-sm font-medium">
              Yihun Shekuri — Full-Stack Engineer
            </p>
          </div>
        </div>
      )}

      {/* Share Modal */}
      {isShareOpen && (
        <div className="fixed inset-0 z-[100001] flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setIsShareOpen(false)}
          />
          <div className="relative bg-white dark:bg-[#1A1A1A] text-black dark:text-white rounded-2xl p-6 flex flex-col items-center gap-5 max-w-xs w-full z-10 shadow-2xl border border-gray-200 dark:border-gray-800 animate-in zoom-in-95 duration-200">
            <button
              type="button"
              onClick={() => setIsShareOpen(false)}
              className="absolute top-3 right-3 text-gray-500 hover:text-black dark:hover:text-white p-1"
            >
              <FaXmark className="w-5 h-5" />
            </button>
            <h3 className="font-bold text-base mt-2">Share Portfolio</h3>
            <div className="flex gap-4">
              {shareOptions.map((opt, i) => {
                const Icon = opt.icon;
                return (
                  <button
                    key={i}
                    type="button"
                    onClick={() => window.open(opt.url, "_blank")}
                    className="p-3 rounded-full bg-gray-100 dark:bg-gray-800 hover:scale-110 transition-transform shadow-sm"
                    title={opt.label}
                  >
                    <Icon className="w-5 h-5" />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default HomeProfilePhoto;
