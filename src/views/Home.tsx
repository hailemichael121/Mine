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
    <section className="w-full flex flex-col items-center px-4 sm:px-6 md:px-8 py-6 md:py-12 max-w-7xl mx-auto">
      <div className="w-full flex flex-col md:flex-row items-center justify-center gap-8 md:gap-14 mt-0 md:-mt-6">
        {/* Profile Avatar Card on Left */}
        <div className="flex-shrink-0 flex justify-center">
          <HomeProfilePhoto />
        </div>

        {/* Hero Details & Actions shifted to right */}
        <div className="flex flex-col items-center text-center gap-3 pt-2 md:pt-8 md:pl-6 max-w-xl">
          <HomeProfileText />

          {/* Action CTA Buttons (thinner, spaced, and centered below text) */}
          <div className="w-full flex justify-center items-center gap-4 mt-2">
            <div className="hidden md:flex items-center justify-center gap-4">
              <HomeResumeBtn />
              <HomeContactBtn />
            </div>
            <div className="w-full md:hidden flex justify-center">
              <HomeMobileActionBtns />
            </div>
          </div>

          {/* Social Links Centered */}
          <div className="w-full flex justify-center mt-2">
            <HomeSocialMediaBtn />
          </div>
        </div>
      </div>

      {/* GitHub Calendar Activity */}
      <div className="w-full mt-10 md:mt-16">
        <GitHubActivity />
      </div>
    </section>
  );
};

export default Home;
