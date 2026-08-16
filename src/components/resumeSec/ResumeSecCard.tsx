"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useColorMode } from "@/context/ThemeContext";

interface ResumeSecCardProps {
  title?: string;
  subtitle?: React.ReactNode;
  dateRange?: string;
  description?: React.ReactNode;
  icon?: React.ReactNode;
  logoSrc?: string;
  logoAlt?: string;
  logoTop?: string | object;
  logoRight?: string | object;
  logoTransform?: string | object;
  logoFade?: boolean | "left" | "around";
  logoSize?: { base?: string; md?: string };
  logoOpacity?: number;
  variant?: "education" | "work" | "skills";
}

const getLogoMask = (logoFade: boolean | "left" | "around" | undefined) => {
  if (!logoFade) return undefined;

  if (logoFade === "around") {
    return {
      maskImage:
        "radial-gradient(ellipse 68% 68% at 55% 50%, black 35%, transparent 78%)",
      WebkitMaskImage:
        "radial-gradient(ellipse 68% 68% at 55% 50%, black 35%, transparent 78%)",
    };
  }

  return {
    maskImage:
      "linear-gradient(to right, transparent 0%, black 42%, black 100%)",
    WebkitMaskImage:
      "linear-gradient(to right, transparent 0%, black 42%, black 100%)",
  };
};

const ResumeSecCard: React.FC<ResumeSecCardProps> = ({
  title,
  subtitle,
  dateRange,
  description,
  icon,
  logoSrc,
  logoAlt = "Institution logo",
  logoFade = true,
  variant = "work",
}) => {
  const { colorMode } = useColorMode();
  const controls = useAnimation();
  const [ref, inView] = useInView({ threshold: 0.1 });
  const isLight = colorMode === "light";

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
    },
  };

  useEffect(() => {
    if (inView) controls.start("visible");
  }, [controls, inView]);

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={controls}
      variants={cardVariants}
      className={`relative w-full p-4 sm:p-5 md:p-6 rounded-2xl border transition-all duration-300 ${
        isLight
          ? "bg-white text-black border-black/20 shadow-[0_20px_40px_-32px_rgba(0,0,0,0.3)] hover:border-black hover:-translate-y-1"
          : "bg-[#222222] text-white border-white/20 shadow-[0_20px_40px_-32px_rgba(255,255,255,0.2)] hover:border-white hover:-translate-y-1"
      } ${variant === "skills" ? "h-full flex flex-col" : ""}`}
    >
      {/* Top subtle highlight line */}
      <div className="absolute top-2.5 md:top-3.5 left-2.5 md:left-3.5 right-2.5 md:right-3.5 h-[1px] bg-current opacity-20" />

      {/* Watermark Logo Background */}
      {logoSrc && (
        <div className="absolute inset-0 overflow-hidden rounded-2xl pointer-events-none z-0">
          <div
            className="absolute top-1/2 right-2 md:right-8 -translate-y-1/2 w-28 h-28 md:w-44 md:h-44 opacity-25 md:opacity-75"
            style={getLogoMask(logoFade)}
          >
            <Image
              src={logoSrc}
              alt={logoAlt}
              fill
              className="object-contain object-right"
            />
          </div>
        </div>
      )}

      {/* Content */}
      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-2">
          {icon && <span className="text-xl text-teal-400">{icon}</span>}
          {title && <h3 className="text-lg md:text-xl font-bold">{title}</h3>}
        </div>

        {subtitle && (
          <div className="font-semibold text-sm md:text-base opacity-90 mb-1">
            {subtitle}
          </div>
        )}

        {dateRange && (
          <div className="text-xs md:text-sm opacity-60 font-mono mb-3">
            {dateRange}
          </div>
        )}

        {description && (
          <div className="text-sm opacity-85 leading-relaxed">{description}</div>
        )}
      </div>
    </motion.div>
  );
};

export default ResumeSecCard;
