import React, { useState } from "react";
import { Box, Image, Flex, Text, HStack } from "@chakra-ui/react";
import { motion, AnimatePresence } from "framer-motion";
import { FiPlay, FiImage, FiArrowLeft } from "react-icons/fi";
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
}

interface Props {
  selectedApp: MobileProjectData | null;
  apps: MobileAppItem[];
  extras: ExtraItem[];
  onAppSelect: (id: number) => void;
  onDoubleTapLock?: () => void;
}

export const ScreenContent: React.FC<Props> = ({
  selectedApp,
  apps,
  extras,
  onAppSelect,
  onDoubleTapLock,
}) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [showVideo, setShowVideo] = useState(false);
  const [swipeDirection, setSwipeDirection] = useState<number>(0);

  const images = selectedApp?.images || [];
  const hasVideo = !!selectedApp?.video;

  const handleNextImage = () => {
    if (images.length <= 1) return;
    setSwipeDirection(1);
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  };

  const handlePrevImage = () => {
    if (images.length <= 1) return;
    setSwipeDirection(-1);
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleScreenAreaClick = (e: React.MouseEvent<HTMLDivElement>) => {
    // Determine if user clicked left 35% or right 65% of the screen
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

  return (
    <Box w="100%" h="100%" position="relative" bg="#050508" overflow="hidden">
      {/* Top Segmented Story Indicators (iOS / Story style) */}
      {images.length > 1 && (
        <HStack
          position="absolute"
          top="6px"
          left="12px"
          right="12px"
          spacing="4px"
          zIndex={30}
          pointerEvents="none"
        >
          {images.map((_, idx) => (
            <Box
              key={idx}
              flex={1}
              h="2.5px"
              borderRadius="full"
              bg={
                idx === currentImageIndex
                  ? "white"
                  : idx < currentImageIndex
                  ? "rgba(255, 255, 255, 0.75)"
                  : "rgba(255, 255, 255, 0.25)"
              }
              boxShadow={
                idx === currentImageIndex
                  ? "0 0 8px rgba(255, 255, 255, 0.8)"
                  : "none"
              }
              transition="all 0.25s ease"
            />
          ))}
        </HStack>
      )}

      {/* Top Floating App Bar (Glassmorphic & Sleek) */}
      <Flex
        position="absolute"
        top={images.length > 1 ? "14px" : "6px"}
        left="0"
        right="0"
        h="36px"
        px={3}
        bg="rgba(10, 10, 15, 0.75)"
        backdropFilter="blur(16px)"
        borderBottom="1px solid rgba(255, 255, 255, 0.08)"
        align="center"
        justify="space-between"
        zIndex={25}
      >
        <Flex
          align="center"
          gap={1.5}
          cursor="pointer"
          onClick={() => onAppSelect(0)}
          bg="rgba(255, 255, 255, 0.12)"
          px={2.5}
          py={1}
          borderRadius="full"
          color="#38BDF8"
          _hover={{ bg: "rgba(255, 255, 255, 0.2)", transform: "scale(1.02)" }}
          transition="all 0.15s ease"
        >
          <FiArrowLeft size={13} />
          <Text fontSize="11px" fontWeight="600">
            Apps
          </Text>
        </Flex>

        <Text
          fontSize="xs"
          fontWeight="600"
          color="white"
          noOfLines={1}
          maxW="130px"
          textShadow="0 1px 4px rgba(0,0,0,0.8)"
        >
          {selectedApp.title}
        </Text>

        <Box
          px={2}
          py={0.5}
          borderRadius="full"
          bg="rgba(255, 255, 255, 0.1)"
          border="1px solid rgba(255, 255, 255, 0.15)"
        >
          <Text fontSize="10px" color="rgba(255, 255, 255, 0.85)" fontWeight="700" fontFamily="monospace">
            {images.length > 0 ? `${currentImageIndex + 1}/${images.length}` : ""}
          </Text>
        </Box>
      </Flex>

      {/* Main Image Stage with Full Viewport Fitting & Tap-to-Advance */}
      <Box
        position="absolute"
        inset={0}
        pt={images.length > 1 ? "50px" : "42px"}
        pb="38px"
        overflow="hidden"
        cursor="pointer"
        onClick={handleScreenAreaClick}
      >
        <AnimatePresence mode="wait" initial={false}>
          {showVideo && hasVideo ? (
            <motion.div
              key="video-view"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{ width: "100%", height: "100%" }}
            >
              <video
                src={selectedApp.video}
                autoPlay
                loop
                muted
                playsInline
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </motion.div>
          ) : (
            <motion.div
              key={`img-${currentImageIndex}`}
              initial={{
                opacity: 0,
                x: swipeDirection > 0 ? 30 : -30,
                scale: 0.98,
              }}
              animate={{
                opacity: 1,
                x: 0,
                scale: 1,
              }}
              exit={{
                opacity: 0,
                x: swipeDirection > 0 ? -30 : 30,
                scale: 0.98,
              }}
              transition={{ duration: 0.22, ease: [0.25, 1, 0.5, 1] }}
              style={{ width: "100%", height: "100%" }}
            >
              <Image
                src={images[currentImageIndex] || selectedApp.icon}
                alt={`${selectedApp.title} screenshot`}
                w="100%"
                h="100%"
                objectFit="cover"
                objectPosition="top center"
                bg="#050508"
                draggable={false}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Video / Screenshot Toggle Pill (If video exists) */}
        {hasVideo && (
          <Flex
            position="absolute"
            top="12px"
            left="50%"
            transform="translateX(-50%)"
            zIndex={20}
            bg="rgba(0, 0, 0, 0.75)"
            backdropFilter="blur(10px)"
            px={3}
            py={1}
            borderRadius="full"
            border="1px solid rgba(255, 255, 255, 0.2)"
            align="center"
            gap={1.5}
            cursor="pointer"
            onClick={(e) => {
              e.stopPropagation();
              setShowVideo((prev) => !prev);
            }}
            _hover={{ bg: "rgba(0, 0, 0, 0.9)" }}
          >
            {showVideo ? (
              <>
                <FiImage color="white" size={12} />
                <Text fontSize="10px" color="white" fontWeight="600">
                  Screenshots
                </Text>
              </>
            ) : (
              <>
                <FiPlay color="#38BDF8" size={12} />
                <Text fontSize="10px" color="white" fontWeight="600">
                  Watch Demo
                </Text>
              </>
            )}
          </Flex>
        )}
      </Box>

      {/* Bottom Floating Glassmorphic Pill Controller */}
      {!showVideo && images.length > 1 && (
        <Flex
          position="absolute"
          bottom="8px"
          left="50%"
          transform="translateX(-50%)"
          zIndex={25}
          bg="rgba(15, 15, 20, 0.82)"
          backdropFilter="blur(16px)"
          border="1px solid rgba(255, 255, 255, 0.15)"
          boxShadow="0 4px 20px rgba(0, 0, 0, 0.5)"
          px={3}
          py={1.5}
          borderRadius="full"
          align="center"
          gap={2}
          onClick={(e) => e.stopPropagation()}
        >
          <HStack spacing={1.5}>
            {images.map((_, idx) => (
              <Box
                key={idx}
                as="button"
                aria-label={`Go to screenshot ${idx + 1}`}
                w={idx === currentImageIndex ? "16px" : "6px"}
                h="6px"
                borderRadius="full"
                bg={
                  idx === currentImageIndex
                    ? "#38BDF8"
                    : "rgba(255, 255, 255, 0.35)"
                }
                boxShadow={
                  idx === currentImageIndex
                    ? "0 0 8px rgba(56, 189, 248, 0.8)"
                    : "none"
                }
                cursor="pointer"
                onClick={() => {
                  setSwipeDirection(idx > currentImageIndex ? 1 : -1);
                  setCurrentImageIndex(idx);
                }}
                _hover={{ bg: "white" }}
                transition="all 0.25s cubic-bezier(0.4, 0, 0.2, 1)"
              />
            ))}
          </HStack>

          <Text fontSize="9px" color="rgba(255, 255, 255, 0.5)" fontWeight="600" pl={1} borderLeft="1px solid rgba(255,255,255,0.15)">
            Tap to flip
          </Text>
        </Flex>
      )}
    </Box>
  );
};
