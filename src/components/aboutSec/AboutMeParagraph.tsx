import React from "react";
import { Text, VStack } from "@chakra-ui/react";

const AboutMeParagraph: React.FC = () => {
  return (
    <VStack spacing={4} align="stretch">
      <Text textAlign="justify">
        I work across the entire stack — frontend, backend, mobile apps, AI
        systems. TypeScript, Python, and PHP when needed.
      </Text>
      <Text textAlign="justify">
        I don&apos;t specialize in one layer. I ship products. Web apps, mobile
        apps, AI agents, infrastructure — I&apos;ve built and deployed all of
        it. From database schema design to AI orchestration to App Store
        deployment, I own the full pipeline.
      </Text>
    </VStack>
  );
};

export default AboutMeParagraph;
