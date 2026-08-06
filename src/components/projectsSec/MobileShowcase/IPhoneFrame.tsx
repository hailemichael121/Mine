import React, { useRef, useState, useEffect } from "react";
import { Box, Flex, Text, useColorMode } from "@chakra-ui/react";
import { motion } from "framer-motion";
import { FRAME_CONFIG } from "./frameConfig";
import { useTilt } from "./useTilt";

interface Props {
  children: React.ReactNode;
  isLocked: boolean;
  isHomeScreen: boolean;
  onLockToggle: (locked: boolean) => void;
  onHomeBarTap?: () => void;
}

/** Ascending signal-strength bars, drawn to match the iOS status bar glyph. */
const SignalBars: React.FC = () => (
  <svg width="18" height="12" viewBox="0 0 18 12" fill="none">
    {[0, 1, 2, 3].map((i) => (
      <rect
        key={i}
        x={i * 4.5}
        y={12 - (i + 1) * 2.6}
        width="3.2"
        height={(i + 1) * 2.6}
        rx="0.8"
        fill="white"
      />
    ))}
  </svg>
);

const WifiIcon: React.FC = () => (
  <svg width="16" height="12" viewBox="0 0 16 12" fill="none">
    <path
      d="M8 10.2a1.1 1.1 0 1 1 0-2.2 1.1 1.1 0 0 1 0 2.2Z"
      fill="white"
    />
    <path
      d="M5.1 7.3a4.2 4.2 0 0 1 5.8 0"
      stroke="white"
      strokeWidth="1.4"
      strokeLinecap="round"
      fill="none"
    />
    <path
      d="M2.6 4.9a7.8 7.8 0 0 1 10.8 0"
      stroke="white"
      strokeWidth="1.4"
      strokeLinecap="round"
      fill="none"
      opacity="0.95"
    />
  </svg>
);

/** Real iOS battery glyph: rounded outline, small cap, filled level — no charging bolt unless charging. */
const BatteryIcon: React.FC<{ level?: number; charging?: boolean }> = ({
  level = 0.82,
  charging = false,
}) => (
  <Flex align="center" gap="2px">
    <svg width="25" height="13" viewBox="0 0 25 13" fill="none">
      <rect
        x="1"
        y="1"
        width="21"
        height="11"
        rx="3.2"
        stroke="white"
        strokeOpacity="0.5"
        strokeWidth="1"
        fill="none"
      />
      <rect
        x="2.5"
        y="2.5"
        width={Math.max(0, 18 * level)}
        height="8"
        rx="2"
        fill="white"
      />
      <rect x="23.2" y="4.2" width="1.6" height="4.6" rx="0.8" fill="white" fillOpacity="0.5" />
    </svg>
    {charging && (
      <Box as="span" fontSize="10px" color="white" lineHeight="1">
        ⚡
      </Box>
    )}
  </Flex>
);

