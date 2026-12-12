"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FRAME_CONFIG } from "./frameConfig";
import { useTilt } from "./useTilt";
import { useColorMode } from "@/context/ThemeContext";

interface Props {
  children: React.ReactNode;
  isLocked: boolean;
  isHomeScreen: boolean;
  onLockToggle: (locked: boolean) => void;
  onHomeBarTap?: () => void;
}

const SignalBars: React.FC = () => (
  <svg width="18" height="12" viewBox="0 0 18 12" fill="none">
    {[0, 1, 2, 3].map((i) => (
      <rect
        key={i}
        x={i * 4.5}
        y={12 - (i + 1) * 2.6}
        width="3.2"
        height={(i + 1) * 2.6}
        rx="0.8"
        fill="white"
      />
    ))}
  </svg>
);

const WifiIcon: React.FC = () => (
  <svg width="16" height="12" viewBox="0 0 16 12" fill="none">
    <path d="M8 10.2a1.1 1.1 0 1 1 0-2.2 1.1 1.1 0 0 1 0 2.2Z" fill="white" />
    <path
      d="M5.1 7.3a4.2 4.2 0 0 1 5.8 0"
      stroke="white"
      strokeWidth="1.4"
      strokeLinecap="round"
      fill="none"
    />
    <path
      d="M2.6 4.9a7.8 7.8 0 0 1 10.8 0"
      stroke="white"
      strokeWidth="1.4"
      strokeLinecap="round"
      fill="none"
      opacity="0.95"
    />
  </svg>
);

const BatteryIcon: React.FC<{ level?: number }> = ({ level = 0.82 }) => (
  <div className="flex items-center gap-0.5">
    <svg width="25" height="13" viewBox="0 0 25 13" fill="none">
      <rect
        x="1"
        y="1"
        width="21"
        height="11"
        rx="3.2"
        stroke="white"
        strokeOpacity="0.5"
        strokeWidth="1"
        fill="none"
      />
      <rect
        x="2.5"
        y="2.5"
        width={Math.max(0, 18 * level)}
        height="8"
        rx="2"
        fill="white"
      />
      <rect
        x="23.2"
        y="4.2"
        width="1.6"
        height="4.6"
        rx="0.8"
        fill="white"
        fillOpacity="0.5"
      />
    </svg>
  </div>
);

