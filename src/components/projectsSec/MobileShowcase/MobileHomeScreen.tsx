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

      {/* Dock Bar at Bottom */}
      <Flex
        position="absolute"
        bottom="20px"
        left="50%"
        transform="translateX(-50%)"
        w="90%"
        px={3}
        py={2}
        borderRadius="24px"
        bg="rgba(255, 255, 255, 0.15)"
        backdropFilter="blur(20px)"
        border="1px solid rgba(255, 255, 255, 0.2)"
        justify="space-around"
        align="center"
      >
        {apps.slice(0, 4).map((app) => (
          <Box
            key={`dock-${app.id}`}
            w="44px"
            h="44px"
            borderRadius="12px"
            overflow="hidden"
            cursor="pointer"
            onClick={() => handleAppTap(app.id)}
            _hover={{ transform: "scale(1.1)" }}
            transition="all 0.15s ease"
            boxShadow="0 4px 12px rgba(0, 0, 0, 0.3)"
          >
            <Image src={app.icon} alt={app.title} w="100%" h="100%" objectFit="cover" />
          </Box>
        ))}
      </Flex>
    </Box>
  );
};
