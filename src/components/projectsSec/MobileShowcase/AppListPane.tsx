import React, { useEffect } from "react";
import {
  Box,
  VStack,
  HStack,
  Text,
  Image,
  Badge,
  useColorMode,
  Flex,
  Tag,
} from "@chakra-ui/react";
import { MobileProjectData } from "./ScreenContent";

interface Props {
  apps: MobileProjectData[];
  selectedAppId: number | null;
  onAppSelect: (id: number) => void;
}

export const AppListPane: React.FC<Props> = ({
  apps,
  selectedAppId,
  onAppSelect,
}) => {
  const { colorMode } = useColorMode();
  const baseColor = colorMode === "dark" ? "#FFFFFF" : "#262626";
  const surfaceColor = colorMode === "dark" ? "#262626" : "#FFFFFF";
  const activeBg =
    colorMode === "dark"
      ? "rgba(255, 255, 255, 0.1)"
      : "rgba(38, 38, 38, 0.08)";

  const selectedIndex = apps.findIndex((a) => a.id === selectedAppId);

  // Keyboard navigation (Up/Down arrow keys)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        const nextIdx = (selectedIndex + 1) % apps.length;
        onAppSelect(apps[nextIdx].id);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        const prevIdx = (selectedIndex - 1 + apps.length) % apps.length;
        onAppSelect(apps[prevIdx].id);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedIndex, apps, onAppSelect]);

  return (
    <VStack align="start" spacing={3} w="100%">
      <Flex justify="space-between" align="center" w="100%" px={1}>
        <Text
          fontSize="xs"
          fontWeight="700"
          color={baseColor}
          textTransform="uppercase"
          letterSpacing="0.06em"
        >
          📱 Mobile Applications
        </Text>
        <Badge
          borderRadius="full"
          px={2}
          py={0.5}
          variant="outline"
          borderColor={baseColor}
          color={baseColor}
        >
          {selectedIndex >= 0 ? `${selectedIndex + 1} of ${apps.length}` : `${apps.length} Apps`}
        </Badge>
      </Flex>

      <VStack spacing={2.5} w="100%" align="stretch">
        {apps.map((app) => {
          const isSelected = app.id === selectedAppId;
          return (
            <Box
              key={app.id}
              as="button"
              type="button"
              w="100%"
              textAlign="left"
              p={3}
              borderRadius="2xl"
              bg={isSelected ? activeBg : surfaceColor}
              border="1px solid"
              borderColor={isSelected ? baseColor : "transparent"}
              boxShadow={isSelected ? `0 10px 24px -14px ${baseColor}` : "none"}
              cursor="pointer"
              onClick={() => onAppSelect(app.id)}
              _hover={{ bg: activeBg, transform: "translateY(-1px)" }}
              transition="all 0.2s ease"
              position="relative"
            >
              <HStack spacing={3} align="center">
                <Box
                  w="42px"
                  h="42px"
                  borderRadius="12px"
                  overflow="hidden"
                  border="1px solid"
                  borderColor={baseColor}
                  flexShrink={0}
                >
                  <Image
                    src={app.icon}
                    alt={app.title}
                    w="100%"
                    h="100%"
                    objectFit="cover"
                  />
                </Box>
                <Box flex={1} minW={0}>
                  <HStack justify="space-between" align="center">
                    <Text
                      fontWeight="600"
                      fontSize="sm"
                      color={baseColor}
                      noOfLines={1}
                    >
                      {app.title}
                    </Text>
                    {app.status === "wip" && (
                      <Badge size="sm" colorScheme="amber">
                        WIP
                      </Badge>
                    )}
                  </HStack>
                  <HStack spacing={1.5} mt={0.5}>
                    <Tag
                      size="sm"
                      variant="subtle"
                      fontSize="10px"
                      borderRadius="full"
                    >
                      {app.tags[0]}
                    </Tag>
                    {app.tags[1] && (
                      <Tag
                        size="sm"
                        variant="subtle"
                        fontSize="10px"
                        borderRadius="full"
                      >
                        {app.tags[1]}
                      </Tag>
                    )}
                  </HStack>
                </Box>
              </HStack>
            </Box>
          );
        })}
      </VStack>
    </VStack>
  );
};
