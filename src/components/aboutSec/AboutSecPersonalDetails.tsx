"use client";

import React from "react";
import { CiMicrophoneOn } from "react-icons/ci";
import { TfiEmail } from "react-icons/tfi";
import { FaLinkedinIn } from "react-icons/fa";
import { PiBracketsCurlyLight } from "react-icons/pi";

type PersonalDetail = {
  icon: React.ElementType;
  label: string;
  value: string;
  isLink?: boolean;
  linkUrl?: string;
};

const personalDetails: PersonalDetail[] = [
  { icon: CiMicrophoneOn, label: "Name", value: "Yihun Shekuri" },
  {
    icon: TfiEmail,
    label: "Email",
    value: "yihunaashe@gmail.com",
    isLink: true,
    linkUrl: "mailto:yihunaashe@gmail.com",
  },
  {
    icon: PiBracketsCurlyLight,
    label: "Freelance",
    value: "Available for hire",
    isLink: true,
    linkUrl: "https://www.upwork.com",
  },
  {
    icon: FaLinkedinIn,
    label: "LinkedIn",
    value: "www.linkedin.com/in/hailemichael121",
    isLink: true,
    linkUrl: "https://www.linkedin.com/in/hailemichael121",
  },
];

const AboutSecPersonalDetails: React.FC = () => {
  return (
    <div className="flex flex-col gap-4 w-full">
      <h3 className="text-xl md:text-2xl font-bold">Personal Details</h3>
      <div className="flex flex-col gap-3 w-full">
        {personalDetails.map((detail, index) => {
          const Icon = detail.icon;
          return (
            <div
              key={index}
              className="flex items-center gap-4 text-sm md:text-base flex-wrap"
            >
              <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 w-36 flex-shrink-0">
                <Icon className="text-xl flex-shrink-0" />
                <span className="font-medium">{detail.label}:</span>
              </div>

              {detail.isLink ? (
                <a
                  href={detail.linkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium hover:text-teal-400 hover:underline transition-colors break-all"
                >
                  {detail.value}
                </a>
              ) : (
                <span className="font-medium">{detail.value}</span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AboutSecPersonalDetails;
