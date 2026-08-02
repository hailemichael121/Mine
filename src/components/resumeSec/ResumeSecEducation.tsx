import { Link, Text, Box, VStack, useColorMode } from "@chakra-ui/react";
import { FaGraduationCap } from "react-icons/fa";
import ResumeSecCard from "./ResumeSecCard";

const ResumeSecEducation: React.FC = () => {
  const { colorMode } = useColorMode();
  const baseColor = colorMode === "light" ? "#262626" : "#FFFFFF";
  const education = [
    {
      title: "B.Sc. in Software Engineering",
      subtitle: (
        <Link href="http://www.aastu.edu.et/" isExternal color="inherit">
          Addis Ababa Science and Technology University
        </Link>
      ),
      dateRange: "June 2022 - June 2024",
      description: (
        <Box mt={2} color={baseColor}>
          <Text color={baseColor}>Graduated with distinction (CGPA: 3.49)</Text>
          <Text mt={2} fontSize="sm" color={baseColor} opacity={0.75}>
            Relevant coursework: Algorithms, Data Structures, Web Development
          </Text>
        </Box>
      ),
      logoSrc: "/images/education/aastu-logo.webp",
      logoAlt: "AASTU logo",
      logoTop: { base: "4px", md: "-6%" },
      logoRight: { base: "-10px", md: "-4px" },
      logoTransform: "none",
      logoFade: "left" as const,
      logoOpacity: 0.85,
      logoSize: { base: "112px", md: "200px" },
    },
    {
      title: "High School Diploma",
      subtitle: "St. Daniel Comboni, Hawassa",
      dateRange: "2016 - 2021",
      description: (
        <Text color={baseColor}>
          Completed secondary education with focus on sciences
        </Text>
      ),
      logoSrc: "/images/education/comboni_logo.jpeg",
      logoAlt: "St. Daniel Comboni logo",
      logoTop: { base: "4px", md: "50%" },
      logoRight: { base: "-6px", md: "40px" },
      logoTransform: { base: "none", md: "translateY(-50%)" },
      logoFade: "left" as const,
      logoSize: { base: "100px", md: "155px" },
    },
  ];

  return (
    <VStack
      spacing={{ base: 4, md: 6 }}
      align="stretch"
      w="100%"
      minW={0}
      pt={{ base: 3, md: 4 }}
      overflow="visible"
    >
      {education.map((edu, index) => (
        <Box key={index} w="100%" minW={0} overflow="visible" pt={1}>
          <ResumeSecCard
            title={edu.title}
            subtitle={edu.subtitle}
            dateRange={edu.dateRange}
            description={edu.description}
            icon={<FaGraduationCap color={baseColor} />}
            logoSrc={edu.logoSrc}
            logoAlt={edu.logoAlt}
            logoTop={edu.logoTop}
            logoRight={edu.logoRight}
            logoTransform={edu.logoTransform}
            logoFade={edu.logoFade}
            logoSize={edu.logoSize}
            logoOpacity={"logoOpacity" in edu ? edu.logoOpacity : undefined}
            variant="education"
          />
        </Box>
      ))}
    </VStack>
  );
};

export default ResumeSecEducation;
