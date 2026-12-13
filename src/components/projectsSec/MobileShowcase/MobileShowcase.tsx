"use client";

import React, { useState, useMemo, useRef } from "react";
import { motion } from "framer-motion";
import { IPhoneFrame } from "./IPhoneFrame";
import { ScreenContent, MobileProjectData } from "./ScreenContent";
import { AppDetailsPane } from "./AppDetailsPane";
import { AppListPane } from "./AppListPane";
import { ExtraItem } from "./MobileHomeScreen";
import { useColorMode } from "@/context/ThemeContext";
import { glassPanelClasses } from "../glassStyles";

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
  const { colorMode } = useColorMode();
  const isLight = colorMode === "light";
  const [selectedAppId, setSelectedAppId] = useState<number | null>(projects[0]?.id ?? null);
  const [imageIndex, setImageIndex] = useState(0);
  const [isLocked, setIsLocked] = useState<boolean>(false);
  const showcaseContainerRef = useRef<HTMLDivElement>(null);

  const selectedApp = useMemo(
    () => projects.find((p) => p.id === selectedAppId) || null,
    [projects, selectedAppId],
  );

  const keepPhoneInView = () => {
    if (showcaseContainerRef.current) {
      const rect = showcaseContainerRef.current.getBoundingClientRect();
      if (rect.top < 60) {
        showcaseContainerRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  const handleAppSelect = (id: number) => {
    setSelectedAppId(id);
    setImageIndex(0);
    setIsLocked(false);
    keepPhoneInView();
  };

  const handleNextApp = () => {
    if (projects.length === 0) return;
    const currentIdx = projects.findIndex((p) => p.id === selectedAppId);
    const nextIdx = (currentIdx + 1) % projects.length;
    setSelectedAppId(projects[nextIdx].id);
    setImageIndex(0);
    setIsLocked(false);
    keepPhoneInView();
  };

  const handlePrevApp = () => {
    if (projects.length === 0) return;
    const currentIdx = projects.findIndex((p) => p.id === selectedAppId);
    const prevIdx = (currentIdx - 1 + projects.length) % projects.length;
    setSelectedAppId(projects[prevIdx].id);
    setImageIndex(0);
    setIsLocked(false);
    keepPhoneInView();
  };

  return (
    <div ref={showcaseContainerRef} className="w-full py-4 md:py-8 scroll-mt-24">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-6xl mx-auto flex flex-col gap-8"
      >
        <motion.div
          layout
          className={`w-full p-4 sm:p-6 lg:p-8 ${glassPanelClasses(isLight, "lg")}`}
        >
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(280px,360px)_minmax(0,1fr)] gap-8 lg:gap-12 items-start">
            <div className="flex flex-col items-center gap-6 w-full mx-auto lg:sticky lg:top-24 order-1">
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
                  imageIndex={imageIndex}
                  onImageIndexChange={setImageIndex}
                />
              </IPhoneFrame>
            </div>

            <div className="flex flex-col gap-5 min-w-0 w-full order-2 lg:order-2">
              {selectedApp ? (
                <motion.div
                  key={selectedApp.id}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className={`p-5 sm:p-8 ${glassPanelClasses(isLight, "md")}`}
                >
                  <AppDetailsPane
                    selectedApp={selectedApp}
                    onNextApp={handleNextApp}
                    onPrevApp={handlePrevApp}
                    onHomeClick={() => setSelectedAppId(null)}
                    imageIndex={imageIndex}
                    onImageSelect={(index) => {
                      setImageIndex(index);
                      keepPhoneInView();
                    }}
                  />
                </motion.div>
              ) : (
                <div
                  className={`p-6 sm:p-8 text-center text-sm opacity-70 ${glassPanelClasses(isLight, "md")}`}
                >
                  Tap an app on the phone or choose one below for details, screenshots, and
                  GitHub or APK links.
                </div>
              )}

              <AppListPane
                apps={projects}
                selectedAppId={selectedAppId}
                onAppSelect={(id) => handleAppSelect(id)}
              />
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default MobileShowcase;