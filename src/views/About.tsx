"use client";

import React from "react";
import AboutMeParagraph from "../components/aboutSec/AboutMeParagraph";
import AboutSecDivider from "../components/aboutSec/AboutSecDivider";
import AboutSecHeader from "../components/aboutSec/AboutSecHeader";
import AboutSecImage from "../components/aboutSec/AboutSecImage";
import AboutSecPersonalDetails from "../components/aboutSec/AboutSecPersonalDetails";
import AboutSecSkills from "../components/aboutSec/AboutSecSkills";

const About: React.FC = () => {
  return (
    <section className="w-full flex flex-col items-center gap-6 px-4 sm:px-6 md:px-8 md:pl-28 py-10 max-w-7xl mx-auto">
      <div className="w-full flex flex-col md:flex-row items-start justify-center gap-8 md:gap-12">
        <div className="w-full md:w-1/2 flex flex-col gap-6">
          <AboutSecHeader />
          <AboutMeParagraph />
          <div className="pt-4">
            <AboutSecPersonalDetails />
          </div>
        </div>

        <div className="w-full md:w-auto flex justify-center">
          <AboutSecImage />
        </div>
      </div>

      <AboutSecDivider />
      <AboutSecSkills />
    </section>
  );
};

export default About;
