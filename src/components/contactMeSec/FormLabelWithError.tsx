"use client";

import React, { useState } from "react";
import { useColorMode } from "@/context/ThemeContext";

interface Props {
  label: string;
  name: string;
  value: string;
  onChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => void;
  error: string;
  placeholder?: string;
  type?: string;
  isTextArea?: boolean;
  isDisabled?: boolean;
}

const FloatingLabelInput: React.FC<Props> = ({
  label,
  name,
  value,
  onChange,
  error,
  type = "text",
  isTextArea = false,
  isDisabled = false,
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const { colorMode } = useColorMode();
  const isLight = colorMode === "light";

  const isLifted = Boolean(value || isFocused);

  return (
    <div className="relative w-full mt-4 flex flex-col">
      <label
        htmlFor={name}
        className={`absolute left-3 transition-all duration-200 pointer-events-none z-10 font-medium ${
          isLifted
            ? "top-1 text-[11px] text-teal-400 font-bold"
            : "top-1/2 -translate-y-1/2 text-sm text-gray-400"
        }`}
      >
        {label}
      </label>

      {!isTextArea ? (
        <input
          id={name}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          disabled={isDisabled}
          className={`w-full min-w-[260px] sm:min-w-[300px] h-[56px] pt-4 px-3 rounded-lg border text-sm font-medium transition-all focus:outline-none focus:ring-1 focus:ring-teal-400 ${
            error ? "border-red-500" : "border-gray-300 dark:border-gray-700"
          } ${
            isLight
              ? "bg-[#d6d6d6]/50 text-black focus:bg-white"
              : "bg-[#1A1A1A] text-white focus:bg-[#222222]"
          } ${isFocused ? "shadow-[4px_5px_4px_#E47580]" : ""}`}
        />
      ) : (
        <textarea
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          rows={4}
          disabled={isDisabled}
          className={`w-full min-w-[260px] sm:min-w-[300px] pt-5 px-3 rounded-lg border text-sm font-medium transition-all focus:outline-none focus:ring-1 focus:ring-teal-400 ${
            error ? "border-red-500" : "border-gray-300 dark:border-gray-700"
          } ${
            isLight
              ? "bg-[#d6d6d6]/50 text-black focus:bg-white"
              : "bg-[#1A1A1A] text-white focus:bg-[#222222]"
          } ${isFocused ? "shadow-[4px_5px_4px_#E47580]" : ""}`}
        />
      )}

      {error && (
        <span className="text-xs text-red-500 mt-1 font-medium">{error}</span>
      )}
    </div>
  );
};

export default FloatingLabelInput;
