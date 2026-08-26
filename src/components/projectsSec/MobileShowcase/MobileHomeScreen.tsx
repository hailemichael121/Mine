"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { FiExternalLink } from "react-icons/fi";

export interface MobileAppItem {
  id: number;
  title: string;
  icon: string;
  status?: "live" | "wip";
}

export interface ExtraItem {
  id: string;
  type: "external-link" | "app";
  label: string;
  icon: string;
  href?: string;
}

interface Props {
  apps: MobileAppItem[];
  extras: ExtraItem[];
  onAppSelect: (id: number) => void;
  onDoubleTapLock?: () => void;
}

const AppIcon: React.FC<{
  icon: string;
  title: string;
  status?: "live" | "wip";
  onClick?: () => void;
  size?: string;
}> = ({ icon, title, status, onClick }) => (
  <div className="flex flex-col items-center gap-1.5 w-full">
    <div
      onClick={(e) => {
        e.stopPropagation();
        onClick?.();
      }}
      className="relative w-14 h-14 rounded-[22%] overflow-hidden shadow-lg border border-white/15 cursor-pointer flex-shrink-0 active:scale-95 transition-transform"
    >
      <Image src={icon} alt={title} fill className="object-cover" />
      {status === "wip" && (
        <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-amber-500 border-2 border-black text-white text-[9px] font-extrabold flex items-center justify-center">
          !
        </span>
      )}
    </div>
    <span className="text-[11px] font-medium text-white drop-shadow truncate text-center w-full">
      {title}
    </span>
  </div>
);

export const MobileHomeScreen: React.FC<Props> = ({
  apps,
  extras,
  onAppSelect,
  onDoubleTapLock,
}) => {
  const [folderOpen, setFolderOpen] = useState(false);
  const [lastTap, setLastTap] = useState(0);

  const handleWallpaperClick = () => {
    const now = Date.now();
    if (now - lastTap < 300) {
      onDoubleTapLock?.();
      setLastTap(0);
    } else {
      setLastTap(now);
    }
  };

  const primaryApps = useMemo(() => apps.slice(0, 6), [apps]);
  const folderApps = useMemo(() => apps.slice(6), [apps]);
  const dockApps = useMemo(() => apps.slice(0, 4), [apps]);

  return (
    <div
      onClick={handleWallpaperClick}
      className="w-full h-full relative flex flex-col justify-between pt-10 pb-6 px-4 select-none"
    >
      {/* Top App Grid */}
      <div className="grid grid-cols-4 gap-y-5 gap-x-2 w-full z-10">
        {primaryApps.map((app) => (
          <AppIcon
            key={app.id}
            icon={app.icon}
            title={app.title}
            status={app.status}
            onClick={() => onAppSelect(app.id)}
          />
        ))}

        {/* More Apps Folder */}
        {folderApps.length > 0 && (
          <div className="flex flex-col items-center gap-1.5 w-full">
            <div
              onClick={(e) => {
                e.stopPropagation();
                setFolderOpen(true);
              }}
              className="relative w-14 h-14 rounded-[22%] bg-white/20 backdrop-blur-md border border-white/20 p-1.5 grid grid-cols-2 gap-1 cursor-pointer shadow-lg active:scale-95 transition-transform"
            >
              {folderApps.slice(0, 4).map((fApp) => (
                <div
                  key={fApp.id}
                  className="relative w-full h-full rounded-[22%] overflow-hidden"
                >
                  <Image src={fApp.icon} alt={fApp.title} fill className="object-cover" />
                </div>
              ))}
            </div>
            <span className="text-[11px] font-medium text-white drop-shadow truncate">
              More Apps
            </span>
          </div>
        )}

        {/* Extra Action Icons (e.g. Releases) */}
        {extras.map((extra) => (
          <div key={extra.id} className="flex flex-col items-center gap-1.5 w-full">
            <a
              href={extra.href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="relative w-14 h-14 rounded-[22%] overflow-hidden bg-white/20 backdrop-blur-md border border-white/20 p-2.5 flex items-center justify-center cursor-pointer shadow-lg active:scale-95 transition-transform"
            >
              <Image src={extra.icon} alt={extra.label} fill className="object-contain p-2" />
            </a>
            <span className="text-[11px] font-medium text-white drop-shadow truncate flex items-center gap-0.5">
              <span>{extra.label}</span>
              <FiExternalLink className="text-[9px]" />
            </span>
          </div>
        ))}
      </div>

      {/* iOS Bottom Dock */}
      <div className="w-full bg-white/20 backdrop-blur-xl border border-white/20 rounded-[30px] p-2.5 grid grid-cols-4 gap-2 shadow-2xl z-10">
        {dockApps.map((dApp) => (
          <div
            key={`dock-${dApp.id}`}
            onClick={(e) => {
              e.stopPropagation();
              onAppSelect(dApp.id);
            }}
            className="relative aspect-square w-full rounded-[22%] overflow-hidden shadow-md active:scale-90 transition-transform cursor-pointer"
          >
            <Image src={dApp.icon} alt={dApp.title} fill className="object-cover" />
          </div>
        ))}
      </div>

      {/* Expanded Folder Modal Overlay */}
      <AnimatePresence>
        {folderOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={(e) => {
              e.stopPropagation();
              setFolderOpen(false);
            }}
            className="absolute inset-0 z-50 bg-black/70 backdrop-blur-xl flex flex-col items-center justify-center p-6"
          >
            <h4 className="text-white font-bold text-lg mb-6">More Applications</h4>
            <div className="grid grid-cols-3 gap-6 bg-white/10 border border-white/20 rounded-3xl p-6 shadow-2xl max-w-xs">
              {folderApps.map((app) => (
                <AppIcon
                  key={`folder-${app.id}`}
                  icon={app.icon}
                  title={app.title}
                  status={app.status}
                  onClick={() => {
                    setFolderOpen(false);
                    onAppSelect(app.id);
                  }}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
