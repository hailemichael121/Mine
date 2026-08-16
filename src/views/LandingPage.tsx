"use client";

import { Box, useColorMode } from "@chakra-ui/react";
import NavigationBar from "./NavigationBar";
import Home from "./Home";
import About from "./About";
import Experience from "./Experience";
import Resume from "./Resume";
import Projects from "./Projects";
import ContactMe from "./ContactMe";
import SideMenu from "../components/shared/SideMenu";
import Footer from "../components/shared/Footer";

const LandingPage = () => {
  const { colorMode } = useColorMode();

  return (
    <Box
      bg={
        colorMode === "light"
          ? "#FFFFFF"
          : "#222222"
      }
      minH="100vh"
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
