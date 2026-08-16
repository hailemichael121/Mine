"use client";

import React from "react";
import { TfiEmail } from "react-icons/tfi";

const ContactMeEmail: React.FC = () => {
  return (
    <div className="w-full flex items-center gap-4 py-2">
      <TfiEmail className="text-xl text-teal-400 flex-shrink-0" />
      <a
        href="mailto:yihunaashe@gmail.com"
        target="_blank"
        rel="noopener noreferrer"
        className="text-base md:text-lg text-blue-500 hover:text-blue-400 hover:underline transition-colors font-medium break-all"
      >
        yihunaashe@gmail.com
      </a>
    </div>
  );
};

export default ContactMeEmail;
