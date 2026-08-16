"use client";

import React from "react";
import Image from "next/image";
import {
  FiDownload,
  FiCheckCircle,
  FiChevronLeft,
  FiChevronRight,
  FiGrid,
} from "react-icons/fi";
import { BsGithub } from "react-icons/bs";
import { MobileProjectData } from "./ScreenContent";
import { useColorMode } from "@/context/ThemeContext";

interface Props {
  selectedApp: MobileProjectData | null;
  onNextApp: () => void;
  onPrevApp: () => void;
  onHomeClick: () => void;
}

export const AppDetailsPane: React.FC<Props> = ({
  selectedApp,
  onNextApp,
  onPrevApp,
  onHomeClick,
}) => {
  const { colorMode } = useColorMode();
  const isLight = colorMode === "light";

  if (!selectedApp) {
    return null;
  }

  return (
    <div className="flex flex-col gap-5 w-full">
      {/* App Header & Icon */}
      <div className="flex items-center gap-4 w-full">
        <div
          className={`relative w-16 h-16 rounded-[20px] overflow-hidden border shadow-lg flex-shrink-0 ${
            isLight ? "border-black/20" : "border-white/20"
          }`}
        >
          <Image
            src={selectedApp.icon}
            alt={selectedApp.title}
            fill
            className="object-cover"
          />
        </div>
        <div className="flex-1 min-w-0">
          <div className="mb-1">
            <span
              className={`px-2.5 py-0.5 text-xs font-bold rounded-full text-white ${
                selectedApp.status === "wip" ? "bg-amber-500" : "bg-emerald-500"
              }`}
            >
              {selectedApp.status === "wip" ? "In Progress" : "Live Release"}
            </span>
          </div>
          <h3 className="text-xl font-bold truncate">{selectedApp.title}</h3>
        </div>
      </div>

      {/* Tech Tags */}
      <div className="flex flex-wrap gap-1.5">
        {selectedApp.tags.map((tag, idx) => (
          <span
            key={idx}
            className="px-2.5 py-0.5 text-xs font-medium rounded-full border border-current opacity-80"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Description */}
      <p className="text-sm opacity-80 leading-relaxed">
        {selectedApp.description}
      </p>

      {/* Key Highlights */}
      {selectedApp.features.length > 0 && (
        <div className="w-full">
          <h4 className="text-xs font-bold uppercase tracking-wider opacity-70 mb-2">
            Key Highlights
          </h4>
          <div className="flex flex-col gap-1.5">
            {selectedApp.features.map((feature, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <FiCheckCircle className="text-emerald-500 text-sm flex-shrink-0" />
                <span className="text-xs opacity-85">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Action Buttons (APK, GitHub, PlayStore) */}
      <div className="flex flex-col gap-2.5 w-full pt-2">
        {selectedApp.apkLink && (
          <a
            href={selectedApp.apkLink}
            target="_blank"
            rel="noopener noreferrer"
            className={`w-full py-2.5 px-4 rounded-full flex items-center justify-center gap-2 text-sm font-semibold shadow-md transition-opacity hover:opacity-90 ${
              isLight ? "bg-black text-white" : "bg-white text-black"
            }`}
          >
            <FiDownload />
            <span>Download APK Release</span>
          </a>
        )}

        <div className="flex items-center gap-2 w-full">
          {selectedApp.sourceLink && (
            <a
              href={selectedApp.sourceLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 py-2 px-3 rounded-full border border-current text-xs font-semibold flex items-center justify-center gap-2 hover:opacity-80 transition-opacity"
            >
              <BsGithub />
              <span>GitHub Code</span>
            </a>
          )}

          {selectedApp.playStoreLink && (
            <a
              href={selectedApp.playStoreLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 py-2 px-3 rounded-full border border-current text-xs font-semibold flex items-center justify-center gap-2 hover:opacity-80 transition-opacity"
            >
              <span>Play Store</span>
            </a>
          )}
        </div>
      </div>

      {/* Controls Bar (Prev/Next/Home) */}
      <div className="flex items-center justify-between w-full pt-3 border-t border-current/10">
        <button
          type="button"
          onClick={onPrevApp}
          className="flex items-center gap-1 text-xs opacity-75 hover:opacity-100 transition-opacity py-1 px-2 rounded hover:bg-current/5"
        >
          <FiChevronLeft />
          <span>Previous</span>
        </button>
        <button
          type="button"
          onClick={onHomeClick}
          className="flex items-center gap-1 text-xs opacity-75 hover:opacity-100 transition-opacity py-1 px-2 rounded hover:bg-current/5"
        >
          <FiGrid />
          <span>Home Screen</span>
        </button>
        <button
          type="button"
          onClick={onNextApp}
          className="flex items-center gap-1 text-xs opacity-75 hover:opacity-100 transition-opacity py-1 px-2 rounded hover:bg-current/5"
        >
          <span>Next</span>
          <FiChevronRight />
        </button>
      </div>
    </div>
  );
};
