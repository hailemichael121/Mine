import React, { useRef, useState, useEffect } from "react";
import { Box, Flex, Text, Icon, useColorMode } from "@chakra-ui/react";
import { motion } from "framer-motion";
import { FiWifi, FiBatteryCharging } from "react-icons/fi";
import { FRAME_CONFIG } from "./frameConfig";
import { useTilt } from "./useTilt";

interface Props {
  children: React.ReactNode;
  onHomeBarTap?: () => void;
}

export const IPhoneFrame: React.FC<Props> = ({ children, onHomeBarTap }) => {
  const { colorMode } = useColorMode();
  const containerRef = useRef<HTMLDivElement>(null);
  const { rotateX, rotateY, pointerPos, isSupported } = useTilt(containerRef);

  const [currentTime, setCurrentTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const hours = now.getHours().toString().padStart(2, "0");
      const minutes = now.getMinutes().toString().padStart(2, "0");
      setCurrentTime(`${hours}:${minutes}`);
    };

    updateTime();
    const interval = setInterval(updateTime, 10000);
    return () => clearInterval(interval);
  }, []);

  const bezelBorderColor = colorMode === "light" ? "#D1D5DB" : "#404040";
  const frameOuterBg =
    colorMode === "light"
      ? "linear-gradient(145deg, #F9FAFB, #E5E7EB)"
      : "linear-gradient(145deg, #1F2937, #111827)";
  const bezelInnerShadow =
    colorMode === "light"
      ? "inset 0 0 0 2px rgba(255,255,255,0.8), 0 30px 60px -15px rgba(0,0,0,0.3)"
      : "inset 0 0 0 2px rgba(255,255,255,0.1), 0 30px 60px -15px rgba(0,0,0,0.7)";

  return (
    <Box
      ref={containerRef}
      position="relative"
      mx="auto"
      w={FRAME_CONFIG.width}
      h={FRAME_CONFIG.height}
      style={{ perspective: 1000 }}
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
        {/* Main Phone Frame Container */}
        <Box
          position="relative"
          w="100%"
          h="100%"
          borderRadius={FRAME_CONFIG.borderRadius}
          p={FRAME_CONFIG.bezelWidth}
          bg={frameOuterBg}
          border="3px solid"
          borderColor={bezelBorderColor}
          boxShadow={bezelInnerShadow}
          overflow="hidden"
        >
          {/* Inner Screen Area */}
          <Box
            position="relative"
            w="100%"
            h="100%"
            borderRadius="40px"
            bg={colorMode === "light" ? "#0F172A" : "#000000"}
            overflow="hidden"
          >
            {/* Status Bar (Live Clock + Battery + Wi-Fi) */}
            <Flex
              position="absolute"
              top="0"
              left="0"
              right="0"
              height="44px"
              px={6}
              align="center"
              justify="space-between"
              zIndex={30}
              color="white"
              pointerEvents="none"
              fontSize="xs"
              fontWeight="600"
            >
              {/* Clock */}
              <Text fontSize="xs" fontWeight="700" letterSpacing="-0.02em">
                {currentTime || "09:41"}
              </Text>

              {/* Dynamic Island Notch */}
              <Flex
                position="absolute"
                top={FRAME_CONFIG.dynamicIsland.top}
                left="50%"
                transform="translateX(-50%)"
                w={FRAME_CONFIG.dynamicIsland.width}
                h={FRAME_CONFIG.dynamicIsland.height}
                borderRadius={FRAME_CONFIG.dynamicIsland.borderRadius}
                bg="black"
                align="center"
                justify="space-between"
                px={3}
                boxShadow="0 2px 8px rgba(0,0,0,0.8)"
                pointerEvents="auto"
              >
                <Box w="10px" h="10px" borderRadius="full" bg="#1E293B" />
                <Box w="12px" h="12px" borderRadius="full" bg="#0F172A" border="1px solid #334155" />
              </Flex>

              {/* Status Icons */}
              <Flex align="center" gap={2}>
                <Text fontSize="10px" fontWeight="800">5G</Text>
                <Icon as={FiWifi} boxSize={3.5} />
                <Icon as={FiBatteryCharging} boxSize={4} />
              </Flex>
            </Flex>

            {/* Screen Content Container */}
            <Box position="relative" w="100%" h="100%" pt="44px" pb="24px">
              {children}
            </Box>

            {/* Home Bar Indicator */}
            <Box
              position="absolute"
              bottom={FRAME_CONFIG.homeBar.bottom}
              left="50%"
              transform="translateX(-50%)"
              w={FRAME_CONFIG.homeBar.width}
              h={FRAME_CONFIG.homeBar.height}
              borderRadius={FRAME_CONFIG.homeBar.borderRadius}
              bg="rgba(255, 255, 255, 0.7)"
              zIndex={40}
              cursor="pointer"
              onClick={onHomeBarTap}
              _hover={{ bg: "rgba(255, 255, 255, 0.95)", transform: "translateX(-50%) scaleX(1.1)" }}
              transition="all 0.2s ease"
            />

            {/* Dynamic Glass Reflection Overlay */}
            {isSupported && (
              <Box
                position="absolute"
                inset={0}
                zIndex={35}
                pointerEvents="none"
                style={{
                  background: `radial-gradient(circle at ${pointerPos.x}% ${pointerPos.y}%, rgba(255, 255, 255, 0.18) 0%, rgba(255, 255, 255, 0.03) 45%, transparent 70%)`,
                  mixBlendMode: "overlay",
                }}
              />
            )}
          </Box>
        </Box>
      </motion.div>
    </Box>
  );
};
