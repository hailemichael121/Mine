"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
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
  const scrollerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<{ [key: number]: HTMLButtonElement | null }>({});
  const drag = useRef({ active: false, startX: 0, scrollLeft: 0, moved: false });
  const [page, setPage] = useState(0);
  const [pageCount, setPageCount] = useState(1);

  const measure = () => {
    const el = scrollerRef.current;
    if (!el) return;
    const pages = Math.max(1, Math.ceil(el.scrollWidth / el.clientWidth));
    setPageCount(pages);
    setPage(Math.round(el.scrollLeft / el.clientWidth));
  };

  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [apps.length]);

  useEffect(() => {
    if (selectedAppId && itemRefs.current[selectedAppId]) {
      itemRefs.current[selectedAppId]?.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "center",
      });
    }
  }, [selectedAppId]);

  const scrollByPage = (dir: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: "smooth" });
  };

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    const el = scrollerRef.current;
    if (!el) return;
    drag.current = { active: true, startX: event.clientX, scrollLeft: el.scrollLeft, moved: false };
    el.setPointerCapture(event.pointerId);
  };

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const el = scrollerRef.current;
    if (!el || !drag.current.active) return;
    const dx = event.clientX - drag.current.startX;
    if (Math.abs(dx) > 6) drag.current.moved = true;
    el.scrollLeft = drag.current.scrollLeft - dx;
  };

  const onPointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    drag.current.active = false;
    scrollerRef.current?.releasePointerCapture(event.pointerId);
    measure();
  };

  return (
    <div className="flex flex-col gap-3 w-full">
      <div className="flex items-center justify-between w-full px-1">
        <span className="text-xs font-bold uppercase tracking-wider opacity-75">
          Apps ({apps.length})
        </span>
        <div className="flex items-center gap-1">
          <button
            type="button"
            aria-label="Previous apps"
            onClick={() => scrollByPage(-1)}
            className="w-8 h-8 rounded-full border border-current/15 flex items-center justify-center hover:bg-current/5"
          >
            <FiChevronLeft />
          </button>
          <button
            type="button"
            aria-label="Next apps"
            onClick={() => scrollByPage(1)}
            className="w-8 h-8 rounded-full border border-current/15 flex items-center justify-center hover:bg-current/5"
          >
            <FiChevronRight />
          </button>
        </div>
      </div>

      <div
        ref={scrollerRef}
        onScroll={measure}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        className="w-full overflow-x-auto pb-1 pt-1 flex items-stretch gap-3 no-scrollbar scroll-smooth snap-x snap-mandatory px-0.5 cursor-grab active:cursor-grabbing touch-pan-x"
      >
        {apps.map((app) => {
          const isSelected = app.id === selectedAppId;
          return (
            <button
              key={app.id}
              ref={(el: HTMLButtonElement | null) => {
                itemRefs.current[app.id] = el;
              }}
              type="button"
              onClick={() => {
                if (drag.current.moved) {
                  drag.current.moved = false;
                  return;
                }
                onAppSelect(app.id);
              }}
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

      {pageCount > 1 && (
        <div className="flex items-center justify-center gap-1.5" aria-label="App pages">
          {Array.from({ length: pageCount }, (_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`App page ${i + 1}`}
              onClick={() => {
                const el = scrollerRef.current;
                if (!el) return;
                el.scrollTo({ left: i * el.clientWidth, behavior: "smooth" });
              }}
              className={`h-1.5 rounded-full transition-all ${
                i === Math.min(page, pageCount - 1) ? "w-5 bg-current" : "w-1.5 bg-current/30"
              }`}
            />
          ))}
          <span className="sr-only">
            {selectedIndex >= 0 ? `${selectedIndex + 1} of ${apps.length}` : ""}
          </span>
        </div>
      )}
    </div>
  );
};
