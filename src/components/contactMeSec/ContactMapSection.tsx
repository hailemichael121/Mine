"use client";

import React from "react";
import { FiArrowUpRight } from "react-icons/fi";
import { useColorMode } from "@/context/ThemeContext";
import { SITE_CONTACT } from "@/config/siteContact";
import { contactDivider, contactMutedText } from "./contactStyles";

const ContactMapSection: React.FC = () => {
  const { colorMode } = useColorMode();
  const isLight = colorMode === "light";

  const frameBorder = isLight
    ? "border-slate-300/90 ring-1 ring-slate-900/[0.04]"
    : "border-white/15 ring-1 ring-white/[0.06]";

  return (
    <section className="mt-7 w-full" aria-label="Location map">
      <div className="mb-2.5 flex items-end justify-between gap-3">
        <MapHeader isLight={isLight} />
        <a
          href={SITE_CONTACT.mapsOpenUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex shrink-0 items-center gap-1 text-xs font-medium transition-opacity hover:opacity-80 ${contactMutedText(isLight)}`}
        >
          Open in Maps
          <FiArrowUpRight className="text-sm" aria-hidden />
        </a>
      </div>

      <MapFrame isLight={isLight} frameBorder={frameBorder}>
        <iframe
          src={SITE_CONTACT.mapsEmbedUrl}
          title={`Map — ${SITE_CONTACT.city}, ${SITE_CONTACT.country}`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className={`absolute inset-0 h-full w-full border-0 transition-[filter] duration-300 ${
            isLight
              ? "grayscale-[0.45] contrast-[0.97] group-hover:grayscale-[0.15]"
              : "grayscale-[0.35] contrast-[0.92] opacity-95 group-hover:grayscale-0 group-hover:opacity-100"
          }`}
        />
        <span
          className={`pointer-events-none absolute left-3 top-3 rounded-sm border px-2 py-1 text-[10px] font-medium tracking-wide uppercase ${
            isLight
              ? "border-slate-200 bg-white text-slate-600"
              : "border-white/15 bg-[#141414] text-white/75"
          }`}
        >
          {SITE_CONTACT.city}
        </span>
      </MapFrame>

      <div
        className={`mt-2 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-t pt-2 text-xs ${contactDivider(isLight)} ${contactMutedText(isLight)}`}
      >
        <span>
          {SITE_CONTACT.city}, {SITE_CONTACT.country}
        </span>
        <span className="tabular-nums">{SITE_CONTACT.timezoneLabel}</span>
      </div>
    </section>
  );
};

function MapFrame({
  isLight,
  frameBorder,
  children,
}: {
  isLight: boolean;
  frameBorder: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`group relative aspect-[16/10] w-full overflow-hidden rounded-md border ${frameBorder}`}
    >
      {children}
      <div
        className={`pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] ${
          isLight ? "shadow-[inset_0_1px_0_0_rgba(255,255,255,0.65)]" : ""
        }`}
        aria-hidden
      />
    </div>
  );
}

function MapHeader({ isLight }: { isLight: boolean }) {
  return (
    <div>
      <p
        className={`text-[11px] font-medium uppercase tracking-wider ${contactMutedText(isLight)}`}
      >
        Map
      </p>
      <p
        className={`mt-0.5 text-sm font-medium ${isLight ? "text-slate-800" : "text-white/90"}`}
      >
        Based in {SITE_CONTACT.city}
      </p>
    </div>
  );
}

export default ContactMapSection;