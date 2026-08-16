"use client";

import React, { useState, useMemo } from "react";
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
  const [selectedAppId, setSelectedAppId] = useState<number | null>(null);
  const [isLocked, setIsLocked] = useState<boolean>(true);

  const selectedApp = useMemo(
    () => projects.find((p) => p.id === selectedAppId) || null,
    [projects, selectedAppId],
  );

  const handleAppSelect = (id: number) => {
    setSelectedAppId(id);
    setIsLocked(false);
  };

  const handleNextApp = () => {
    if (projects.length === 0) return;
    const currentIdx = projects.findIndex((p) => p.id === selectedAppId);
    const nextIdx = (currentIdx + 1) % projects.length;
    setSelectedAppId(projects[nextIdx].id);
    setIsLocked(false);
  };

  const handlePrevApp = () => {
    if (projects.length === 0) return;
    const currentIdx = projects.findIndex((p) => p.id === selectedAppId);
    const prevIdx = (currentIdx - 1 + projects.length) % projects.length;
    setSelectedAppId(projects[prevIdx].id);
    setIsLocked(false);
  };

  return (
    <div className="w-full py-4 md:py-8">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="w-full p-2 sm:p-4 lg:p-6 overflow-hidden">
          {/* Responsive 3-column layout */}
          <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr_280px] xl:grid-cols-[340px_1fr_300px] gap-8 lg:gap-6 items-center">
            {/* Left Column: App Details (Order 3 on mobile, Order 1 on desktop) */}
            <div className="order-3 lg:order-1">
              <AppDetailsPane
                selectedApp={selectedApp}
                onNextApp={handleNextApp}
                onPrevApp={handlePrevApp}
                onHomeClick={() => setSelectedAppId(null)}
              />
            </div>

            {/* Center Column: 3D iPhone Stage (Order 1 on mobile, Order 2 on desktop) */}
            <div className="order-1 lg:order-2">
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

            {/* Right Column: App Selector List (Order 2 on mobile, Order 3 on desktop) */}
            <div className="order-2 lg:order-3">
              <AppListPane
                apps={projects}
                selectedAppId={selectedAppId}
                onAppSelect={(id) => handleAppSelect(id)}
              />
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default MobileShowcase;
