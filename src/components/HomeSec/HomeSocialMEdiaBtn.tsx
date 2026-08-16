"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  FaGithub,
  FaInstagram,
  FaLinkedin,
  FaXTwitter,
  FaTelegram,
} from "react-icons/fa6";

const socials = [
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
  { icon: FaTelegram, url: "https://t.me/Sholet1234", label: "Telegram" },
  {
    icon: FaXTwitter,
    url: "https://www.x.com/hailemichael121",
    label: "X",
  },
];

const HomeSocialMediaBtn: React.FC = () => {
  const [mounted, setMounted] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="w-full flex justify-center items-center gap-2 md:gap-2.5 my-4 overflow-visible">
      {socials.map((social, index) => {
        const isHovered = hovered === social.label;
        const Icon = social.icon;

        return (
          <div
            key={social.label}
            className={`relative w-9 h-9 md:w-11 md:h-11 flex-shrink-0 ${
              isHovered ? "z-20" : "z-10"
            }`}
          >
            <motion.button
              type="button"
              aria-label={social.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05, duration: 0.3 }}
              onMouseEnter={() => setHovered(social.label)}
              onMouseLeave={() => setHovered(null)}
              onClick={() => window.open(social.url, "_blank")}
              className={`absolute top-0 left-0 h-9 md:h-11 min-w-[36px] md:min-w-[44px] rounded-full border flex items-center justify-start cursor-pointer overflow-hidden whitespace-nowrap transition-all duration-200 ${
                isHovered
                  ? "w-auto pr-3 bg-black dark:bg-white text-white dark:text-black border-black dark:border-white shadow-lg"
                  : "w-9 md:w-11 bg-transparent border-gray-400 dark:border-gray-600 text-black dark:text-white"
              }`}
            >
              <span className="w-9 h-9 md:w-11 md:h-11 flex-shrink-0 flex items-center justify-center">
                <Icon className="text-base md:text-lg" />
              </span>
              <span
                className={`text-xs md:text-sm font-semibold overflow-hidden transition-all duration-200 ${
                  isHovered ? "max-w-[90px] opacity-100 pr-1" : "max-w-0 opacity-0"
                }`}
              >
                {social.label}
              </span>
            </motion.button>
          </div>
        );
      })}
    </div>
  );
};

export default HomeSocialMediaBtn;
