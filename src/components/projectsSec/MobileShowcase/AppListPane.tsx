"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { MobileProjectData } from "./ScreenContent";
import { useColorMode } from "@/context/ThemeContext";

interface Props {
  apps: MobileProjectData[];
  selectedAppId: number | null;
  onAppSelect: (id: number) => void;
}

export const AppListPane: React.FC<Props> = ({
  apps,
  selectedAppId,
  onAppSelect,
}) => {
  const { colorMode } = useColorMode();
  const isLight = colorMode === "light";
  const selectedIndex = apps.findIndex((a) => a.id === selectedAppId);
  const itemRefs = useRef<{ [key: number]: HTMLButtonElement | null }>({});

  useEffect(() => {
    if (selectedAppId && itemRefs.current[selectedAppId]) {
      itemRefs.current[selectedAppId]?.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });
    }
  }, [selectedAppId]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        const nextIdx = (selectedIndex + 1) % apps.length;
        onAppSelect(apps[nextIdx].id);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        const prevIdx = (selectedIndex - 1 + apps.length) % apps.length;
        onAppSelect(apps[prevIdx].id);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedIndex, apps, onAppSelect]);

  return (
    <div className="flex flex-col gap-3 w-full">
      {/* Header Badge */}
      <div className="flex items-center justify-between w-full px-1">
        <span className="text-xs font-bold uppercase tracking-wider opacity-75">
          📱 Mobile Applications
        </span>
        <span className="px-2 py-0.5 text-xs font-mono rounded-full border border-current opacity-70">
          {selectedIndex >= 0
            ? `${selectedIndex + 1} of ${apps.length}`
            : `${apps.length} Apps`}
        </span>
      </div>

      {/* Scrollable Apps Container */}
      <div className="w-full max-h-[320px] lg:max-h-[520px] xl:max-h-[580px] overflow-y-auto pr-1 flex flex-col gap-2.5 overscroll-contain no-scrollbar">
        {apps.map((app) => {
          const isSelected = app.id === selectedAppId;
          return (
            <button
              key={app.id}
              ref={(el: HTMLButtonElement | null) => {
                itemRefs.current[app.id] = el;
              }}
              type="button"
              onClick={() => onAppSelect(app.id)}
              className={`w-full text-left p-3 rounded-2xl border transition-all duration-200 cursor-pointer flex items-center gap-3 ${
                isSelected
                  ? isLight
                    ? "bg-black/5 border-black shadow-sm scale-[1.01]"
                    : "bg-white/10 border-white shadow-sm scale-[1.01]"
                  : "bg-transparent border-transparent hover:bg-current/5"
              }`}
            >
              <div
                className={`relative w-11 h-11 rounded-xl overflow-hidden border flex-shrink-0 ${
                  isLight ? "border-black/20" : "border-white/20"
                }`}
              >
                <Image
                  src={app.icon}
                  alt={app.title}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-1">
                  <h4 className="font-bold text-sm truncate">{app.title}</h4>
                  {app.status === "wip" && (
                    <span className="px-1.5 py-0.2 text-[10px] font-bold rounded bg-amber-500 text-white">
                      WIP
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-1.5 mt-1">
                  <span className="px-2 py-0.5 text-[10px] rounded-full bg-current/10 font-medium opacity-80">
                    {app.tags[0]}
                  </span>
                  {app.tags[1] && (
                    <span className="px-2 py-0.5 text-[10px] rounded-full bg-current/10 font-medium opacity-80">
                      {app.tags[1]}
                    </span>
                  )}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
