// components/projectsSec/ProjectSecCard.tsx
import React, { useState } from "react";
import {
  Box,
  Text,
  Heading,
  Link as ChakraLink,
  HStack,
  Tag,
  Flex,
  useColorMode,
  Icon,
} from "@chakra-ui/react";
import { BsGithub } from "react-icons/bs";
import { GrLink } from "react-icons/gr";
import { FiChevronRight } from "react-icons/fi";
import { motion } from "framer-motion";
import ProjectModal from "./ProjectModal";

interface Props {
  title: string;
  description: string;
  images?: string[];
  video?: string;
  tags?: string[];
  siteLink?: string;
  sourceLink?: string;
  category?: string;
  variant?: "card" | "compact";
}

const ProjectSecCard: React.FC<Props> = ({
  title,
  description,
  images,
  video,
  tags,
  siteLink,
  sourceLink,
  category,
  variant = "card",
}) => {
  const { colorMode } = useColorMode();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const baseColor = colorMode === "dark" ? "#FFFFFF" : "#262626";
  const surfaceColor = colorMode === "dark" ? "#262626" : "#FFFFFF";

  const links = (
    <HStack spacing={3}>
      {sourceLink && (
        <ChakraLink
          href={sourceLink}
          isExternal
          onClick={(e) => e.stopPropagation()}
          color={baseColor}
          border="1px solid"
          borderColor={baseColor}
          borderRadius="full"
          px={3}
          py={1}
          _hover={{ textDecoration: "none", opacity: 0.85 }}
        >
          <BsGithub fontSize="20px" />
        </ChakraLink>
      )}
      {siteLink && (
        <ChakraLink
          href={siteLink}
          isExternal
          onClick={(e) => e.stopPropagation()}
          color={baseColor}
          border="1px solid"
          borderColor={baseColor}
          borderRadius="full"
          px={3}
          py={1}
          _hover={{ textDecoration: "none", opacity: 0.85 }}
        >
          <GrLink fontSize="20px" />
        </ChakraLink>
      )}
    </HStack>
  );

  return (
    <>
      {variant === "compact" ? (
        <Box
          as="button"
          type="button"
          w="100%"
          textAlign="left"
          borderRadius="xl"
          bg={surfaceColor}
          border="1px solid"
          borderColor={baseColor}
          boxShadow={`0 18px 36px -30px ${baseColor}`}
          cursor="pointer"
          onClick={() => setIsModalOpen(true)}
          transition="all 0.3s ease"
          p={4}
        >
          <Flex direction="column" gap={3}>
            <Box>
              {category && (
                <Text
                  fontSize="xs"
                  color={baseColor}
                  opacity={0.55}
                  fontWeight="600"
                  textTransform="uppercase"
                  letterSpacing="0.06em"
                  mb={1}
                >
                  {category}
                </Text>
              )}
              <Heading size="sm" mb={1} color={baseColor} noOfLines={1}>
                {title}
              </Heading>
              <Text noOfLines={2} mb={3} color={baseColor} opacity={0.72} fontSize="sm">
                {description}
              </Text>
              <HStack spacing={2} flexWrap="wrap" mb={2}>
                {tags?.slice(0, 3).map((tag, index) => (
                  <Tag
                    key={index}
                    size="sm"
                    variant="outline"
                    borderColor={baseColor}
                    color={baseColor}
                    opacity={0.8}
                    borderRadius="full"
                  >
                    {tag}
                  </Tag>
                ))}
                {tags && tags.length > 3 && (
                  <Tag
                    size="sm"
                    variant="outline"
                    borderColor={baseColor}
                    color={baseColor}
                    opacity={0.8}
                    borderRadius="full"
                  >
                    +{tags.length - 3}
                  </Tag>
                )}
              </HStack>
            </Box>

            <HStack spacing={2} justify="flex-end">
              {sourceLink && (
                <ChakraLink
                  href={sourceLink}
                  isExternal
                  onClick={(e) => e.stopPropagation()}
                  color={baseColor}
                  border="1px solid"
                  borderColor={baseColor}
                  borderRadius="full"
                  p={2}
                  display="inline-flex"
                  _hover={{ textDecoration: "none", opacity: 0.85 }}
                >
                  <BsGithub fontSize="16px" />
                </ChakraLink>
              )}
              {siteLink && (
                <ChakraLink
                  href={siteLink}
                  isExternal
                  onClick={(e) => e.stopPropagation()}
                  color={baseColor}
                  border="1px solid"
                  borderColor={baseColor}
                  borderRadius="full"
                  p={2}
                  display="inline-flex"
                  _hover={{ textDecoration: "none", opacity: 0.85 }}
                >
                  <GrLink fontSize="16px" />
                </ChakraLink>
              )}
              <Box
                border="1px solid"
                borderColor={baseColor}
                borderRadius="full"
                p={2}
                color={baseColor}
                display="inline-flex"
              >
                <Icon as={FiChevronRight} boxSize={4} />
              </Box>
            </HStack>
          </Flex>
        </Box>
      ) : (
        <motion.div
          initial={{ scale: 0.92, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.015 }}
        >
          <Box
            borderRadius="3xl"
            overflow="hidden"
            bg={surfaceColor}
            border="1px solid"
            borderColor={baseColor}
            boxShadow={`0 40px 70px -52px ${baseColor}`}
            cursor="pointer"
            onClick={() => setIsModalOpen(true)}
            transition="all 0.35s ease"
            position="relative"
            _before={{
              content: '""',
              position: "absolute",
              top: "-14px",
              left: "36px",
              width: "120px",
              height: "16px",
              borderRadius: "999px",
              border: "1px solid",
              borderColor: baseColor,
              bg: surfaceColor,
              boxShadow: `0 10px 24px -18px ${baseColor}`,
            }}
            _after={{
              content: '""',
              position: "absolute",
              inset: "14px",
              borderRadius: "2xl",
              border: "1px dashed",
              borderColor: baseColor,
              opacity: 0.15,
              pointerEvents: "none",
            }}
            _hover={{
              transform: "translateY(-5px)",
              boxShadow: `0 48px 80px -60px ${baseColor}`,
            }}
          >
            <Box p={5} pt={7} position="relative" zIndex={2}>
              <Heading size="md" mb={2} color={baseColor}>
                {title}
              </Heading>
              <Text noOfLines={3} mb={4} color={baseColor} opacity={0.75}>
                {description}
              </Text>

              <HStack spacing={2} mb={4} flexWrap="wrap">
                {tags?.map((tag, index) => (
                  <Tag
                    key={index}
                    size="sm"
                    variant="outline"
                    borderColor={baseColor}
                    color={baseColor}
                    opacity={0.85}
                  >
                    {tag}
                  </Tag>
                ))}
              </HStack>

              {links}
            </Box>
          </Box>
        </motion.div>
      )}

      <ProjectModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={title}
        description={description}
        images={images}
        video={video}
        tags={tags}
        siteLink={siteLink}
        sourceLink={sourceLink}
      />
    </>
  );
};

export default ProjectSecCard;
