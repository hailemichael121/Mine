"use client";

import React from "react";
import { useColorMode } from "@/context/ThemeContext";

interface Props {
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
      className={[
        "inline-flex min-w-[132px] items-center justify-center gap-2 rounded-md px-5 py-2.5 text-sm font-medium transition-colors duration-150",
        "border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-0",
        isLight
          ? "focus-visible:ring-slate-400/40"
          : "focus-visible:ring-white/25",
        isDisabled || isLoading
          ? isLight
            ? "cursor-not-allowed border-slate-200 bg-slate-100 text-slate-400"
            : "cursor-not-allowed border-white/8 bg-white/[0.04] text-white/35"
          : isLight
            ? "border-slate-900 bg-slate-900 text-white hover:bg-slate-800"
            : "border-white/25 bg-white text-slate-900 hover:bg-white/90",
      ].join(" ")}
    >
      {isLoading ? (
        <svg
          className="h-4 w-4 animate-spin"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          aria-hidden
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
      ) : null}
      <span>{isLoading ? "Sending…" : "Send message"}</span>
    </button>
  );
};

export default ContactSecFormSubmitButton;