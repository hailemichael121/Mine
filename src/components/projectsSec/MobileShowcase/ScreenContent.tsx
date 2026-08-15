import React, { useState } from "react";
import { Box, Image, Flex, IconButton, Text } from "@chakra-ui/react";
import { motion, AnimatePresence } from "framer-motion";
import { FiChevronLeft, FiChevronRight, FiPlay, FiImage } from "react-icons/fi";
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

  const images = selectedApp?.images || [];
  const hasVideo = !!selectedApp?.video;

  const handleNextImage = () => {
    if (images.length === 0) return;
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  };

  const handlePrevImage = () => {
    if (images.length === 0) return;
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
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
    <Box w="100%" h="100%" position="relative" bg="#0A0A0C" overflow="hidden">
      {/* Native iOS Top Header Navigation Bar */}
      <Flex
        position="absolute"
        top="0"
        left="0"
        right="0"
        h="34px"
        px={3}
        bg="rgba(10, 10, 12, 0.85)"
        backdropFilter="blur(16px)"
        borderBottom="1px solid rgba(255, 255, 255, 0.08)"
        align="center"
        justify="space-between"
        zIndex={25}
      >
        <Flex
          align="center"
          gap={1}
          cursor="pointer"
          onClick={() => onAppSelect(0)}
          color="#38BDF8"
          _hover={{ opacity: 0.8 }}
        >
          <FiChevronLeft size={16} />
          <Text fontSize="xs" fontWeight="600">
            Back
          </Text>
        </Flex>
        <Text fontSize="xs" fontWeight="600" color="white" noOfLines={1} maxW="140px">
          {selectedApp.title}
        </Text>
        <Text fontSize="10px" color="rgba(255, 255, 255, 0.6)" fontWeight="600">
          {images.length > 0 ? `${currentImageIndex + 1}/${images.length}` : ""}
        </Text>
      </Flex>

      {/* Screen Media Viewport — Seamlessly fits the full phone frame */}
      <Box position="absolute" inset={0} pt="34px" overflow="hidden">
        <AnimatePresence mode="wait">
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
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              style={{ width: "100%", height: "100%" }}
            >
              <Image
                src={images[currentImageIndex] || selectedApp.icon}
                alt={`${selectedApp.title} screenshot`}
                w="100%"
                h="100%"
                objectFit="cover"
                objectPosition="top center"
                bg="#0A0A0C"
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Video / Screenshot Toggle Pill (If video exists) */}
        {hasVideo && (
          <Flex
            position="absolute"
            top="10px"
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
            onClick={() => setShowVideo((prev) => !prev)}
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

        {/* Carousel Controls */}
        {!showVideo && images.length > 1 && (
          <>
            <IconButton
              aria-label="Previous screenshot"
              icon={<FiChevronLeft />}
              size="xs"
              isRound
              position="absolute"
              left={2}
              top="50%"
              transform="translateY(-50%)"
              zIndex={20}
              bg="rgba(0, 0, 0, 0.6)"
              color="white"
              _hover={{ bg: "rgba(0, 0, 0, 0.9)" }}
              onClick={handlePrevImage}
            />
            <IconButton
              aria-label="Next screenshot"
              icon={<FiChevronRight />}
              size="xs"
              isRound
              position="absolute"
              right={2}
              top="50%"
              transform="translateY(-50%)"
              zIndex={20}
              bg="rgba(0, 0, 0, 0.6)"
              color="white"
              _hover={{ bg: "rgba(0, 0, 0, 0.9)" }}
              onClick={handleNextImage}
            />

            {/* Pagination Dots */}
            <Flex
              position="absolute"
              bottom="10px"
              left="50%"
              transform="translateX(-50%)"
              zIndex={20}
              gap={1.5}
              bg="rgba(0, 0, 0, 0.5)"
              backdropFilter="blur(8px)"
              px={2.5}
              py={1}
              borderRadius="full"
            >
              {images.map((_, idx) => (
                <Box
                  key={idx}
                  w={idx === currentImageIndex ? "12px" : "4px"}
                  h="4px"
                  borderRadius="full"
                  bg={idx === currentImageIndex ? "white" : "rgba(255, 255, 255, 0.4)"}
                  cursor="pointer"
                  onClick={() => setCurrentImageIndex(idx)}
                  transition="all 0.2s ease"
                />
              ))}
            </Flex>
          </>
        )}
      </Box>
    </Box>
  );
};
