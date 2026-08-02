"use client";

import React, { useMemo, useState } from "react";
import {
  Box,
  Button,
  SimpleGrid,
  VStack,
  useBreakpointValue,
  useColorMode,
} from "@chakra-ui/react";
import { motion } from "framer-motion";
import ProjectSecCard from "../components/projectsSec/ProjectSecCard";
import ProjectSecCategory from "../components/projectsSec/ProjectSecCategory";
import ProjectSecHeader from "../components/projectsSec/ProjectSecHeader";
import { projects } from "../components/projectsSec/dummyData";

const INITIAL_VISIBLE_MOBILE = 4;

const Projects: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState("All Projects");
  const [showAll, setShowAll] = useState(false);
  const { colorMode } = useColorMode();
  const isMobile = useBreakpointValue({ base: true, md: false });
  const baseColor = colorMode === "dark" ? "white" : "#262626";

  const projectCounts = {
    all: projects.length,
    frontend: projects.filter((p) => p.category === "FrontEnd").length,
    backend: projects.filter((p) => p.category === "Backend").length,
    ml: projects.filter((p) => p.category === "Machine Learning").length,
    mobile: projects.filter((p) => p.category === "Mobile").length,
    others: projects.filter((p) => p.category === "Others").length,
    fullstack: projects.filter((p) => p.category === "Full Stack").length,
  };

  const filteredProjects = useMemo(
    () =>
      activeCategory === "All Projects"
        ? projects
        : projects.filter((project) => project.category === activeCategory),
    [activeCategory],
  );

  const visibleProjects =
    isMobile && !showAll
      ? filteredProjects.slice(0, INITIAL_VISIBLE_MOBILE)
      : filteredProjects;

  const hasMoreMobile =
    !!isMobile && filteredProjects.length > INITIAL_VISIBLE_MOBILE;

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category);
    setShowAll(false);
  };

  return (
    <Box
      color={baseColor}
      bgColor={colorMode === "dark" ? "#222222" : "#FFFFFF"}
      pl={{ base: "16px", sm: "20px", md: "200px" }}
      pr={{ base: "16px", sm: "20px", md: "100px" }}
      pb={{ base: "24px", md: "50px" }}
      pt={{ base: 6, md: 8 }}
      overflow="hidden"
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <ProjectSecHeader />
        <ProjectSecCategory
          onCategoryChange={handleCategoryChange}
          activeCategory={activeCategory}
          projectCounts={projectCounts}
        />

        {isMobile ? (
          <>
            <VStack
              spacing={3}
              align="stretch"
              mt={4}
            >
              {visibleProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  className="project-card"
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: index * 0.04 }}
                  viewport={{ once: true }}
                >
                  <ProjectSecCard
                    variant="compact"
                    title={project.title}
                    description={project.description}
                    images={project.images}
                    tags={project.tags}
                    category={project.category}
                    siteLink={
                      "siteLink" in project ? project.siteLink : undefined
                    }
                    sourceLink={
                      "sourceLink" in project ? project.sourceLink : undefined
                    }
                  />
                </motion.div>
              ))}
            </VStack>

            {hasMoreMobile && (
              <Box textAlign="center" mt={6}>
                <Button
                  variant="outline"
                  borderColor={baseColor}
                  color={baseColor}
                  borderRadius="full"
                  px={6}
                  onClick={() => setShowAll((prev) => !prev)}
                  _hover={{ opacity: 0.85 }}
                >
                  {showAll
                    ? "Show less"
                    : `Show all ${filteredProjects.length} projects`}
                </Button>
              </Box>
            )}
          </>
        ) : (
          <SimpleGrid columns={{ base: 1, sm: 2, md: 3 }} spacing={6} mt={8}>
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                className="project-card"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
              >
                <ProjectSecCard
                  variant="card"
                  title={project.title}
                  description={project.description}
                  images={project.images}
                  tags={project.tags}
                  category={project.category}
                  siteLink={
                    "siteLink" in project ? project.siteLink : undefined
                  }
                  sourceLink={
                    "sourceLink" in project ? project.sourceLink : undefined
                  }
                />
              </motion.div>
            ))}
          </SimpleGrid>
        )}
      </motion.div>
    </Box>
  );
};

export default Projects;
