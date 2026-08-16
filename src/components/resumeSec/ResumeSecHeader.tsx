import {
  Heading,
  HStack,
  Text,
  Box,
  Button,
  Flex,
  useColorMode,
} from "@chakra-ui/react";
import { motion } from "framer-motion";
import React, { useState } from "react";
import { FaGraduationCap, FaDownload, FaCheck } from "react-icons/fa";
import { generateResumePdf } from "../../utils/generateResumePdf";

const ResumeSecHeader: React.FC = () => {
  const { colorMode } = useColorMode();
  const baseColor = colorMode === "light" ? "#262626" : "#FFFFFF";
  const [isGenerating, setIsGenerating] = useState(false);

  const handleDownload = () => {
    try {
      setIsGenerating(true);
      generateResumePdf();
      setTimeout(() => setIsGenerating(false), 1500);
    } catch (e) {
      console.error(e);
      setIsGenerating(false);
    }
  };

  return (
    <Box mb={{ base: 6, md: 10 }}>
      <Flex
        direction={{ base: "column", sm: "row" }}
        justify="space-between"
        align={{ base: "start", sm: "center" }}
        gap={4}
      >
        <HStack spacing={{ base: 3, md: 4 }} align="center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Box fontSize={{ base: "22px", md: "30px" }} color={baseColor}>
              <FaGraduationCap />
            </Box>
          </motion.div>
          <Box minW={0}>
            <Heading
              as="h1"
              fontSize={{ base: "2xl", md: "3xl" }}
              fontWeight="700"
              color={baseColor}
            >
              Resume & Education
            </Heading>
            <Text
              fontSize={{ base: "sm", md: "md" }}
              color={baseColor}
              mt={1}
              opacity={0.75}
            >
              Academic background, technical stack & production experience
            </Text>
          </Box>
        </HStack>

        <Button
          onClick={handleDownload}
          isLoading={isGenerating}
          leftIcon={isGenerating ? <FaCheck /> : <FaDownload />}
          size="sm"
          borderRadius="full"
          variant="outline"
          borderColor={baseColor}
          color={baseColor}
          _hover={{
            bg: colorMode === "light" ? "#262626" : "#FFFFFF",
            color: colorMode === "light" ? "#FFFFFF" : "#262626",
            transform: "translateY(-2px)",
          }}
          transition="all 0.2s ease"
        >
          {isGenerating ? "Downloaded!" : "Download CV (PDF)"}
        </Button>
      </Flex>

      <Box
        mt={{ base: 4, md: 6 }}
        height="1px"
        width={{ base: "100%", md: "70%" }}
        bg={baseColor}
        opacity={0.2}
      />
    </Box>
  );
};

export default ResumeSecHeader;
