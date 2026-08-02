import { Box, SimpleGrid, VStack } from "@chakra-ui/react";
import React from "react";
import ResumeSecEducation from "../components/resumeSec/ResumeSecEducation";
import ResumeSecHeader from "../components/resumeSec/ResumeSecHeader";
import ResumeSecSkills from "../components/resumeSec/ResumeSecSkills";

const Resume: React.FC = () => {
  return (
    <Box
      maxW="1200px"
      mx="auto"
      px={{ base: 4, sm: 5, md: 8 }}
      py={{ base: 8, md: 10 }}
      w="100%"
      overflow="visible"
    >
      <ResumeSecHeader />

      <SimpleGrid
        columns={{ base: 1, lg: 2 }}
        spacing={{ base: 6, md: 10, lg: 16 }}
        alignItems={{ base: "stretch", lg: "stretch" }}
      >
        <VStack spacing={{ base: 4, md: 6 }} align="stretch" w="100%" minW={0}>
          <ResumeSecEducation />
        </VStack>
        <Box w="100%" minW={0} h={{ base: "auto", lg: "100%" }}>
          <ResumeSecSkills />
        </Box>
      </SimpleGrid>
    </Box>
  );
};

export default Resume;
