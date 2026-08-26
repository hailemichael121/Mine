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
        inline: "center",
      });
    }
  }, [selectedAppId]);

  return (
    <div className="flex flex-col gap-3 w-full py-2">
      {/* Header Badge */}
      <div className="flex items-center justify-between w-full px-2">
        <span className="text-xs font-bold uppercase tracking-wider opacity-75">
          📱 Mobile Applications ({apps.length})
        </span>
        <span className="text-xs opacity-60 font-mono">
          {selectedIndex >= 0 ? `Selected #${selectedIndex + 1}` : "Tap an app to explore"}
        </span>
      </div>

      {/* Horizontal Scrollable Apps List */}
      <div className="w-full overflow-x-auto pb-2 pt-1 flex items-center gap-3 no-scrollbar scroll-smooth snap-x snap-mandatory px-1">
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
              className={`flex-shrink-0 snap-start p-2.5 sm:p-3 rounded-2xl border transition-all duration-200 cursor-pointer flex items-center gap-3 min-w-[200px] sm:min-w-[240px] max-w-[280px] text-left ${
                isSelected
                  ? isLight
                    ? "bg-black text-white border-black shadow-md scale-[1.02]"
                    : "bg-white text-black border-white shadow-md scale-[1.02]"
                  : isLight
                  ? "bg-gray-50 hover:bg-gray-100 border-gray-200 text-black"
                  : "bg-[#1A1A1A] hover:bg-[#222222] border-gray-800 text-white"
              }`}
            >
              <div
                className={`relative w-10 h-10 sm:w-11 sm:h-11 rounded-xl overflow-hidden border flex-shrink-0 ${
                  isSelected
                    ? isLight
                      ? "border-white/30"
                      : "border-black/30"
                    : "border-current/20"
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
                  <h4 className="font-bold text-xs sm:text-sm truncate">{app.title}</h4>
                  {app.status === "wip" && (
                    <span className="px-1.5 py-0.2 text-[9px] font-bold rounded bg-amber-500 text-white">
                      WIP
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-1 mt-1">
                  <span className="px-2 py-0.5 text-[9px] sm:text-[10px] rounded-full bg-current/10 font-medium truncate">
                    {app.tags[0]}
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
