"use client";

import React, { useState } from "react";
import Image from "next/image";
import { BsGithub } from "react-icons/bs";
import { GrLink } from "react-icons/gr";
import { FiChevronRight } from "react-icons/fi";
import ProjectModal from "./ProjectModal";
import { useColorMode } from "@/context/ThemeContext";

interface Props {
  title: string;
  description: string;
  images?: string[];
  video?: string;
  tags?: string[];
  siteLink?: string;
  sourceLink?: string;
  category?: string;
  variant?: "card" | "compact";
}

const ProjectSecCard: React.FC<Props> = ({
  title,
  description,
  images,
  video,
  tags,
  siteLink,
  sourceLink,
  category,
  variant = "card",
}) => {
  const { colorMode } = useColorMode();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const isLight = colorMode === "light";

  const primaryImage = images?.[0];

  const links = (
    <div className="flex items-center gap-2">
      {sourceLink && (
        <a
          href={sourceLink}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className={`p-2 rounded-full border transition-all hover:scale-110 ${
            isLight
              ? "border-black/20 text-black hover:border-black"
              : "border-white/20 text-white hover:border-white"
          }`}
          title="GitHub Repository"
        >
          <BsGithub className="text-base" />
        </a>
      )}
      {siteLink && (
        <a
          href={siteLink}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className={`p-2 rounded-full border transition-all hover:scale-110 ${
            isLight
              ? "border-black/20 text-black hover:border-black"
              : "border-white/20 text-white hover:border-white"
          }`}
          title="Live Site"
        >
          <GrLink className="text-base" />
        </a>
      )}
    </div>
  );

  return (
    <>
      {variant === "compact" ? (
        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
          className={`w-full text-left p-4 rounded-xl border transition-all duration-300 flex items-center justify-between cursor-pointer group ${
            isLight
              ? "bg-white text-black border-black/20 hover:border-black shadow-[0_18px_36px_-30px_rgba(0,0,0,0.3)]"
              : "bg-[#262626] text-white border-white/20 hover:border-white shadow-[0_18px_36px_-30px_rgba(255,255,255,0.2)]"
          }`}
        >
          <div className="min-w-0 pr-3">
            <h4 className="font-bold text-base truncate">{title}</h4>
            <p className="text-xs opacity-70 truncate mt-0.5">{description}</p>
          </div>
          <FiChevronRight className="text-lg opacity-60 group-hover:translate-x-1 transition-transform flex-shrink-0" />
        </button>
      ) : (
        <div
          onClick={() => setIsModalOpen(true)}
          className={`w-full rounded-2xl border overflow-hidden transition-all duration-300 flex flex-col cursor-pointer group ${
            isLight
              ? "bg-white text-black border-black/15 shadow-sm hover:border-black hover:-translate-y-1.5 hover:shadow-xl"
              : "bg-[#262626] text-white border-white/15 shadow-sm hover:border-white hover:-translate-y-1.5 hover:shadow-xl"
          }`}
        >
          {/* Card Image Thumbnail */}
          <div className="relative w-full aspect-video bg-gray-100 dark:bg-black/30 overflow-hidden">
            {primaryImage ? (
              <Image
                src={primaryImage.startsWith("/") ? primaryImage : `/${primaryImage}`}
                alt={title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-sm opacity-60 font-mono">
                {category || "Project"}
              </div>
            )}
            {category && (
              <span className="absolute top-3 right-3 px-2.5 py-1 text-[11px] font-semibold rounded-full bg-black/60 backdrop-blur-md text-white border border-white/20">
                {category}
              </span>
            )}
          </div>

          {/* Card Body */}
          <div className="p-5 flex-1 flex flex-col justify-between gap-4">
            <div>
              <div className="flex items-start justify-between gap-2 mb-2">
                <h3 className="text-lg font-bold tracking-tight group-hover:text-teal-400 transition-colors">
                  {title}
                </h3>
                {links}
              </div>
              <p className="text-sm opacity-75 line-clamp-3 leading-relaxed">
                {description}
              </p>
            </div>

            {/* Tags */}
            {tags && tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5 pt-2 border-t border-current/10">
                {tags.slice(0, 4).map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-0.5 text-[11px] font-medium rounded-full border border-current opacity-70"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Detail Modal */}
      <ProjectModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={title}
        description={description}
        images={images}
        video={video}
        tags={tags}
        siteLink={siteLink}
        sourceLink={sourceLink}
      />
    </>
  );
};

export default ProjectSecCard;
