"use client";

import {
  Box,
  Flex,
  Heading,
  HStack,
  Image,
  Text,
  VStack,
  Link,
  useColorMode,
} from "@chakra-ui/react";
import { FaBriefcase } from "react-icons/fa";

type ExperienceItem = {
  title: string;
  company: string;
  companyUrl?: string;
  dateRange: string;
  location?: string;
  description?: string;
  logo: string;
  logoDark?: string;
  logoAlt: string;
};

const experiences: ExperienceItem[] = [
  {
    title: "Full Stack Engineer",
    company: "Snapwre",
    companyUrl: "http://snapwre.com/",
    dateRange: "April 2026 – Present",
    location: "Addis Ababa, Ethiopia",
    logo: "/images/experience/snapwre.svg",
    logoDark: "/images/experience/snapwre-inverted.svg",
    logoAlt: "Snapwre logo",
  },
  {
    title: "IT Trainee",
    company: "Bank of Abyssinia",
    companyUrl: "https://www.bankofabyssinia.com/",
    dateRange: "July 2025 – July 2026",
    location: "Addis Ababa, Ethiopia",
    logo: "/images/experience/abyssinia-logo.png",
    logoAlt: "Bank of Abyssinia logo",
  },
  {
    title: "JavaScript/Go Backend Developer",
    company: "TapToSign (via Upwork)",
    companyUrl: "https://taptosign.com",
    dateRange: "March 2024 – May 2024",
    description:
      "Maintained backend services for e-signature platform, implemented and optimized PDF processing features with Go, and collaborated with remote team on feature development.",
    logo: "/images/experience/tapToSignLogo.png",
    logoAlt: "TapToSign logo",
  },
  {
    title: "Front-end Developer Intern",
    company: "Addissystems",
    companyUrl: "https://www.addissystems.et/",
    dateRange: "May 2024 – November 2025",
    location: "Addis Ababa, Ethiopia",
    description:
      "Collaborated with cross-functional teams (designers, product managers, backend developers) to create responsive web interfaces using React and optimize overall user experience.",
    logo: "/images/experience/addis_system_logo.svg",
    logoAlt: "Addissystems logo",
  },
];

const Experience = () => {
  const { colorMode } = useColorMode();
  const baseColor = colorMode === "light" ? "#262626" : "#FFFFFF";
  const pageBg = colorMode === "light" ? "#FFFFFF" : "#222222";
  const divider = colorMode === "light" ? "blackAlpha.200" : "whiteAlpha.200";

  return (
    <Box
      id="experience-section"
      bg={pageBg}
      color={baseColor}
      px={{ base: 5, md: 8, lg: 16 }}
      py={{ base: 10, md: 16 }}
    >
      <Box maxW="1200px" mx="auto" pl={{ base: 0, md: "120px" }}>
        <HStack spacing={4} align="center" mb={10}>
          <FaBriefcase size={28} color={baseColor} />
          <Box>
            <Heading as="h2" size="xl" fontWeight="700" color={baseColor}>
              Work Experience
            </Heading>
            <Text fontSize="lg" color={baseColor} mt={1} opacity={0.75}>
              Roles and contributions across industry and freelance work
            </Text>
          </Box>
        </HStack>

        <VStack spacing={0} align="stretch">
          {experiences.map((exp, index) => (
            <Flex
              key={`${exp.title}-${exp.company}`}
              direction={{ base: "column", md: "row" }}
              align={{ base: "flex-start", md: "center" }}
              justify="space-between"
              gap={{ base: 4, md: 8 }}
              py={{ base: 6, md: 8 }}
              borderBottom={
                index < experiences.length - 1 ? "1px solid" : "none"
              }
              borderColor={divider}
            >
              <Box flex="1" minW={0}>
                <Heading as="h3" size="md" color={baseColor} mb={1}>
                  {exp.title}
                </Heading>
                <Text color={baseColor} fontWeight="600" mb={1}>
                  {exp.companyUrl ? (
                    <Link href={exp.companyUrl} isExternal color="inherit">
                      {exp.company}
                    </Link>
                  ) : (
                    exp.company
                  )}
                </Text>
                <Text
                  fontSize="sm"
                  color={baseColor}
                  opacity={0.7}
                  mb={exp.description ? 3 : 0}
                >
                  {exp.dateRange}
                  {exp.location ? ` · ${exp.location}` : ""}
                </Text>
                {exp.description && (
                  <Text color={baseColor} opacity={0.85} lineHeight="tall" maxW="720px">
                    {exp.description}
                  </Text>
                )}
              </Box>

              <Box
                flexShrink={0}
                alignSelf={{ base: "flex-start", md: "center" }}
                ml={{ base: 0, md: 4 }}
              >
                {exp.companyUrl ? (
                  <Link
                    href={exp.companyUrl}
                    isExternal
                    display="inline-block"
                    _hover={{ opacity: 0.85 }}
                    aria-label={`${exp.company} website`}
                  >
                    <Image
                      src={
                        colorMode === "dark" && exp.logoDark
                          ? exp.logoDark
                          : exp.logo
                      }
                      alt={exp.logoAlt}
                      h={{ base: "36px", md: "48px" }}
                      w="auto"
                      maxW={{ base: "160px", md: "220px" }}
                      objectFit="contain"
                      objectPosition="right center"
                    />
                  </Link>
                ) : (
                  <Image
                    src={
                      colorMode === "dark" && exp.logoDark
                        ? exp.logoDark
                        : exp.logo
                    }
                    alt={exp.logoAlt}
                    h={{ base: "36px", md: "48px" }}
                    w="auto"
                    maxW={{ base: "160px", md: "220px" }}
                    objectFit="contain"
                    objectPosition="right center"
                  />
                )}
              </Box>
            </Flex>
          ))}
        </VStack>
      </Box>
    </Box>
  );
};

export default Experience;