export const IPhoneFrame: React.FC<Props> = ({
  children,
  isLocked,
  isHomeScreen,
  onLockToggle,
  onHomeBarTap,
}) => {
  const { colorMode } = useColorMode();
  const containerRef = useRef<HTMLDivElement>(null);
  const { rotateX, rotateY, pointerPos, isSupported } = useTilt(containerRef);
  const [currentTime, setCurrentTime] = useState("");
  const [currentDate, setCurrentDate] = useState("");
  const lastTapRef = useRef<number>(0);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const hours = now.getHours().toString().padStart(2, "0");
      const minutes = now.getMinutes().toString().padStart(2, "0");
      setCurrentTime(`${hours}:${minutes}`);

      const options: Intl.DateTimeFormatOptions = {
        weekday: "long",
        month: "long",
        day: "numeric",
      };
      setCurrentDate(now.toLocaleDateString("en-US", options));
    };

    updateTime();
    const interval = setInterval(updateTime, 10000);
    return () => clearInterval(interval);
  }, []);

  const handleScreenClick = () => {
    const now = Date.now();
    const DOUBLE_TAP_DELAY = 300;

    if (now - lastTapRef.current < DOUBLE_TAP_DELAY) {
      // Double tap detected -> Lock screen ONLY if currently on the Home Screen!
      if (isHomeScreen) {
        onLockToggle(true);
      }
      lastTapRef.current = 0;
    } else {
      lastTapRef.current = now;
      if (isLocked) {
        // Single tap when screen is locked -> wake up screen
        onLockToggle(false);
      }
    }
  };

  // Brushed-titanium shell, matching the real Pro finish in each color mode.
  const frameOuterBg =
    colorMode === "light"
      ? "linear-gradient(155deg, #E4E4E7 0%, #C9CACD 35%, #B9BABD 55%, #DCDDE0 100%)"
      : "linear-gradient(155deg, #3A3A3C 0%, #232325 35%, #19191B 55%, #2C2C2E 100%)";
  const bezelInnerShadow =
    colorMode === "light"
      ? "inset 0 0 0 1px rgba(255,255,255,0.6), inset 0 1px 2px rgba(255,255,255,0.8), 0 30px 60px -15px rgba(0,0,0,0.35)"
      : "inset 0 0 0 1px rgba(255,255,255,0.06), inset 0 1px 1px rgba(255,255,255,0.12), 0 30px 60px -15px rgba(0,0,0,0.8)";

  // Base tone behind the flowing-line wallpaper artwork — deep black-to-charcoal, no color.
  const wallpaperBg = "linear-gradient(165deg, #050505 0%, #0E0E10 50%, #030303 100%)";

  const sideButtonStyle = (colorMode: string) => ({
    bg: colorMode === "light" ? "#B9BABD" : "#232325",
    boxShadow:
      colorMode === "light"
        ? "inset 0 0 0 1px rgba(255,255,255,0.5)"
        : "inset 0 0 0 1px rgba(255,255,255,0.05)",
  });

  return (
    <Box
      ref={containerRef}
      position="relative"
      mx="auto"
      w={FRAME_CONFIG.width}
      h={FRAME_CONFIG.height}
      style={{ perspective: 1200 }}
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
        {/* Physical side controls — purely decorative, sit outside the shell edge */}
        <Box
          position="absolute"
          left="-2px"
          top={FRAME_CONFIG.sideButtons.action.top}
          w="3px"
          h={FRAME_CONFIG.sideButtons.action.height}
          borderRadius="2px"
          {...sideButtonStyle(colorMode)}
        />
        <Box
          position="absolute"
          left="-2px"
          top={FRAME_CONFIG.sideButtons.volumeUp.top}
          w="3px"
          h={FRAME_CONFIG.sideButtons.volumeUp.height}
          borderRadius="2px"
          {...sideButtonStyle(colorMode)}
        />
        <Box
          position="absolute"
          left="-2px"
          top={FRAME_CONFIG.sideButtons.volumeDown.top}
          w="3px"
          h={FRAME_CONFIG.sideButtons.volumeDown.height}
          borderRadius="2px"
          {...sideButtonStyle(colorMode)}
        />
        <Box
          position="absolute"
          right="-2px"
          top={FRAME_CONFIG.sideButtons.power.top}
          w="3px"
          h={FRAME_CONFIG.sideButtons.power.height}
          borderRadius="2px"
          {...sideButtonStyle(colorMode)}
        />

        {/* Main Phone Frame Container */}
        <Box
          position="relative"
          w="100%"
          h="100%"
          borderRadius={FRAME_CONFIG.borderRadius}
          p={FRAME_CONFIG.bezelWidth}
          bg={frameOuterBg}
          boxShadow={bezelInnerShadow}
          overflow="hidden"
          onClick={handleScreenClick}
        >
          {/* Inner Screen Area */}
          <Box
            position="relative"
            w="100%"
            h="100%"
            borderRadius={FRAME_CONFIG.screenRadius}
            bg={wallpaperBg}
            overflow="hidden"
          >
            {/* Wallpaper artwork — thin flowing monochrome ribbons, iOS-default style */}
            <Box position="absolute" inset={0} zIndex={0} pointerEvents="none">
              <svg
                width="100%"
                height="100%"
                viewBox="0 0 393 852"
                preserveAspectRatio="xMidYMid slice"
                style={{ display: "block" }}
              >
                <defs>
                  <linearGradient id="ribbonA" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
                    <stop offset="45%" stopColor="#FFFFFF" stopOpacity="0.55" />
                    <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
                  </linearGradient>
                  <linearGradient id="ribbonB" x1="1" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#B9B9BE" stopOpacity="0" />
                    <stop offset="50%" stopColor="#B9B9BE" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="#B9B9BE" stopOpacity="0" />
                  </linearGradient>
                  <linearGradient id="ribbonC" x1="0" y1="1" x2="1" y2="0">
                    <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
                    <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.22" />
                    <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
                  </linearGradient>
                  <filter id="softBlur" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="6" />
                  </filter>
                </defs>

                {/* Wide soft ambient sheen so the lines have something to catch */}
                <ellipse cx="196" cy="260" rx="260" ry="340" fill="#FFFFFF" opacity="0.03" />

                {/* Thin flowing ribbon strands, silk-like curves */}
                <path
                  d="M -40 620 C 60 520, 120 720, 220 600 S 420 420, 520 520"
                  stroke="url(#ribbonA)"
                  strokeWidth="2.5"
                  fill="none"
                  filter="url(#softBlur)"
                />
                <path
                  d="M -40 640 C 70 545, 130 735, 235 618 S 430 445, 530 540"
                  stroke="url(#ribbonA)"
                  strokeWidth="1"
                  fill="none"
                />
                <path
                  d="M -60 380 C 40 300, 140 470, 260 360 S 470 220, 560 300"
                  stroke="url(#ribbonB)"
                  strokeWidth="3"
                  fill="none"
                  filter="url(#softBlur)"
                />
                <path
                  d="M -20 180 C 100 90, 180 260, 300 160 S 480 40, 600 120"
                  stroke="url(#ribbonC)"
                  strokeWidth="2"
                  fill="none"
                  filter="url(#softBlur)"
                />
                <path
                  d="M -30 760 C 90 700, 160 830, 280 750 S 460 640, 560 700"
                  stroke="url(#ribbonB)"
                  strokeWidth="1.4"
                  fill="none"
                />

                {/* Faint film-grain vignette to keep it from looking flat/vector */}
                <rect x="0" y="0" width="393" height="852" fill="black" opacity="0.12" />
              </svg>
            </Box>

            {/* Status Bar */}
            <Flex
              position="absolute"
              top="0"
              left="0"
              right="0"
              height="47px"
              px="22px"
              align="center"
              justify="space-between"
              zIndex={30}
              color="white"
              pointerEvents="none"
            >
              <Text fontSize="15px" fontWeight="600" letterSpacing="-0.01em" style={{ fontFeatureSettings: "'tnum'" }}>
                {currentTime || "9:41"}
              </Text>
              <Flex align="center" gap="5px">
                <SignalBars />
                <WifiIcon />
                <BatteryIcon level={0.82} />
              </Flex>
            </Flex>

            {/* Dynamic Island */}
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
              justify="center"
              gap="10px"
              boxShadow="inset 0 0 0 1px rgba(255,255,255,0.04)"
              zIndex={31}
              pointerEvents="none"
            >
              {/* Front camera */}
              <Box
                w="8px"
                h="8px"
                borderRadius="full"
                bg="radial-gradient(circle at 35% 35%, #2a3a55, #05070c 70%)"
              />
              {/* Sensor cluster */}
              <Box w="6px" h="6px" borderRadius="full" bg="#0a0a0c" />
            </Flex>

            {/* Always-On Display / Lock Screen Overlay (Toggled by Double-Tap on Home Screen, Woken by Single-Tap or App List) */}
            {isLocked ? (
              <Flex
                position="absolute"
                inset={0}
                zIndex={50}
                bg="#050507"
                direction="column"
                align="center"
                justify="center"
                px={4}
                cursor="pointer"
              >
                <Text
                  fontSize="13px"
                  fontWeight="600"
                  color="rgba(255, 255, 255, 0.85)"
                  letterSpacing="0.02em"
                  mb={2}
                  fontFamily='-apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", system-ui, sans-serif'
                  textTransform="uppercase"
                >
                  {currentDate || "Thursday, August 6"}
                </Text>
                <Text
                  fontSize={{ base: "64px", sm: "76px" }}
                  fontWeight="900"
                  color="white"
                  lineHeight="0.95"
                  letterSpacing="-0.04em"
                  fontFamily='-apple-system, BlinkMacSystemFont, "SF Pro Rounded", "SF Pro Display", system-ui, sans-serif'
                  textShadow="0 4px 30px rgba(0,0,0,0.8)"
                  mb={8}
                  style={{ fontFeatureSettings: "'tnum'", fontVariantNumeric: "tabular-nums" }}
                >
                  {currentTime || "09:41"}
                </Text>

                <Text
                  fontSize="11px"
                  fontWeight="500"
                  color="rgba(255, 255, 255, 0.5)"
                  position="absolute"
                  bottom="36px"
                  fontFamily='-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif'
                >
                  Single tap screen or select app to wake
                </Text>
              </Flex>
            ) : (
              /* Screen Content Container */
              <Box position="relative" zIndex={1} w="100%" h="100%" pt="47px" pb="26px">
                {children}
              </Box>
            )}

            {/* Home Bar Indicator */}
            <Box
              position="absolute"
              bottom={FRAME_CONFIG.homeBar.bottom}
              left="50%"
              transform="translateX(-50%)"
              w={FRAME_CONFIG.homeBar.width}
              h={FRAME_CONFIG.homeBar.height}
              borderRadius={FRAME_CONFIG.homeBar.borderRadius}
              bg="rgba(255, 255, 255, 0.85)"
              zIndex={40}
              cursor="pointer"
              onClick={onHomeBarTap}
              _hover={{ bg: "rgba(255, 255, 255, 1)" }}
              _active={{ opacity: 0.6 }}
              transition="background 0.15s ease"
            />

            {/* Dynamic Glass Reflection Overlay */}
            {isSupported && (
              <Box
                position="absolute"
                inset={0}
                zIndex={35}
                pointerEvents="none"
                style={{
                  background: `radial-gradient(circle at ${pointerPos.x}% ${pointerPos.y}%, rgba(255, 255, 255, 0.14) 0%, rgba(255, 255, 255, 0.02) 45%, transparent 70%)`,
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
