import { Box, Text, VStack, Image, useColorMode } from "@chakra-ui/react";
import React, { useState } from "react";

interface ServiceSecCardProps {
  iconSrc: string;
  altText: string;
  titleText: string;
  serviceText: string;
}

const ServiceSecCard: React.FC<ServiceSecCardProps> = ({
  iconSrc,
  altText,
  serviceText,
  titleText,
}) => {
  const { colorMode } = useColorMode();
  const baseColor = colorMode === "light" ? "#262626" : "#FFFFFF";
  const surfaceColor = colorMode === "light" ? "#FFFFFF" : "#262626";

  const [rotation, setRotation] = useState({ x: 0, y: 0 });

  const handlePointerMove = (
    event: React.MouseEvent<HTMLDivElement, MouseEvent>,
  ) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;

    setRotation({
      x: (0.5 - y) * 8,
      y: (x - 0.5) * 10,
    });
  };

  const resetRotation = () => setRotation({ x: 0, y: 0 });

  return (
    <Box style={{ perspective: "1000px" }}>
      <Box
        bg={surfaceColor}
        borderRadius="2xl"
        p={{ base: 5, md: 6 }}
        border="1px solid"
        borderColor={baseColor}
        boxShadow={`0 22px 40px -32px ${baseColor}`}
        transition="transform 0.28s ease, box-shadow 0.28s ease"
        transform={`rotateX(${rotation.x}deg) rotateY(${rotation.y}deg) translateY(-3px)`}
        _hover={{
          boxShadow: `0 28px 50px -36px ${baseColor}`,
        }}
        onMouseMove={handlePointerMove}
        onMouseLeave={resetRotation}
        onBlur={resetRotation}
        textAlign="center"
        flex={1}
        minWidth={{ base: "100%", md: "280px" }}
        maxWidth={{ base: "100%", md: "300px" }}
        whiteSpace="normal"
        wordBreak="break-word"
      >
        <VStack spacing={4}>
          <Box
            boxSize={{ base: "64px", md: "72px" }}
            border="1px solid"
            borderColor={baseColor}
            borderRadius="full"
            p={3}
            bgGradient={
              colorMode === "light"
                ? "linear(to-br, blackAlpha.100, transparent)"
                : "linear(to-br, whiteAlpha.200, transparent)"
            }
          >
            <Image
              src={iconSrc}
              alt={altText}
              boxSize="100%"
              objectFit="contain"
              filter="grayscale(0.7)"
            />
          </Box>
          <Text fontSize="lg" fontWeight="bold" color={baseColor}>
            {titleText}
          </Text>
        </VStack>
        <Text fontSize="sm" color={baseColor} opacity={0.75}>
          {serviceText}
        </Text>
      </Box>
    </Box>
  );
};

export default ServiceSecCard;
