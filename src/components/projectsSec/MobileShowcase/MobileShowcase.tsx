import React, { useState, useMemo } from "react";
import { Box, useColorMode, Grid } from "@chakra-ui/react";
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
  const { colorMode } = useColorMode();
  // Single source of truth state for active app selection (null = home screen by default)
  const [selectedAppId, setSelectedAppId] = useState<number | null>(null);
  // Phone starts locked (Always-On Display Lock Screen) by default
  const [isLocked, setIsLocked] = useState<boolean>(true);

  const selectedApp = useMemo(
    () => projects.find((p) => p.id === selectedAppId) || null,
    [projects, selectedAppId],
  );

  const handleAppSelect = (id: number) => {
    setSelectedAppId(id);
    setIsLocked(false); // Clicking any app wakes up & unlocks the phone immediately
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

  const surfaceColor = colorMode === "light" ? "transparent" : "#222222";

  return (
    <Box w="100%" py={{ base: 4, md: 8 }}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Box
          p={{ base: 2, sm: 4, lg: 6 }}
          borderRadius="3xl"
          bg={surfaceColor}
          border="none"
          borderColor="transparent"
          boxShadow="none"
          overflow="hidden"
        >
          {/* Responsive Layout Grid */}
          <Grid
            templateColumns={{
              base: "1fr",
              lg: "300px 1fr 280px",
              xl: "340px 1fr 300px",
            }}
            gap={{ base: 8, lg: 6 }}
            alignItems="center"
          >
            {/* Left Column: App Details (Order 3 on mobile, Order 1 on desktop) */}
            <Box order={{ base: 3, lg: 1 }}>
              <AppDetailsPane
                selectedApp={selectedApp}
                onNextApp={handleNextApp}
                onPrevApp={handlePrevApp}
                onHomeClick={() => setSelectedAppId(null)}
              />
            </Box>

            {/* Center Column: 3D iPhone Stage (Order 1 on mobile, Order 2 on desktop) */}
            <Box order={{ base: 1, lg: 2 }}>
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
            </Box>

            {/* Right Column: App Selector List (Order 2 on mobile, Order 3 on desktop) */}
            <Box order={{ base: 2, lg: 3 }}>
              <AppListPane
                apps={projects}
                selectedAppId={selectedAppId}
                onAppSelect={(id) => handleAppSelect(id)}
              />
            </Box>
          </Grid>
        </Box>
      </motion.div>
    </Box>
  );
};

export default MobileShowcase;
