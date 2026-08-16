"use client";

import React from "react";
import Image from "next/image";
import { useColorMode } from "@/context/ThemeContext";

const AboutSecImage: React.FC = () => {
  const { colorMode } = useColorMode();
  const isLight = colorMode === "light";

  return (
    <div
      className={`hidden md:block w-[360px] h-[340px] overflow-hidden shadow-xl rounded-tl-[80%] rounded-bl-[40%] rounded-tr-[50px] rounded-br-[150px] border-[10px] relative transition-all duration-300 ${
        isLight ? "border-white" : "border-[#121212]"
      }`}
    >
      <Image
        src="/images/ProfilePicture-2.png"
        alt="Yihun Shekuri Profile Photo"
        fill
        className="object-cover object-center"
      />
    </div>
  );
};

export default AboutSecImage;
