import { Box, Tag, Text, Wrap, useColorMode } from "@chakra-ui/react";
import ResumeSecCard from "./ResumeSecCard";
import { FaCode } from "react-icons/fa";

const skillCategories = [
  {
    name: "Frontend",
    skills: [
      "React",
      "Next.js",
      "Angular",
      "TypeScript",
      "TailwindCSS",
      "Chakra UI",
    ],
  },
  {
    name: "Backend",
    skills: ["Node.js", "Spring Boot", "Express", "Python", "Java"],
  },
  {
    name: "Tools",
    skills: ["Git", "Docker", "Figma", "Postman", "VS Code"],
  },
];

const ResumeSecSkills: React.FC = () => {
  const { colorMode } = useColorMode();
  const baseColor = colorMode === "light" ? "#262626" : "#FFFFFF";
  return (
    <Box h="100%" w="100%">
      <ResumeSecCard
        title="Technical Skills"
        description={
          <Box mt={3} h="100%">
            {skillCategories.map((category) => (
              <Box key={category.name} mb={4}>
                <Text fontWeight="600" mb={2} color={baseColor}>
                  {category.name}
                </Text>
                <Wrap spacing={{ base: 1.5, md: 2 }}>
                  {category.skills.map((skill) => (
                    <Tag
                      key={skill}
                      variant="outline"
                      size="sm"
                      px={{ base: 2, md: 3 }}
                      py={1}
                      borderRadius="full"
                      borderColor={baseColor}
                      color={baseColor}
                      opacity={0.85}
                    >
                      {skill}
                    </Tag>
                  ))}
                </Wrap>
              </Box>
            ))}
          </Box>
        }
        icon={<FaCode color={baseColor} />}
        variant="skills"
      />
    </Box>
  );
};

export default ResumeSecSkills;
