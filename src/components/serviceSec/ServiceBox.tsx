"use client";

import React, { useState } from "react";
import { TiChevronLeftOutline, TiChevronRightOutline } from "react-icons/ti";
import ServiceSecCard from "./ServiceSecCard";

const ServiceBox: React.FC = () => {
  const [activeDot, setActiveDot] = useState(0);

  const services = [
    {
      iconSrc: "/images/ServiceIcon/BackendDev.png",
      altText: "BackEnd Icon",
      serviceText: "Develop scalable and quality backend applications.",
      titleText: "BackEnd Development",
    },
    {
      iconSrc: "/images/ServiceIcon/frontendDev.png",
      altText: "FrontEnd Icon",
      serviceText:
        "Developing complex and intuitive web applications with optimized user interfaces.",
      titleText: "FrontEnd Development",
    },
    {
      iconSrc: "/images/ServiceIcon/mobile-applicationDev.png",
      altText: "MobileDev Icon",
      serviceText:
        "Building robust mobile applications for Android and iOS with performance and scalability.",
      titleText: "Mobile Application",
    },
    {
      iconSrc: "/images/ServiceIcon/machine-learningDev.png",
      altText: "Machine Learning Icon",
      serviceText:
        "Designing machine learning models for predictive analysis and data-driven decision-making.",
      titleText: "Machine Learning",
    },
    {
      iconSrc: "/images/ServiceIcon/data-scientist.png",
      altText: "Data Analyst Icon",
      serviceText:
        "Extracting insights from data to drive business decisions and performance.",
      titleText: "Data Analyst",
    },
  ];

  const servicesPerSlide = 3;
  const maxIndex = Math.ceil(services.length / servicesPerSlide) - 1;

  const handleNext = () => {
    setActiveDot((prev) => Math.min(prev + 1, maxIndex));
  };

  const handlePrev = () => {
    setActiveDot((prev) => Math.max(prev - 1, 0));
  };

  const displayedServices = services.slice(
    activeDot * servicesPerSlide,
    (activeDot + 1) * servicesPerSlide,
  );

  return (
    <div className="w-full p-4 md:p-6">
      <div className="flex items-center justify-between gap-4">
        {/* Left chevron button */}
        <button
          type="button"
          onClick={handlePrev}
          disabled={activeDot === 0}
          className="p-2 rounded-full hover:bg-current/10 disabled:opacity-30 disabled:cursor-not-allowed transition-opacity cursor-pointer"
        >
          <TiChevronLeftOutline className="text-3xl" />
        </button>

        {/* Services Cards */}
        <div className="flex justify-center gap-6 flex-1 overflow-hidden py-4">
          {displayedServices.map((service, index) => (
            <ServiceSecCard
              key={index}
              iconSrc={service.iconSrc}
              altText={service.altText}
              serviceText={service.serviceText}
              titleText={service.titleText}
            />
          ))}
        </div>

        {/* Right chevron button */}
        <button
          type="button"
          onClick={handleNext}
          disabled={activeDot >= maxIndex}
          className="p-2 rounded-full hover:bg-current/10 disabled:opacity-30 disabled:cursor-not-allowed transition-opacity cursor-pointer"
        >
          <TiChevronRightOutline className="text-3xl" />
        </button>
      </div>

      {/* Pagination Dots */}
      <div className="flex justify-center gap-2 mt-4">
        {Array.from({ length: maxIndex + 1 }).map((_, dotIndex) => (
          <button
            key={dotIndex}
            type="button"
            onClick={() => setActiveDot(dotIndex)}
            className={`w-2.5 h-2.5 rounded-full border border-current transition-all ${
              activeDot === dotIndex ? "bg-current scale-125" : "bg-transparent opacity-40"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default ServiceBox;
