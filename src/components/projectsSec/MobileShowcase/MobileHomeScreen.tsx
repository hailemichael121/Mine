import React, { useState } from "react";
import { Box, SimpleGrid, Image, Text, Flex } from "@chakra-ui/react";
import { motion } from "framer-motion";

export interface MobileAppItem {
  id: number;
  title: string;
  icon: string;
  status?: "live" | "wip";
}

export interface ExtraItem {
  id: string;
  type: "external-link";
  label: string;
  icon: string;
  href: string;
}

interface Props {
  apps: MobileAppItem[];
  extras: ExtraItem[];
  selectedAppId: number | null;
  onAppSelect: (id: number) => void;
}

export const MobileHomeScreen: React.FC<Props> = ({
  apps,
  extras,
  onAppSelect,
}) => {
  const [animatingId, setAnimatingId] = useState<number | string | null>(null);

  const handleAppTap = (id: number) => {
    setAnimatingId(id);
    setTimeout(() => {
      onAppSelect(id);
      setAnimatingId(null);
    }, 180);
  };

  const handleExtraTap = (href: string, id: string) => {
    setAnimatingId(id);
    setTimeout(() => {
      window.open(href, "_blank", "noopener,noreferrer");
      setAnimatingId(null);
    }, 150);
  };

  return (
    <Box
      w="100%"
      h="100%"
      p={4}
      pt={6}
      position="relative"
      overflow="hidden"
      style={{
        background:
          "linear-gradient(160deg, #1E1B4B 0%, #311042 35%, #0F172A 100%)",
      }}
    >
      {/* Decorative Gradient Wallpaper Blobs */}
      <Box
        position="absolute"
        top="-40px"
        right="-40px"
        w="160px"
        h="160px"
        borderRadius="full"
        bg="rgba(129, 140, 248, 0.25)"
        filter="blur(40px)"
        pointerEvents="none"
      />
      <Box
        position="absolute"
        bottom="-20px"
        left="-20px"
        w="140px"
        h="140px"
        borderRadius="full"
        bg="rgba(236, 72, 153, 0.2)"
        filter="blur(40px)"
        pointerEvents="none"
      />

      {/* iOS Push Notification Banner */}
      <motion.div
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, type: "spring", stiffness: 200, damping: 20 }}
      >
        <Flex
          mb={4}
          p={2.5}
          borderRadius="20px"
          bg="rgba(15, 23, 42, 0.75)"
          backdropFilter="blur(20px)"
          border="1px solid rgba(255, 255, 255, 0.2)"
          align="center"
          gap={2.5}
          cursor="pointer"
          onClick={() => apps.length > 0 && handleAppTap(apps[0].id)}
          boxShadow="0 10px 25px rgba(0,0,0,0.5)"
          position="relative"
          zIndex={5}
        >
          <Box w="32px" h="32px" borderRadius="10px" overflow="hidden" flexShrink={0}>
            <Image
              src={apps[0]?.icon || "/images/mobile/mezgebe_sbhat.png"}
              alt="Notification App Icon"
              w="100%"
              h="100%"
              objectFit="cover"
            />
          </Box>
          <Box flex={1} minW={0}>
            <Flex justify="space-between" align="center">
              <Text fontSize="10px" fontWeight="700" color="white" textTransform="uppercase" letterSpacing="0.05em">
                {apps[0]?.title || "Notification"}
              </Text>
              <Text fontSize="9px" color="rgba(255,255,255,0.6)">
                now
              </Text>
            </Flex>
            <Text fontSize="11px" color="rgba(255,255,255,0.9)" noOfLines={1}>
              Tap to open latest Ge&apos;ez chants &amp; study features
            </Text>
          </Box>
        </Flex>
      </motion.div>

      {/* Grid of Apps */}
      <SimpleGrid columns={4} spacingX={3} spacingY={5} position="relative" zIndex={2}>
        {apps.map((app) => {
          const isAnimating = animatingId === app.id;
          return (
            <Flex
              key={app.id}
              direction="column"
              align="center"
              cursor="pointer"
              onClick={() => handleAppTap(app.id)}
            >
              <motion.div
                animate={
                  isAnimating
                    ? { scale: [0.92, 1.06, 1] }
                    : { scale: 1 }
                }
                transition={{ duration: 0.18 }}
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
              >
                <Box
                  w="52px"
                  h="52px"
                  borderRadius="14px"
                  overflow="hidden"
                  bg="#1E293B"
                  boxShadow="0 8px 18px rgba(0, 0, 0, 0.4)"
                  position="relative"
                  border="1px solid rgba(255, 255, 255, 0.15)"
                >
                  <Image
                    src={app.icon}
                    alt={app.title}
                    w="100%"
                    h="100%"
                    objectFit="cover"
                  />
                  {app.status === "wip" && (
                    <Box
                      position="absolute"
                      top="2px"
                      right="2px"
                      w="8px"
                      h="8px"
                      borderRadius="full"
                      bg="#F59E0B"
                      border="1px solid black"
                    />
                  )}
                </Box>
              </motion.div>
              <Text
                mt={1.5}
                color="white"
                fontSize="10px"
                fontWeight="500"
                textAlign="center"
                noOfLines={1}
                textShadow="0 1px 3px rgba(0, 0, 0, 0.8)"
              >
                {app.title}
              </Text>
            </Flex>
          );
        })}

        {/* Extra App Items (App Store / Releases Link) */}
        {extras.map((extra) => {
          const isAnimating = animatingId === extra.id;
          return (
            <Flex
              key={extra.id}
              direction="column"
              align="center"
              cursor="pointer"
              onClick={() => handleExtraTap(extra.href, extra.id)}
            >
              <motion.div
                animate={
                  isAnimating
                    ? { scale: [0.92, 1.04, 1] }
                    : { scale: 1 }
                }
                transition={{ duration: 0.15 }}
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
              >
                <Box
                  w="52px"
                  h="52px"
                  borderRadius="14px"
                  overflow="hidden"
                  bg="linear-gradient(135deg, #0066FF, #0047BA)"
                  boxShadow="0 8px 18px rgba(0, 102, 255, 0.4)"
                  position="relative"
                  border="1px solid rgba(255, 255, 255, 0.25)"
                >
                  <Image
                    src={extra.icon}
                    alt={extra.label}
                    w="100%"
                    h="100%"
                    objectFit="cover"
                  />
                </Box>
              </motion.div>
              <Text
                mt={1.5}
                color="white"
                fontSize="10px"
                fontWeight="500"
                textAlign="center"
                noOfLines={1}
                textShadow="0 1px 3px rgba(0, 0, 0, 0.8)"
              >
                {extra.label}
              </Text>
            </Flex>
          );
        })}
      </SimpleGrid>

      {/* Dock Bar at Bottom (Authentic iOS Style) */}
      <Flex
        position="absolute"
        bottom="16px"
        left="50%"
        transform="translateX(-50%)"
        w="92%"
        px={3}
        py={2}
        borderRadius="26px"
        bg="rgba(255, 255, 255, 0.18)"
        backdropFilter="blur(24px)"
        border="1px solid rgba(255, 255, 255, 0.25)"
        justify="space-around"
        align="center"
        zIndex={10}
      >
        {/* Phone */}
        <Flex
          w="44px"
          h="44px"
          borderRadius="12px"
          bg="linear-gradient(135deg, #34C759, #248A3D)"
          align="center"
          justify="center"
          boxShadow="0 4px 12px rgba(0, 0, 0, 0.3)"
          cursor="pointer"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="white">
            <path d="M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2a1.003 1.003 0 011.02-.24c1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
          </svg>
        </Flex>
        {/* Safari */}
        <Flex
          w="44px"
          h="44px"
          borderRadius="12px"
          bg="linear-gradient(135deg, #007AFF, #0A53A8)"
          align="center"
          justify="center"
          boxShadow="0 4px 12px rgba(0, 0, 0, 0.3)"
          cursor="pointer"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
            <circle cx="12" cy="12" r="9"/>
            <polygon points="12,6 15,15 6,12 9,9" fill="white"/>
          </svg>
        </Flex>
        {/* Messages */}
        <Flex
          w="44px"
          h="44px"
          borderRadius="12px"
          bg="linear-gradient(135deg, #34C759, #28A745)"
          align="center"
          justify="center"
          boxShadow="0 4px 12px rgba(0, 0, 0, 0.3)"
          cursor="pointer"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="white">
            <path d="M20 2H4c-1.1 0-1.99.9-1.99 2L2 22l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"/>
          </svg>
        </Flex>
        {/* User First App */}
        {apps.length > 0 && (
          <Box
            w="44px"
            h="44px"
            borderRadius="12px"
            overflow="hidden"
            cursor="pointer"
            onClick={() => handleAppTap(apps[0].id)}
            boxShadow="0 4px 12px rgba(0, 0, 0, 0.3)"
          >
            <Image src={apps[0].icon} alt={apps[0].title} w="100%" h="100%" objectFit="cover" bg="#0F172A" />
          </Box>
        )}
      </Flex>
    </Box>
  );
};
