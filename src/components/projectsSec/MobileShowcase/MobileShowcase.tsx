"use client";

import React, { useState, useMemo, useRef } from "react";
import { motion } from "framer-motion";
import { IPhoneFrame } from "./IPhoneFrame";
import { ScreenContent, MobileProjectData } from "./ScreenContent";
import { AppDetailsPane } from "./AppDetailsPane";
import { AppListPane } from "./AppListPane";
import { ExtraItem } from "./MobileHomeScreen";

interface Props {
  projects: MobileProjectData[];
}

const HOME_SCREEN_EXTRAS: ExtraItem[] = [
  {
    id: "releases",
    type: "external-link",
    label: "Releases",
    icon: "/images/mobile/appstore_releases.svg",
    href: "https://github.com/hailemichael121/Releases",
  },
];

export const MobileShowcase: React.FC<Props> = ({ projects }) => {
  const [selectedAppId, setSelectedAppId] = useState<number | null>(projects[0]?.id ?? null);
  const [isLocked, setIsLocked] = useState<boolean>(false);
  const showcaseContainerRef = useRef<HTMLDivElement>(null);

  const selectedApp = useMemo(
    () => projects.find((p) => p.id === selectedAppId) || null,
    [projects, selectedAppId],
  );

  const keepPhoneInView = () => {
    if (showcaseContainerRef.current) {
      const rect = showcaseContainerRef.current.getBoundingClientRect();
      // If phone top has scrolled out of view, gently scroll it back into view
      if (rect.top < 60) {
        showcaseContainerRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  const handleAppSelect = (id: number) => {
    setSelectedAppId(id);
    setIsLocked(false);
    keepPhoneInView();
  };

  const handleNextApp = () => {
    if (projects.length === 0) return;
    const currentIdx = projects.findIndex((p) => p.id === selectedAppId);
    const nextIdx = (currentIdx + 1) % projects.length;
    setSelectedAppId(projects[nextIdx].id);
    setIsLocked(false);
    keepPhoneInView();
  };

  const handlePrevApp = () => {
    if (projects.length === 0) return;
    const currentIdx = projects.findIndex((p) => p.id === selectedAppId);
    const prevIdx = (currentIdx - 1 + projects.length) % projects.length;
    setSelectedAppId(projects[prevIdx].id);
    setIsLocked(false);
    keepPhoneInView();
  };

  return (
    <div ref={showcaseContainerRef} className="w-full py-4 md:py-8 scroll-mt-24">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="w-full flex flex-col items-center gap-8 max-w-4xl mx-auto">
          {/* 1. Phone Frame on Screen View */}
          <div className="w-full flex justify-center py-2">
            <IPhoneFrame
              isLocked={isLocked}
              isHomeScreen={selectedAppId === null}
              onLockToggle={(locked) => setIsLocked(locked)}
              onHomeBarTap={() => setSelectedAppId(null)}
            >
              <ScreenContent
                selectedApp={selectedApp}
                apps={projects}
                extras={HOME_SCREEN_EXTRAS}
                onAppSelect={(id) => handleAppSelect(id)}
                onDoubleTapLock={() => setIsLocked(true)}
              />
            </IPhoneFrame>
          </div>

          {/* 2. Horizontally Listed Mobile Apps */}
          <div className="w-full">
            <AppListPane
              apps={projects}
              selectedAppId={selectedAppId}
              onAppSelect={(id) => handleAppSelect(id)}
            />
          </div>

          {/* 3. Mobile Application Details & CTA Buttons */}
          {selectedApp && (
            <div className="w-full max-w-2xl bg-gray-50/80 dark:bg-[#1A1A1A]/80 border border-gray-200 dark:border-gray-800 rounded-3xl p-6 sm:p-8 backdrop-blur-sm shadow-lg">
              <AppDetailsPane
                selectedApp={selectedApp}
                onNextApp={handleNextApp}
                onPrevApp={handlePrevApp}
                onHomeClick={() => setSelectedAppId(null)}
              />
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default MobileShowcase;
