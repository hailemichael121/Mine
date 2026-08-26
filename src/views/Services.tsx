"use client";

import React from "react";
import ServiceBox from "../components/serviceSec/ServiceBox";
import ServicesSecHeader from "../components/serviceSec/ServicesSecHeader";

const Services: React.FC = () => {
  return (
    <section className="hidden md:block p-8 md:p-20 max-w-7xl mx-auto">
      <div className="flex flex-col items-start pl-4 md:pl-10">
        <ServicesSecHeader />
        <ServiceBox />
      </div>
    </section>
  );
};

export default Services;
