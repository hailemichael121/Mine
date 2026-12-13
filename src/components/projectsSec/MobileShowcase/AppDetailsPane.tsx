"use client";

import React from "react";
import Image from "next/image";
import {
  FiDownload,
  FiCheckCircle,
  FiChevronLeft,
  FiChevronRight,
  FiGrid,
  FiExternalLink,
} from "react-icons/fi";
import { BsGithub } from "react-icons/bs";
import { MobileProjectData } from "./ScreenContent";
import { useColorMode } from "@/context/ThemeContext";

interface Props {
  selectedApp: MobileProjectData | null;
  onNextApp: () => void;
  onPrevApp: () => void;
  onHomeClick: () => void;
  imageIndex?: number;
  onImageSelect?: (index: number) => void;
}

export const AppDetailsPane: React.FC<Props> = ({
  selectedApp,
  onNextApp,
  onPrevApp,
  onHomeClick,
  imageIndex = 0,
  onImageSelect,
}) => {
  const { colorMode } = useColorMode();
  const isLight = colorMode === "light";

  if (!selectedApp) {
    return null;
  }

  return (
    <div className="flex flex-col gap-5 w-full">
      <div className="flex items-center gap-4 w-full">
        <div
          className={`relative w-[72px] h-[72px] rounded-[22px] overflow-hidden border flex-shrink-0 shadow-[0_8px_24px_rgba(0,0,0,0.12)] ${
            isLight ? "border-black/10" : "border-white/15"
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
              className={`px-2.5 py-1 text-[10px] font-bold rounded-full uppercase tracking-wide ${
                selectedApp.status === "wip"
                  ? "bg-amber-500/15 text-amber-700 dark:text-amber-300"
                  : "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
              }`}
            >
              {selectedApp.status === "wip" ? "In progress" : "Live"}
            </span>
          </div>
          <h3 className="text-2xl font-semibold tracking-tight truncate">{selectedApp.title}</h3>
        </div>
      </div>

      {/* Tech Tags */}
      <div className="flex flex-wrap gap-1.5">
        {selectedApp.tags.map((tag, idx) => (
          <span
            key={idx}
            className="px-2.5 py-1 text-xs font-medium rounded-full border border-current/15 bg-current/[0.04]"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Description */}
      <p className="text-sm opacity-80 leading-relaxed">
        {selectedApp.description}
      </p>

      {selectedApp.images.length > 0 && (
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1 -mx-0.5 px-0.5">
          {selectedApp.images.map((src, idx) => (
            <button
              key={`${src}-${idx}`}
              type="button"
              onClick={() => onImageSelect?.(idx)}
              aria-pressed={idx === imageIndex}
              aria-label={`Show screen ${idx + 1} on the phone`}
              className={`relative flex-shrink-0 w-[72px] h-[128px] rounded-xl overflow-hidden border cursor-pointer transition-transform hover:scale-[1.04] active:scale-[0.98] ${
                idx === imageIndex
                  ? "ring-2 ring-offset-2 ring-emerald-500 border-transparent scale-[1.04]"
                  : isLight
                    ? "border-black/10 shadow-sm"
                    : "border-white/15"
              }`}
            >
              <Image
                src={src}
                alt={`${selectedApp.title} screen ${idx + 1}`}
                fill
                className="object-cover object-top pointer-events-none"
                sizes="72px"
              />
            </button>
          ))}
        </div>
      )}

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
            className={`w-full py-3.5 px-4 rounded-2xl flex items-center justify-center gap-2 text-sm font-semibold transition-all hover:scale-[1.01] active:scale-[0.99] shadow-[0_8px_24px_rgba(0,0,0,0.14),inset_0_1px_0_rgba(255,255,255,0.2)] ${
              isLight ? "bg-neutral-900 text-white" : "bg-white/95 text-neutral-900"
            }`}
          >
            <FiDownload />
            <span>Download APK Release</span>
          </a>
        )}

        <div className="flex flex-wrap items-center gap-2 w-full">
          {selectedApp.siteLink && (
            <a
              href={selectedApp.siteLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 min-w-[140px] py-2.5 px-3 rounded-2xl border border-current/15 bg-current/[0.03] text-xs font-semibold flex items-center justify-center gap-2 hover:bg-current/[0.06] transition-colors"
            >
              <FiExternalLink />
              <span>Live site</span>
            </a>
          )}
          {selectedApp.sourceLink && (
            <a
              href={selectedApp.sourceLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 min-w-[140px] py-2.5 px-3 rounded-2xl border border-current/15 bg-current/[0.03] text-xs font-semibold flex items-center justify-center gap-2 hover:bg-current/[0.06] transition-colors"
            >
              <BsGithub />
              <span>GitHub</span>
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
