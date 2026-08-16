"use client";

import React from "react";
import { CiLocationOn } from "react-icons/ci";

const ContactMeSecLocation: React.FC = () => {
  return (
    <div className="w-full flex items-center gap-4 py-2">
      <CiLocationOn className="text-2xl text-teal-400 flex-shrink-0" />
      <span className="text-base md:text-lg font-medium opacity-90">
        Addis Ababa, Ethiopia
      </span>
    </div>
  );
};

export default ContactMeSecLocation;
