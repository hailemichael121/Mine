"use client";

import React from "react";
import { useColorMode } from "@/context/ThemeContext";
import { contactMutedText } from "./contactStyles";

type Props = {
  icon: React.ElementType;
  children: React.ReactNode;
  href?: string;
};

const ContactDetailRow: React.FC<Props> = ({ icon: Icon, children, href }) => {
  const { colorMode } = useColorMode();
  const isLight = colorMode === "light";
  const rowClass = `flex w-full items-center gap-2.5 py-1 text-sm md:text-base ${contactMutedText(isLight)}`;

  const inner = (
    <>
      <Icon
        className={`shrink-0 text-base ${isLight ? "text-slate-600" : "text-white/70"}`}
        aria-hidden
      />
      <span className="font-medium leading-snug break-all">{children}</span>
    </>
  );

  if (href) {
    return (
      <a href={href} className={`${rowClass} hover:underline underline-offset-2`}>
        {inner}
      </a>
    );
  }

  return <div className={rowClass}>{inner}</div>;
};

export default ContactDetailRow;