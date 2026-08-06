"use client";

import dynamic from "next/dynamic";
import { Box, Heading, SimpleGrid, Text, useColorMode } from "@chakra-ui/react";
import NavigationBar from "./NavigationBar";
import Home from "./Home";
import SideMenu from "../components/shared/SideMenu";
import Footer from "../components/shared/Footer";
import { projects } from "../components/projectsSec/dummyData";

const About = dynamic(() => import("./About"), {
  ssr: false,
  loading: () => <Box minH="400px" />,
});

const Experience = dynamic(() => import("./Experience"), {
  ssr: false,
  loading: () => <Box minH="400px" />,
});

const Resume = dynamic(() => import("./Resume"), {
  ssr: false,
  loading: () => <Box minH="400px" />,
});

function ProjectsFallback() {
  const { colorMode } = useColorMode();
  const color = colorMode === "dark" ? "white" : "black";

  return (
    <Box
      pl={{ base: "20px", md: "200px" }}
      pr={{ base: "20px", md: "100px" }}
      py={8}
      color={color}
    >
      <Heading size="lg" mb={6}>
        Projects
      </Heading>
      <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={4}>
        {projects.map((project) => (
          <Box
            key={project.id}
            border="1px solid"
            borderColor={color}
            borderRadius="xl"
            p={4}
          >
            <Heading size="md" mb={2}>
              {project.title}
            </Heading>
            <Text opacity={0.8} noOfLines={3}>
              {project.description}
            </Text>
          </Box>
        ))}
      </SimpleGrid>
    </Box>
  );
}

const Projects = dynamic(() => import("./Projects"), {
  ssr: false,
  loading: () => <ProjectsFallback />,
});

const ContactMe = dynamic(() => import("./ContactMe"), {
  ssr: false,
  loading: () => (
    <Box p={8}>
      <Heading size="md">Contact</Heading>
      <Text mt={2}>Loading contact form…</Text>
    </Box>
  ),
});

const LandingPage = () => {
  const { colorMode } = useColorMode();

  return (
    <Box
      bg={
        colorMode === "light"
          ? "var(--chakra-colors-primary)"
          : "var(--chakra-colors-secondary)"
      }
    >
      <NavigationBar />
      <SideMenu />
      <Box>
        <div id="home">
          <Home />
        </div>
        <div id="about">
          <About />
        </div>
        <div id="experience">
          <Experience />
        </div>
        <div id="resume">
          <Resume />
        </div>
        <div id="projects">
          <Projects />
        </div>
        <div id="contacts">
          <ContactMe />
        </div>
        <Footer />
      </Box>
    </Box>
  );
};

export default LandingPage;