export const IPhoneFrame: React.FC<Props> = ({
  children,
  isLocked,
  isHomeScreen,
  onLockToggle,
  onHomeBarTap,
}) => {
  const { colorMode } = useColorMode();
  const containerRef = useRef<HTMLDivElement>(null);
  const { rotateX, rotateY, isSupported } = useTilt(containerRef);
  const [currentTime, setCurrentTime] = useState("");
  const [currentDate, setCurrentDate] = useState("");
  const lastTapRef = useRef<number>(0);
  const isLight = colorMode === "light";

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const hours = now.getHours().toString().padStart(2, "0");
      const minutes = now.getMinutes().toString().padStart(2, "0");
      setCurrentTime(`${hours}:${minutes}`);

      const options: Intl.DateTimeFormatOptions = {
        weekday: "long",
        month: "long",
        day: "numeric",
      };
      setCurrentDate(now.toLocaleDateString("en-US", options));
    };

    updateTime();
    const interval = setInterval(updateTime, 10000);
    return () => clearInterval(interval);
  }, []);

  const handleScreenClick = () => {
    const now = Date.now();
    const DOUBLE_TAP_DELAY = 300;

    if (now - lastTapRef.current < DOUBLE_TAP_DELAY) {
      if (isHomeScreen) {
        onLockToggle(true);
      }
      lastTapRef.current = 0;
    } else {
      lastTapRef.current = now;
      if (isLocked) {
        onLockToggle(false);
      }
    }
  };

  return (
    <div
      ref={containerRef}
      style={{ perspective: 1200 }}
      className="relative mx-auto w-[270px] sm:w-[290px] md:w-[310px] h-[560px] sm:h-[602px] md:h-[644px]"
    >
      <motion.div
        style={{
          width: "100%",
          height: "100%",
          transformStyle: "preserve-3d",
          rotateX: isSupported ? rotateX : 0,
          rotateY: isSupported ? rotateY : 0,
        }}
      >
        {/* Physical side controls */}
        <div
          style={{
            top: FRAME_CONFIG.sideButtons.action.top,
            height: FRAME_CONFIG.sideButtons.action.height,
          }}
          className={`absolute -left-[2px] w-[3px] rounded-sm ${
            isLight ? "bg-[#B9BABD]" : "bg-[#232325]"
          }`}
        />
        <div
          style={{
            top: FRAME_CONFIG.sideButtons.volumeUp.top,
            height: FRAME_CONFIG.sideButtons.volumeUp.height,
          }}
          className={`absolute -left-[2px] w-[3px] rounded-sm ${
            isLight ? "bg-[#B9BABD]" : "bg-[#232325]"
          }`}
        />
        <div
          style={{
            top: FRAME_CONFIG.sideButtons.volumeDown.top,
            height: FRAME_CONFIG.sideButtons.volumeDown.height,
          }}
          className={`absolute -left-[2px] w-[3px] rounded-sm ${
            isLight ? "bg-[#B9BABD]" : "bg-[#232325]"
          }`}
        />
        <div
          style={{
            top: FRAME_CONFIG.sideButtons.power.top,
            height: FRAME_CONFIG.sideButtons.power.height,
          }}
          className={`absolute -right-[2px] w-[3px] rounded-sm ${
            isLight ? "bg-[#B9BABD]" : "bg-[#232325]"
          }`}
        />

        {/* Main Phone Titanium Outer Bezel */}
        <div
          style={{
            borderRadius: FRAME_CONFIG.borderRadius,
          }}
          onClick={handleScreenClick}
          className={`relative w-full h-full p-2 sm:p-2.5 overflow-hidden transition-colors duration-300 ${
            isLight
              ? "bg-[#C8C9CC] shadow-[0_28px_64px_rgba(15,23,42,0.28),inset_0_1px_0_rgba(255,255,255,0.55),inset_0_-2px_0_rgba(0,0,0,0.08)]"
              : "bg-[#1C1C1E] shadow-[0_32px_72px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(255,255,255,0.12),inset_0_-2px_0_rgba(0,0,0,0.35)]"
          }`}
        >
          {/* Inner OLED Display */}
          <div
            style={{ borderRadius: FRAME_CONFIG.screenRadius }}
            className="relative w-full h-full bg-[#050508] overflow-hidden select-none"
          >
            {/* iOS Status Bar (Time, Dynamic Island, Wifi/Battery) */}
            <div className="absolute top-0 left-0 right-0 h-11 px-7 flex items-center justify-between z-40 pointer-events-none">
              <span className="text-white text-xs font-semibold tracking-tight">
                {currentTime || "9:41"}
              </span>

              {/* Dynamic Island Pill */}
              <div
                style={{
                  width: FRAME_CONFIG.dynamicIsland.width,
                  height: FRAME_CONFIG.dynamicIsland.height,
                  borderRadius: FRAME_CONFIG.dynamicIsland.borderRadius,
                }}
                className="bg-black border border-white/10 flex items-center justify-between px-3"
              >
                <div className="w-2.5 h-2.5 rounded-full bg-[#0b0b14]" />
                <div className="w-2 h-2 rounded-full bg-[#081b24] shadow-[0_0_4px_rgba(48,242,242,0.6)]" />
              </div>

              <div className="flex items-center gap-1.5">
                <SignalBars />
                <WifiIcon />
                <BatteryIcon />
              </div>
            </div>

            {/* Screen Inner View (Locked AOD or Unlocked App View) */}
            {isLocked ? (
              <div className="w-full h-full flex flex-col items-center justify-between pt-24 pb-12 px-6 bg-black/95 text-white animate-in fade-in duration-300">
                <div className="flex flex-col items-center">
                  <span className="text-xs font-medium tracking-wide opacity-80 mb-1">
                    {currentDate || "Monday, June 10"}
                  </span>
                  <span className="text-6xl font-light tracking-tight font-mono">
                    {currentTime || "09:41"}
                  </span>
                </div>

                <div className="flex flex-col items-center gap-2">
                  <div className="w-8 h-1 bg-white/40 rounded-full" />
                  <span className="text-[11px] font-medium opacity-60 tracking-wider">
                    Swipe up or tap to open
                  </span>
                </div>
              </div>
            ) : (
              <div className="w-full h-full pt-10 pb-5">{children}</div>
            )}

            {/* Bottom Home Indicator Bar */}
            <div
              onClick={(e) => {
                e.stopPropagation();
                onHomeBarTap?.();
              }}
              className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-32 h-1 bg-white/60 hover:bg-white rounded-full z-50 cursor-pointer transition-colors"
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
};
