import { Heading, HStack, Text, Box, useColorMode } from "@chakra-ui/react";
import { motion } from "framer-motion";
import { FaGraduationCap } from "react-icons/fa";

const ResumeSecHeader: React.FC = () => {
  const { colorMode } = useColorMode();
  const baseColor = colorMode === "light" ? "#262626" : "#FFFFFF";
  return (
    <Box mb={{ base: 6, md: 10 }}>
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
            Education
          </Heading>
          <Text
            fontSize={{ base: "sm", md: "lg" }}
            color={baseColor}
            mt={1}
            opacity={0.75}
          >
            The schools that shaped the craft
          </Text>
        </Box>
      </HStack>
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
