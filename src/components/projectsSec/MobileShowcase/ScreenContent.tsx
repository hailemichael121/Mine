"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { FiPlay, FiImage } from "react-icons/fi";
import { MobileHomeScreen, MobileAppItem, ExtraItem } from "./MobileHomeScreen";

export interface MobileProjectData extends MobileAppItem {
  description: string;
  images: string[];
  video?: string;
  features: string[];
  tags: string[];
  apkLink?: string;
  sourceLink?: string;
  playStoreLink?: string;
  siteLink?: string;
}

interface Props {
  selectedApp: MobileProjectData | null;
  apps: MobileAppItem[];
  extras: ExtraItem[];
  onAppSelect: (id: number) => void;
  onDoubleTapLock?: () => void;
  imageIndex?: number;
  onImageIndexChange?: (index: number) => void;
}

export const ScreenContent: React.FC<Props> = ({
  selectedApp,
  apps,
  extras,
  onAppSelect,
  onDoubleTapLock,
  imageIndex = 0,
  onImageIndexChange,
}) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(imageIndex);
  const activeIndex = onImageIndexChange ? imageIndex : currentImageIndex;

  const setIndex = (next: number | ((prev: number) => number)) => {
    const resolved = typeof next === "function" ? next(activeIndex) : next;
    if (onImageIndexChange) onImageIndexChange(resolved);
    else setCurrentImageIndex(resolved);
  };
  const [showVideo, setShowVideo] = useState(false);
  const [swipeDirection, setSwipeDirection] = useState<number>(0);

  const images = selectedApp?.images || [];
  const hasVideo = !!selectedApp?.video;

  const handleNextImage = () => {
    if (images.length <= 1) return;
    setSwipeDirection(1);
    setIndex((prev) => (prev + 1) % images.length);
  };

  const handlePrevImage = () => {
    if (images.length <= 1) return;
    setSwipeDirection(-1);
    setIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleScreenAreaClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const width = rect.width;

    if (clickX < width * 0.35) {
      handlePrevImage();
    } else {
      handleNextImage();
    }
  };

  if (!selectedApp) {
    return (
      <MobileHomeScreen
        apps={apps}
        extras={extras}
        onAppSelect={onAppSelect}
        onDoubleTapLock={onDoubleTapLock}
      />
    );
  }

  const currentImg = images[Math.min(activeIndex, Math.max(images.length - 1, 0))];

  return (
    <div className="w-full h-full relative bg-[#050508] overflow-hidden select-none">
      {/* Top Segmented Story Indicators */}
      {images.length > 1 && (
        <div className="absolute top-1.5 left-3 right-3 flex gap-1 z-30 pointer-events-none">
          {images.map((_, idx) => (
            <div
              key={idx}
              className={`flex-1 h-[2.5px] rounded-full transition-all duration-200 ${
                idx === activeIndex
                  ? "bg-white shadow-[0_0_8px_rgba(255,255,255,0.8)]"
                  : idx < activeIndex
                  ? "bg-white/75"
                  : "bg-white/20"
              }`}
            />
          ))}
        </div>
      )}

      {/* Top Floating App Header Bar */}
      <div
        className={`absolute left-0 right-0 h-9 px-3 flex items-center justify-between z-30 pointer-events-auto ${
          images.length > 1 ? "top-3.5" : "top-1.5"
        }`}
      >
        <div className="flex items-center gap-2 bg-black/60 backdrop-blur-md py-1 px-2.5 rounded-full border border-white/15">
          <div className="relative w-4 h-4 rounded-md overflow-hidden">
            <Image
              src={selectedApp.icon}
              alt={selectedApp.title}
              fill
              className="object-cover"
            />
          </div>
          <span className="text-[11px] font-bold text-white truncate max-w-[120px]">
            {selectedApp.title}
          </span>
        </div>

        {hasVideo && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setShowVideo(!showVideo);
            }}
            className="flex items-center gap-1 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/15 text-white text-[10px] font-semibold hover:bg-black/80"
          >
            {showVideo ? <FiImage /> : <FiPlay />}
            <span>{showVideo ? "Screens" : "Demo"}</span>
          </button>
        )}
      </div>

      {/* Main Screen Content View */}
      <div
        onClick={handleScreenAreaClick}
        className="w-full h-full relative flex items-center justify-center cursor-pointer"
      >
        {showVideo && selectedApp.video ? (
          <video
            controls
            autoPlay
            className="w-full h-full object-contain bg-black"
            onClick={(e) => e.stopPropagation()}
          >
            <source src={selectedApp.video} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        ) : currentImg ? (
          <div className="relative w-full h-full">
            <AnimatePresence initial={false} custom={swipeDirection}>
              <motion.div
                key={activeIndex}
                custom={swipeDirection}
                initial={{ opacity: 0, x: swipeDirection * 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -swipeDirection * 40 }}
                transition={{ duration: 0.2 }}
                className="absolute inset-0"
              >
                <Image
                  src={currentImg.startsWith("/") ? currentImg : `/${currentImg}`}
                  alt={`${selectedApp.title} screenshot`}
                  fill
                  className="object-cover"
                />
              </motion.div>
            </AnimatePresence>
          </div>
        ) : (
          <div className="text-white text-xs opacity-60">No Media Available</div>
        )}
      </div>
    </div>
  );
};
