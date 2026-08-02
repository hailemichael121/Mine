import React, { useState } from "react";
import { Image, Text, useColorMode, Box } from "@chakra-ui/react";

interface SkillItemProps {
  imgSrc: string;
  altText: string;
  label: string;
  imgWidth?: string;
  onClick?: () => void;
  href?: string;
}

const AboutSecSkillItem: React.FC<SkillItemProps> = ({
  imgSrc,
  altText,
  label,
  imgWidth = "30px",
  onClick,
  href,
}) => {
  const { colorMode } = useColorMode();
  const [hovered, setHovered] = useState(false);
  const baseColor = colorMode === "light" ? "#262626" : "#FFFFFF";
  const cardBg = colorMode === "light" ? "#FFFFFF" : "#262626";

  const slotSize = { base: "45px", md: "60px" };
  const pad = { base: "8px", md: "12px" };

  const content = (
    <>
      <Box
        w={slotSize}
        h={slotSize}
        flexShrink={0}
        display="flex"
        alignItems="center"
        justifyContent="center"
        p={pad}
      >
        <Image
          src={imgSrc}
          alt={altText}
          width={imgWidth}
          loading="lazy"
          filter={hovered ? "grayscale(0)" : "grayscale(1)"}
          transition="filter 0.25s ease"
        />
      </Box>

      <Text
        as="span"
        fontSize={{ base: "11px", md: "13px" }}
        fontWeight="600"
        letterSpacing="0.02em"
        whiteSpace="nowrap"
        maxW={hovered ? "140px" : "0px"}
        opacity={hovered ? 1 : 0}
        overflow="hidden"
        pr={hovered ? 3 : 0}
        transition="max-width 0.28s ease, opacity 0.2s ease, padding 0.28s ease"
      >
        {label}
      </Text>
    </>
  );

  const sharedProps = {
    position: "relative" as const,
    w: slotSize,
    h: slotSize,
    flexShrink: 0,
    zIndex: hovered ? 5 : 1,
    onMouseEnter: () => setHovered(true),
    onMouseLeave: () => setHovered(false),
    onFocus: () => setHovered(true),
    onBlur: () => setHovered(false),
  };

  const pillStyle = {
    position: "absolute" as const,
    top: 0,
    left: 0,
    h: slotSize,
    minW: slotSize,
    w: "auto",
    display: "inline-flex",
    alignItems: "center",
    borderRadius: "999px",
    border: "1px solid",
    borderColor: baseColor,
    bg: hovered ? baseColor : cardBg,
    color: hovered ? cardBg : baseColor,
    boxShadow: hovered ? `0 12px 20px -10px ${baseColor}` : "none",
    transition: "background-color 0.25s ease, color 0.25s ease, box-shadow 0.25s ease",
    overflow: "hidden",
    whiteSpace: "nowrap" as const,
    cursor: "pointer",
  };

  if (href) {
    return (
      <Box {...sharedProps}>
        <Box
          as="a"
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          {...pillStyle}
        >
          {content}
        </Box>
      </Box>
    );
  }

  return (
    <Box {...sharedProps}>
      <Box
        as="button"
        type="button"
        aria-label={label}
        onClick={onClick}
        {...pillStyle}
      >
        {content}
      </Box>
    </Box>
  );
};

export default AboutSecSkillItem;
