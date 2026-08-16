"use client";

import React from "react";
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
  return (
    <div className="min-h-screen bg-white text-black dark:bg-[#222222] dark:text-white transition-colors duration-200">
      <NavigationBar />
      <SideMenu />
      <div>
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
      </div>
    </div>
  );
};

export default LandingPage;
