import React, { useMemo, useState } from "react";
import { Box, Flex, Grid, Image, Text, VStack } from "@chakra-ui/react";
import { AnimatePresence, motion } from "framer-motion";
import { FiExternalLink, FiGrid } from "react-icons/fi";

export interface MobileAppItem {
  id: number;
  title: string;
  icon: string;
  status?: "live" | "wip";
}

export interface ExtraItem {
  id: string;
  type: "external-link" | "app";
  label: string;
  icon: string;
  href?: string;
}

interface Props {
  apps: MobileAppItem[];
  extras: ExtraItem[];
  onAppSelect: (id: number) => void;
  onDoubleTapLock?: () => void;
}

const ICON_RADIUS = "22%"; // iOS "squircle" proportion for a rounded-square icon

/** Single app-icon tile: image, continuous-corner mask, subtle depth, WIP badge. */
const AppIcon: React.FC<{
  icon: string;
  title: string;
  status?: "live" | "wip";
  onClick?: () => void;
  size?: string;
}> = ({ icon, title, status, onClick, size = "56px" }) => (
  <VStack spacing={1.5} w="100%">
    <Box
      as={onClick ? "button" : "div"}
      onClick={(e) => {
        e.stopPropagation(); // prevent triggering wallpaper background double tap
        onClick?.();
      }}
      position="relative"
      w={size}
      h={size}
      borderRadius={ICON_RADIUS}
      overflow="hidden"
      boxShadow="0 3px 8px rgba(0,0,0,0.35), inset 0 0 0 0.5px rgba(255,255,255,0.15)"
      flexShrink={0}
    >
      <Image src={icon} alt={title} w="100%" h="100%" objectFit="cover" draggable={false} />
      {status === "wip" && (
        <Flex
          position="absolute"
          top="-3px"
          right="-3px"
          w="16px"
          h="16px"
          borderRadius="full"
          bg="#F59E0B"
          border="1.5px solid #050505"
          align="center"
          justify="center"
        >
          <Text fontSize="9px" fontWeight="800" color="white" lineHeight="1">
            !
          </Text>
        </Flex>
      )}
    </Box>
    <Text
      fontSize="11px"
      fontWeight="500"
      color="white"
      textShadow="0 1px 3px rgba(0,0,0,0.6)"
      noOfLines={1}
      textAlign="center"
      w="100%"
    >
      {title}
    </Text>
  </VStack>
);

