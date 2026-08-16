"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  FaTelegram,
  FaInstagram,
  FaGithub,
  FaLinkedin,
  FaExpandAlt,
  FaDownload,
} from "react-icons/fa";
import { FaShareNodes, FaXTwitter, FaXmark } from "react-icons/fa6";
import { useColorMode } from "@/context/ThemeContext";

const NavLogoSection: React.FC = () => {
  const { colorMode } = useColorMode();
  const isDark = colorMode === "dark";

  const [isOpen, setIsOpen] = useState(false);
  const [isShareOpen, setIsShareOpen] = useState(false);
  const [hovered, setHovered] = useState(false);

  const imageSrc = isDark
    ? "/images/LogoDarkMood.png"
    : "/images/LogoLightMood.png";

  const downloadImage = () => {
    const link = document.createElement("a");
    link.href = imageSrc;
    link.download = "Yihun_Shekuri_Logo.png";
    link.click();
  };

  const shareText = encodeURIComponent(
    "I'm Yihun Shekuri! Check out my portfolio! I'm a passionate Software Developer specializing in modern web and mobile apps. 🚀",
  );

  const shareOptions = [
    {
      icon: FaXTwitter,
      label: "Twitter",
      url: `https://twitter.com/intent/tweet?text=${shareText}&url=https://yihun.netlify.app/`,
    },
    {
      icon: FaLinkedin,
      label: "LinkedIn",
      url: `https://www.linkedin.com/sharing/share-offsite/?url=https://yihun.netlify.app/`,
    },
    {
      icon: FaTelegram,
      label: "Telegram",
      url: `https://t.me/share/url?url=https://yihun.netlify.app/&text=${shareText}`,
    },
  ];

  const ConnectOptions = [
    {
      icon: FaGithub,
      url: "https://github.com/Hailemichael121",
      label: "GitHub",
    },
    {
      icon: FaInstagram,
      url: "https://instagram.com/haile_michael_121",
      label: "Instagram",
    },
    {
      icon: FaLinkedin,
      url: "https://linkedin.com/in/hailemichael121/",
      label: "LinkedIn",
    },
    {
      icon: FaTelegram,
      url: "https://t.me/Sholet1234",
      label: "Telegram",
    },
    {
      icon: FaXTwitter,
      url: "https://www.x.com/hailemichael121",
      label: "X / Twitter",
    },
  ];

  const radius = 50;

  return (
    <>
      <div className="flex items-center gap-4 cursor-pointer select-none">
        <div
          className={`relative w-20 h-20 transition-all duration-300 ${
            isDark ? "rounded-[35px]" : "rounded-[15px_20px_15px_30px]"
          }`}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onClick={() => setIsOpen(true)}
        >
          <div className="relative w-full h-full">
            <Image
              src={imageSrc}
              alt="Yihun Shekuri Logo"
              fill
              className="object-contain rounded-inherit transition-transform duration-300 hover:scale-105"
            />
          </div>

          {/* Desktop orbital action buttons on hover */}
          {hovered && (
            <div className="hidden md:block">
              {(() => {
                const center = 40;
                const totalBtns = ConnectOptions.length + 3;
                const angleStep = (2 * Math.PI) / totalBtns;
                const buttons = [
                  { icon: FaExpandAlt, onClick: () => setIsOpen(true) },
                  { icon: FaShareNodes, onClick: () => setIsShareOpen(true) },
                  { icon: FaDownload, onClick: downloadImage },
                  ...ConnectOptions.map((opt) => ({
                    icon: opt.icon,
                    onClick: () => window.open(opt.url, "_blank"),
                  })),
                ];

                return buttons.map((btn, i) => {
                  const angle = i * angleStep - Math.PI / 2;
                  const x = center + radius * Math.cos(angle);
                  const y = center + radius * Math.sin(angle);
                  const Icon = btn.icon;
                  return (
                    <button
                      key={i}
                      type="button"
                      aria-label={`orbit-btn-${i}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        btn.onClick();
                      }}
                      style={{ left: `${x}px`, top: `${y}px` }}
                      className="absolute -translate-x-1/2 -translate-y-1/2 p-1.5 rounded-full bg-white/90 dark:bg-black/90 text-black dark:text-white hover:scale-125 shadow-md transition-transform"
                    >
                      <Icon className="w-3.5 h-3.5" />
                    </button>
                  );
                });
              })()}
            </div>
          )}
        </div>

        <h1 className="font-bold text-lg md:text-xl lg:text-2xl whitespace-nowrap text-black dark:text-white hover:underline underline-offset-4 tracking-tight">
          Yihun Shekuri
        </h1>
      </div>

      {/* Enlarged Logo Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-[100000] flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          />
          <div className="relative bg-white/10 dark:bg-black/60 border border-white/20 backdrop-blur-md rounded-2xl p-6 flex flex-col items-center gap-4 max-w-sm w-full z-10 animate-in zoom-in-95 duration-200">
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="absolute top-3 right-3 text-white hover:opacity-80 p-1"
            >
              <FaXmark className="w-5 h-5" />
            </button>
            <div className="relative w-40 h-40">
              <Image
                src={imageSrc}
                alt="Logo Enlarged"
                fill
                className="object-contain"
              />
            </div>
            <p className="text-white text-center font-medium text-sm">
              Yihun Shekuri — Full-Stack Engineer (B.Sc.)
            </p>
            <div className="flex items-center gap-2 mt-2">
              <button
                type="button"
                onClick={downloadImage}
                className="p-2 rounded-full bg-white/20 text-white hover:bg-white/30 transition-colors"
                title="Download Logo"
              >
                <FaDownload className="w-4 h-4" />
              </button>
              {ConnectOptions.map((opt, i) => {
                const Icon = opt.icon;
                return (
                  <button
                    key={i}
                    type="button"
                    onClick={() => window.open(opt.url, "_blank")}
                    className="p-2 rounded-full bg-white/20 text-white hover:bg-white/30 transition-colors"
                    title={opt.label}
                  >
                    <Icon className="w-4 h-4" />
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  setIsShareOpen(true);
                }}
                className="p-2 rounded-full bg-white/20 text-white hover:bg-white/30 transition-colors"
                title="Share"
              >
                <FaShareNodes className="w-4 h-4" />
              </button>
            </div>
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

export default NavLogoSection;
