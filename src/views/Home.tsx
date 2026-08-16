"use client";

import React from "react";
import HomeContactBtn from "../components/HomeSec/HomeContactBtn";
import HomeMobileActionBtns from "../components/HomeSec/HomeMobileActionBtns";
import HomeProfilePhoto from "../components/HomeSec/HomeProfilePhoto";
import HomeProfileText from "../components/HomeSec/HomeProfileText";
import HomeResumeBtn from "../components/HomeSec/HomeResumeBtn";
import HomeSocialMediaBtn from "../components/HomeSec/HomeSocialMEdiaBtn";
import GitHubActivity from "../components/shared/GitHubActivity";

const Home: React.FC = () => {
  return (
    <section className="w-full flex flex-col items-center px-4 md:px-8 py-6 md:py-12 max-w-7xl mx-auto">
      <div className="w-full flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12 mt-0 md:-mt-10 md:ml-20">
        {/* Profile Avatar Card */}
        <div className="w-full md:w-auto flex justify-center">
          <HomeProfilePhoto />
        </div>

        {/* Hero Details & Actions */}
        <div className="w-full md:w-auto flex flex-col items-center md:items-start text-center md:text-left gap-4 md:gap-6 pt-2 md:pt-16 pb-6">
          <HomeProfileText />

          {/* Action Buttons */}
          <div className="w-full flex justify-center md:justify-start gap-4 md:gap-8 my-2">
            <div className="hidden md:flex items-center gap-6">
              <HomeResumeBtn />
              <HomeContactBtn />
            </div>
            <div className="w-full md:hidden">
              <HomeMobileActionBtns />
            </div>
          </div>

          {/* Social Links */}
          <div className="w-full flex justify-center md:justify-start">
            <HomeSocialMediaBtn />
          </div>
        </div>
      </div>

      {/* GitHub Calendar Activity */}
      <div className="w-full mt-8 md:mt-16">
        <GitHubActivity />
      </div>
    </section>
  );
};

export default Home;