export const MobileHomeScreen: React.FC<Props> = ({
  apps,
  extras,
  onAppSelect,
  onDoubleTapLock,
}) => {
  const [folderOpen, setFolderOpen] = useState(false);
  const lastTapRef = useState(() => ({ current: 0 }))[0];

  const handleWallpaperClick = () => {
    const now = Date.now();
    const DOUBLE_TAP_DELAY = 300;

    if (now - lastTapRef.current < DOUBLE_TAP_DELAY) {
      // Double tap on Home Screen wallpaper -> lock phone!
      onDoubleTapLock?.();
      lastTapRef.current = 0;
    } else {
      lastTapRef.current = now;
    }
  };

  // Group the "in progress" apps into a folder, like iOS groups related apps.
  const { folderApps, gridApps } = useMemo(() => {
    const wip = apps.filter((a) => a.status === "wip");
    const rest = apps.filter((a) => a.status !== "wip");
    // Only actually fold into a folder if there's more than one — a folder of one is pointless.
    if (wip.length > 1) return { folderApps: wip, gridApps: rest };
    return { folderApps: [] as MobileAppItem[], gridApps: apps };
  }, [apps]);

  const dockApps = gridApps.slice(0, 3);
  const dockExtra = extras[0];

  return (
    <Box
      w="100%"
      h="100%"
      position="relative"
      overflow="hidden"
      onClick={handleWallpaperClick}
      cursor="pointer"
    >
      {/* Scrollable icon surface */}
      <Box w="100%" h="100%" overflowY="auto" px="18px" pt="6px" pb="118px" sx={{ "&::-webkit-scrollbar": { display: "none" } }}>
        {/* Featured widget — the "iOS widget" touch: a 2-wide card summarizing the portfolio */}
        <Box
          w="100%"
          borderRadius="24px"
          bg="rgba(255,255,255,0.10)"
          backdropFilter="blur(20px)"
          border="0.5px solid rgba(255,255,255,0.15)"
          p={4}
          mb={5}
          boxShadow="0 8px 24px rgba(0,0,0,0.3)"
        >
          <Flex justify="space-between" align="center" mb={2}>
            <Text fontSize="11px" fontWeight="700" color="whiteAlpha.700" textTransform="uppercase" letterSpacing="0.06em">
              Portfolio
            </Text>
            <FiGrid size={12} color="rgba(255,255,255,0.6)" />
          </Flex>
          <Flex justify="space-between" align="flex-end">
            <Box>
              <Text fontSize="28px" fontWeight="700" color="white" lineHeight="1">
                {apps.length}
              </Text>
              <Text fontSize="11px" color="whiteAlpha.700" mt={1}>
                Apps shipped
              </Text>
            </Box>
            <Flex gap={-2}>
              {apps.slice(0, 4).map((a, idx) => (
                <Box
                  key={a.id}
                  w="26px"
                  h="26px"
                  borderRadius="30%"
                  overflow="hidden"
                  border="2px solid rgba(0,0,0,0.3)"
                  ml={idx === 0 ? 0 : "-8px"}
                  boxShadow="0 2px 6px rgba(0,0,0,0.4)"
                >
                  <Image src={a.icon} alt={a.title} w="100%" h="100%" objectFit="cover" />
                </Box>
              ))}
            </Flex>
          </Flex>
        </Box>

        {/* App grid — 4 columns, iOS spacing */}
        <Grid templateColumns="repeat(4, 1fr)" columnGap="14px" rowGap="18px">
          {/* Grouped folder tile (only rendered if there's something to group) */}
          {folderApps.length > 0 && (
            <VStack spacing={1.5} w="100%">
              <Box
                as="button"
                onClick={() => setFolderOpen(true)}
                w="56px"
                h="56px"
                borderRadius={ICON_RADIUS}
                bg="rgba(255,255,255,0.14)"
                backdropFilter="blur(6px)"
                p="6px"
                display="grid"
                gridTemplateColumns="1fr 1fr"
                gap="4px"
                boxShadow="inset 0 0 0 0.5px rgba(255,255,255,0.2)"
              >
                {folderApps.slice(0, 4).map((a) => (
                  <Box key={a.id} borderRadius="30%" overflow="hidden">
                    <Image src={a.icon} alt={a.title} w="100%" h="100%" objectFit="cover" />
                  </Box>
                ))}
                {/* pad empty cells so the mini-grid always looks like 2x2 */}
                {Array.from({ length: Math.max(0, 4 - folderApps.length) }).map((_, i) => (
                  <Box key={`pad-${i}`} borderRadius="30%" bg="rgba(255,255,255,0.06)" />
                ))}
              </Box>
              <Text fontSize="11px" fontWeight="500" color="white" textShadow="0 1px 3px rgba(0,0,0,0.6)">
                In Progress
              </Text>
            </VStack>
          )}

          {gridApps.map((app) => (
            <AppIcon
              key={app.id}
              icon={app.icon}
              title={app.title}
              status={app.status}
              onClick={() => onAppSelect(app.id)}
            />
          ))}
        </Grid>

        {/* Page indicator dots — decorative, matches multi-page iOS home screens */}
        <Flex justify="center" gap="6px" mt={6}>
          <Box w="6px" h="6px" borderRadius="full" bg="white" />
          <Box w="6px" h="6px" borderRadius="full" bg="whiteAlpha.400" />
        </Flex>
      </Box>

      {/* Dock — frosted glass bar pinned above the home indicator */}
      <Flex
        position="absolute"
        bottom="14px"
        left="16px"
        right="16px"
        h="84px"
        borderRadius="30px"
        bg="rgba(255,255,255,0.16)"
        backdropFilter="blur(24px)"
        border="0.5px solid rgba(255,255,255,0.18)"
        align="center"
        justify="space-evenly"
        px={3}
        boxShadow="0 10px 30px rgba(0,0,0,0.35)"
        zIndex={5}
      >
        {dockApps.map((app) => (
          <Box key={app.id} as="button" onClick={() => onAppSelect(app.id)}>
            <Box
              w="56px"
              h="56px"
              borderRadius={ICON_RADIUS}
              overflow="hidden"
              boxShadow="0 3px 8px rgba(0,0,0,0.35)"
            >
              <Image src={app.icon} alt={app.title} w="100%" h="100%" objectFit="cover" />
            </Box>
          </Box>
        ))}
        {dockExtra && (
          <Box
            as="a"
            href={dockExtra.href}
            target="_blank"
            rel="noopener noreferrer"
            w="56px"
            h="56px"
            borderRadius={ICON_RADIUS}
            overflow="hidden"
            bg="#1F2937"
            display="flex"
            alignItems="center"
            justifyContent="center"
            boxShadow="0 3px 8px rgba(0,0,0,0.35)"
          >
            {dockExtra.icon ? (
              <Image src={dockExtra.icon} alt={dockExtra.label} w="60%" h="60%" objectFit="contain" />
            ) : (
              <FiExternalLink color="white" size={20} />
            )}
          </Box>
        )}
      </Flex>

      {/* Folder overlay — tapping the grouped tile expands it like real iOS */}
      <AnimatePresence>
        {folderOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: "absolute",
              inset: 0,
              background: "rgba(0,0,0,0.55)",
              backdropFilter: "blur(6px)",
              zIndex: 50,
            }}
            onClick={() => setFolderOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ type: "spring", stiffness: 280, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                position: "absolute",
                top: "18%",
                left: "8%",
                right: "8%",
                borderRadius: "28px",
                background: "rgba(50,50,54,0.55)",
                backdropFilter: "blur(30px)",
                padding: "22px 16px",
              }}
            >
              <Text fontSize="13px" fontWeight="600" color="white" textAlign="center" mb={4}>
                In Progress
              </Text>
              <Grid templateColumns="repeat(3, 1fr)" gap="16px">
                {folderApps.map((app) => (
                  <AppIcon
                    key={app.id}
                    icon={app.icon}
                    title={app.title}
                    status={app.status}
                    onClick={() => {
                      setFolderOpen(false);
                      onAppSelect(app.id);
                    }}
                  />
                ))}
              </Grid>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Box>
  );
};

export default MobileHomeScreen;
