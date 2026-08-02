import { Heading, HStack, Text, Box, useColorMode } from "@chakra-ui/react";
import React from "react";
import { FaFolderOpen } from "react-icons/fa";
import { motion } from "framer-motion";

const ProjectSecHeader: React.FC = () => {
  const { colorMode } = useColorMode();
  const baseColor = colorMode === "light" ? "#262626" : "#FFFFFF";

  return (
    <Box mb={8}>
      <HStack spacing={4} align="center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <FaFolderOpen size={28} color={baseColor} />
        </motion.div>
        <Box>
          <Heading as="h2" size="xl" fontWeight="700" color={baseColor}>
            Projects
          </Heading>
          <Text fontSize="lg" color={baseColor} mt={1} opacity={0.75}>
            Selected work across web, mobile, and ML
          </Text>
        </Box>
      </HStack>
      <Box
        mt={6}
        height="1px"
        width={{ base: "100%", md: "70%" }}
        bg={baseColor}
        opacity={0.2}
      />
    </Box>
  );
};

export default ProjectSecHeader;
