import React from "react";
import {
  Box,
  Heading,
  Text,
  HStack,
  VStack,
  Tag,
  Button,
  Image,
  Badge,
  useColorMode,
  Icon,
  Flex,
} from "@chakra-ui/react";
import { FiDownload, FiCheckCircle, FiChevronLeft, FiChevronRight, FiGrid } from "react-icons/fi";
import { BsGithub } from "react-icons/bs";
import { MobileProjectData } from "./ScreenContent";

interface Props {
  selectedApp: MobileProjectData | null;
  onNextApp: () => void;
  onPrevApp: () => void;
  onHomeClick: () => void;
}

export const AppDetailsPane: React.FC<Props> = ({
  selectedApp,
  onNextApp,
  onPrevApp,
  onHomeClick,
}) => {
  const { colorMode } = useColorMode();
  const baseColor = colorMode === "dark" ? "#FFFFFF" : "#262626";
  const subtleBg =
    colorMode === "dark" ? "rgba(255, 255, 255, 0.05)" : "rgba(38, 38, 38, 0.05)";

  if (!selectedApp) {
    return (
      <Box
        p={{ base: 5, md: 6 }}
        borderRadius="3xl"
        border="1px dashed"
        borderColor={baseColor}
        opacity={0.8}
        bg={subtleBg}
        textAlign="center"
      >
        <Icon as={FiGrid} boxSize={8} color={baseColor} mb={3} opacity={0.6} />
        <Heading size="md" mb={2} color={baseColor}>
          Interactive Virtual Mobile Showcase
        </Heading>
        <Text color={baseColor} opacity={0.7} fontSize="sm" mb={4}>
          Tap any app icon on the 3D iPhone screen or select from the list on the right to preview live features and details.
        </Text>
        <Tag size="md" variant="outline" borderColor={baseColor} color={baseColor}>
          5 Mobile Apps Included
        </Tag>
      </Box>
    );
  }

  return (
    <VStack align="start" spacing={5} w="100%">
      {/* App Header & Icon */}
      <HStack spacing={4} align="center" w="100%">
        <Box
          w="64px"
          h="64px"
          borderRadius="20px"
          overflow="hidden"
          border="1px solid"
          borderColor={baseColor}
          boxShadow={`0 12px 24px -12px ${baseColor}`}
          flexShrink={0}
        >
          <Image
            src={selectedApp.icon}
            alt={selectedApp.title}
            w="100%"
            h="100%"
            objectFit="cover"
          />
        </Box>
        <Box flex={1}>
          <HStack spacing={2} mb={1}>
            <Badge
              borderRadius="full"
              px={2.5}
              py={0.5}
              fontSize="xs"
              bg={selectedApp.status === "wip" ? "#F59E0B" : "#10B981"}
              color="white"
            >
              {selectedApp.status === "wip" ? "In Progress" : "Live Release"}
            </Badge>
          </HStack>
          <Heading size="md" color={baseColor} noOfLines={1}>
            {selectedApp.title}
          </Heading>
        </Box>
      </HStack>

      {/* Tech Tags */}
      <HStack spacing={2} flexWrap="wrap">
        {selectedApp.tags.map((tag, idx) => (
          <Tag
            key={idx}
            size="sm"
            variant="outline"
            borderColor={baseColor}
            color={baseColor}
            borderRadius="full"
          >
            {tag}
          </Tag>
        ))}
      </HStack>

      {/* Description */}
      <Text color={baseColor} opacity={0.8} fontSize="sm" lineHeight="relaxed">
        {selectedApp.description}
      </Text>

      {/* Key Features */}
      {selectedApp.features.length > 0 && (
        <Box w="100%">
          <Text
            fontSize="xs"
            fontWeight="700"
            color={baseColor}
            textTransform="uppercase"
            letterSpacing="0.06em"
            mb={2}
          >
            ✨ Key Highlights
          </Text>
          <VStack align="start" spacing={1.5}>
            {selectedApp.features.map((feature, idx) => (
              <HStack key={idx} spacing={2} align="center">
                <Icon as={FiCheckCircle} boxSize={3.5} color="#10B981" />
                <Text fontSize="xs" color={baseColor} opacity={0.85}>
                  {feature}
                </Text>
              </HStack>
            ))}
          </VStack>
        </Box>
      )}

      {/* Action Buttons (Download APK, GitHub, PlayStore) */}
      <VStack spacing={2.5} w="100%" pt={2}>
        {selectedApp.apkLink && (
          <Button
            as="a"
            href={selectedApp.apkLink}
            target="_blank"
            rel="noopener noreferrer"
            w="100%"
            leftIcon={<FiDownload />}
            borderRadius="full"
            bg={baseColor}
            color={colorMode === "dark" ? "#262626" : "#FFFFFF"}
            _hover={{ opacity: 0.9, transform: "translateY(-1px)" }}
            size="md"
          >
            Download APK Release
          </Button>
        )}

        <HStack spacing={2} w="100%">
          {selectedApp.sourceLink && (
            <Button
              as="a"
              href={selectedApp.sourceLink}
              target="_blank"
              rel="noopener noreferrer"
              flex={1}
              leftIcon={<BsGithub />}
              variant="outline"
              borderColor={baseColor}
              color={baseColor}
              borderRadius="full"
              size="sm"
            >
              GitHub Code
            </Button>
          )}

          {selectedApp.playStoreLink && (
            <Button
              as="a"
              href={selectedApp.playStoreLink}
              target="_blank"
              rel="noopener noreferrer"
              flex={1}
              variant="outline"
              borderColor={baseColor}
              color={baseColor}
              borderRadius="full"
              size="sm"
            >
              Play Store
            </Button>
          )}
        </HStack>
      </VStack>

      {/* Controls Bar (Prev/Next/Home) */}
      <Flex justify="space-between" align="center" w="100%" pt={3} borderTop="1px solid" borderColor={subtleBg}>
        <Button
          size="xs"
          variant="ghost"
          leftIcon={<FiChevronLeft />}
          onClick={onPrevApp}
          color={baseColor}
        >
          Previous
        </Button>
        <Button
          size="xs"
          variant="ghost"
          leftIcon={<FiGrid />}
          onClick={onHomeClick}
          color={baseColor}
        >
          Home Screen
        </Button>
        <Button
          size="xs"
          variant="ghost"
          rightIcon={<FiChevronRight />}
          onClick={onNextApp}
          color={baseColor}
        >
          Next
        </Button>
      </Flex>
    </VStack>
  );
};
