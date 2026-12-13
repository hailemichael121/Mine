"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { MobileProjectData } from "./ScreenContent";
import { useColorMode } from "@/context/ThemeContext";
import { glassCardClasses } from "../glassStyles";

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
    <div className="flex flex-col gap-3 w-full">
      <div className="flex items-center justify-between w-full px-1">
        <span className="text-xs font-bold uppercase tracking-wider opacity-75">
          Apps ({apps.length})
        </span>
        <span className="text-xs opacity-55 font-mono">
          {selectedIndex >= 0 ? `${selectedIndex + 1} / ${apps.length}` : "Select an app"}
        </span>
      </div>

      <div className="w-full overflow-x-auto pb-1 pt-1 flex items-stretch gap-3 no-scrollbar scroll-smooth snap-x snap-mandatory px-0.5">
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
              className={`flex-shrink-0 snap-start p-3 cursor-pointer flex items-center gap-3 min-w-[200px] sm:min-w-[228px] max-w-[272px] text-left ${glassCardClasses(isLight, isSelected)}`}
            >
              <div
                className={`relative w-11 h-11 rounded-[14px] overflow-hidden border flex-shrink-0 shadow-sm ${
                  isSelected ? "border-black/10 dark:border-white/20" : "border-current/15"
                }`}
              >
                <Image src={app.icon} alt={app.title} fill className="object-cover" />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-1">
                  <h4 className="font-semibold text-xs sm:text-sm truncate tracking-tight">
                    {app.title}
                  </h4>
                  {app.status === "wip" && (
                    <span className="px-1.5 py-0.5 text-[9px] font-bold rounded-md bg-amber-500/90 text-white">
                      WIP
                    </span>
                  )}
                </div>
                <p className="text-[10px] sm:text-[11px] opacity-60 mt-0.5 truncate">
                  {app.tags.slice(0, 2).join(" · ")}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};