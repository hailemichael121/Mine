import React, { useEffect } from "react";
import { Box, Heading, Text, Image, useColorMode, chakra } from "@chakra-ui/react";
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";

interface ResumeSecCardProps {
  title?: string;
  subtitle?: React.ReactNode;
  dateRange?: string;
  description?: React.ReactNode;
  icon?: React.ReactNode;
  logoSrc?: string;
  logoAlt?: string;
  logoTop?: string | object;
  logoRight?: string | object;
  logoTransform?: string | object;
  logoFade?: boolean | "left" | "around";
  logoSize?: { base?: string; md?: string };
  logoOpacity?: number;
  variant?: "education" | "work" | "skills";
}

const getLogoMask = (logoFade: boolean | "left" | "around" | undefined) => {
  if (!logoFade) return undefined;

  if (logoFade === "around") {
    return {
      maskImage:
        "radial-gradient(ellipse 68% 68% at 55% 50%, black 35%, transparent 78%)",
      WebkitMaskImage:
        "radial-gradient(ellipse 68% 68% at 55% 50%, black 35%, transparent 78%)",
    };
  }

  return {
    maskImage:
      "linear-gradient(to right, transparent 0%, black 42%, black 100%)",
    WebkitMaskImage:
      "linear-gradient(to right, transparent 0%, black 42%, black 100%)",
  };
};

const ResumeSecCard: React.FC<ResumeSecCardProps> = ({
  title,
  subtitle,
  dateRange,
  description,
  icon,
  logoSrc,
  logoAlt = "Institution logo",
  logoTop = "50%",
  logoRight,
  logoTransform = "translateY(-50%)",
  logoFade = true,
  logoSize,
  logoOpacity,
  variant = "work",
}) => {
  const { colorMode } = useColorMode();
  const controls = useAnimation();
  const [ref, inView] = useInView({ threshold: 0.1 });
  const baseColor = colorMode === "light" ? "#262626" : "#FFFFFF";
  const cardBg = colorMode === "light" ? "#FFFFFF" : "#262626";
  const resolvedLogoSize = {
    base: logoSize?.base ?? "96px",
    md: logoSize?.md ?? "180px",
  };
  const resolvedLogoOpacity =
    logoOpacity ?? (logoFade === "around" ? 0.55 : 0.85);

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
    },
  };

  useEffect(() => {
    if (inView) controls.start("visible");
  }, [controls, inView]);

  return (
    <Box
      as={motion.div}
      ref={ref}
      initial="hidden"
      animate={controls}
      variants={cardVariants}
      data-variant={variant}
      bg={cardBg}
      p={{ base: 4, sm: 5, md: 6 }}
      borderRadius={{ base: "xl", md: "2xl" }}
      mb={0}
      w="100%"
      minW={0}
      h={{ base: "auto", lg: variant === "skills" ? "100%" : "auto" }}
      alignSelf="stretch"
      display={variant === "skills" ? "flex" : "block"}
      flexDirection={variant === "skills" ? "column" : undefined}
      position="relative"
      overflow="visible"
      border="1px solid"
      borderColor={baseColor}
      boxShadow={`0 20px 40px -32px ${baseColor}`}
      _before={{
        content: '""',
        position: "absolute",
        top: { base: "10px", md: "14px" },
        left: { base: "10px", md: "14px" },
        right: { base: "10px", md: "14px" },
        height: "1px",
        backgroundColor: baseColor,
        opacity: 0.25,
        zIndex: 2,
      }}
      _hover={{
        transform: { base: "none", md: "translateY(-6px)" },
        boxShadow: `0 26px 50px -34px ${baseColor}`,
      }}
      transition="all 0.35s ease"
    >
      {logoSrc && (
        <Box
          position="absolute"
          inset={0}
          overflow="hidden"
          borderRadius="inherit"
          zIndex={0}
          pointerEvents="none"
        >
          <Box
            position="absolute"
            top={logoTop}
            right={logoRight ?? { base: "-8px", md: "-4px" }}
            transform={logoTransform}
            w={resolvedLogoSize}
            h={resolvedLogoSize}
            opacity={{ base: 0.3, md: resolvedLogoOpacity }}
            sx={{
              ...getLogoMask(logoFade || "left"),
              "@media screen and (max-width: 47.99em)": {
                maskImage:
                  "linear-gradient(to right, transparent 0%, transparent 20%, rgba(0,0,0,0.55) 48%, black 72%, black 100%)",
                WebkitMaskImage:
                  "linear-gradient(to right, transparent 0%, transparent 20%, rgba(0,0,0,0.55) 48%, black 72%, black 100%)",
              },
            }}
          >
            <Image
              src={logoSrc}
              alt={logoAlt}
              w="100%"
              h="100%"
              objectFit="contain"
              objectPosition={{ base: "right top", md: "right center" }}
            />
          </Box>
        </Box>
      )}

      {icon && (
        <Box
          position="absolute"
          top={{ base: -3, md: -4 }}
          right={{ base: 4, md: 6 }}
          p={{ base: 1.5, md: 2 }}
          bg={cardBg}
          border="1px solid"
          borderColor={baseColor}
          borderRadius="full"
          color={baseColor}
          zIndex={3}
          fontSize={{ base: "14px", md: "16px" }}
          boxShadow={`0 8px 16px -12px ${baseColor}`}
        >
          {icon}
        </Box>
      )}

      <Box
        position="relative"
        zIndex={1}
        flex={variant === "skills" ? 1 : undefined}
        w="100%"
        maxW={
          logoSrc
            ? { base: "78%", sm: "82%", md: "72%" }
            : "100%"
        }
        pr={{ base: 2, md: 2 }}
        sx={
          logoSrc
            ? {
                backgroundImage: `linear-gradient(90deg, ${cardBg} 0%, ${cardBg} 62%, transparent 100%)`,
              }
            : undefined
        }
      >
        <Heading
          as="h2"
          fontSize={{ base: "lg", md: "xl" }}
          mb={2}
          fontWeight="600"
          color={baseColor}
          lineHeight="short"
          pr={{ base: 2, md: 0 }}
        >
          {title}
        </Heading>

        {subtitle && (
          <Text
            fontSize={{ base: "sm", md: "md" }}
            mb={2}
            color={baseColor}
            opacity={0.85}
            fontWeight="500"
            lineHeight="tall"
          >
            {subtitle}
          </Text>
        )}

        {dateRange && (
          <chakra.span
            display="inline-block"
            px={2}
            py={1}
            mb={{ base: 3, md: 4 }}
            fontSize={{ base: "xs", md: "sm" }}
            border="1px solid"
            borderColor={baseColor}
            color={baseColor}
            borderRadius="full"
            opacity={0.85}
          >
            {dateRange}
          </chakra.span>
        )}

        <Box
          fontSize={{ base: "sm", md: "md" }}
          lineHeight="tall"
          color={baseColor}
          opacity={0.95}
        >
          {description}
        </Box>
      </Box>
    </Box>
  );
};

export default ResumeSecCard;
