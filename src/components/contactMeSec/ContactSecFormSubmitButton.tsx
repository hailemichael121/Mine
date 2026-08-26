"use client";

import React from "react";
import { useColorMode } from "@/context/ThemeContext";

interface Props {
  colorMode?: "light" | "dark";
  isDisabled: boolean;
  isLoading: boolean;
}

const ContactSecFormSubmitButton: React.FC<Props> = ({
  isDisabled,
  isLoading,
}) => {
  const { colorMode } = useColorMode();
  const isLight = colorMode === "light";

  return (
    <button
      type="submit"
      disabled={isDisabled || isLoading}
      className={`w-full md:w-auto px-8 py-3 rounded-full font-bold text-sm md:text-base border transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-[4px_5px_4px_#E47580] ${
        isDisabled
          ? "opacity-50 cursor-not-allowed bg-gray-300 text-gray-500 border-gray-400"
          : isLight
          ? "bg-white text-[#222222] border-[#30F2F2] hover:bg-[#30F0F0] hover:text-black"
          : "bg-[#222222] text-white border-[#30F2F2] hover:bg-[#30F0F0] hover:text-black"
      }`}
    >
      {isLoading && (
        <svg
          className="animate-spin h-4 w-4 text-current"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8v8H4z"
          />
        </svg>
      )}
      <span>{isLoading ? "Sending..." : "Submit"}</span>
    </button>
  );
};

export default ContactSecFormSubmitButton;
