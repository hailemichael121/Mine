"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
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
  featured?: boolean;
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
  featured,
  variant = "card",
}) => {
  const { colorMode } = useColorMode();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const isLight = colorMode === "light";

  const links = (
    <div className="flex items-center gap-3">
      {sourceLink && (
        <a
          href={sourceLink}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className={`px-3 py-1 rounded-full border text-xs font-semibold flex items-center gap-1.5 transition-all hover:opacity-80 ${
            isLight
              ? "border-black text-black"
              : "border-white text-white"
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
          className={`px-3 py-1 rounded-full border text-xs font-semibold flex items-center gap-1.5 transition-all hover:opacity-80 ${
            isLight
              ? "border-black text-black"
              : "border-white text-white"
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
          className={`w-full text-left p-4 rounded-xl border transition-all duration-300 flex flex-col gap-3 cursor-pointer ${
            isLight
              ? "bg-white text-black border-black shadow-[0_18px_36px_-30px_rgba(0,0,0,0.3)]"
              : "bg-[#262626] text-white border-white shadow-[0_18px_36px_-30px_rgba(255,255,255,0.2)]"
          }`}
        >
          <div>
            {category && (
              <span className="text-xs opacity-60 font-semibold uppercase tracking-wider block mb-1">
                {category}
              </span>
            )}
            <h4 className="font-bold text-base truncate mb-1">{title}</h4>
            <p className="text-xs opacity-75 line-clamp-2 mb-3">{description}</p>
            {tags && tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mb-2">
                {tags.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 text-[10px] font-medium rounded-full border border-current opacity-80"
                  >
                    {tag}
                  </span>
                ))}
                {tags.length > 3 && (
                  <span className="px-2 py-0.5 text-[10px] font-medium rounded-full border border-current opacity-80">
                    +{tags.length - 3}
                  </span>
                )}
              </div>
            )}
          </div>

          <div className="flex items-center justify-end gap-2 pt-1">
            {sourceLink && (
              <a
                href={sourceLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="p-1.5 rounded-full border border-current inline-flex hover:opacity-80"
              >
                <BsGithub className="text-sm" />
              </a>
            )}
            {siteLink && (
              <a
                href={siteLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="p-1.5 rounded-full border border-current inline-flex hover:opacity-80"
              >
                <GrLink className="text-sm" />
              </a>
            )}
            <span className="p-1.5 rounded-full border border-current inline-flex">
              <FiChevronRight className="text-sm" />
            </span>
          </div>
        </button>
      ) : (
        <motion.div
          initial={{ scale: 0.94, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.015, translateY: -5 }}
          className="h-full"
        >
          <div
            onClick={() => setIsModalOpen(true)}
            className={`relative w-full h-full rounded-[28px] border p-6 cursor-pointer transition-all duration-300 flex flex-col justify-between backdrop-blur-2xl backdrop-saturate-150 hover:-translate-y-0.5 ${
              isLight
                ? "bg-white/[0.82] text-black border-white/90 shadow-[0_18px_48px_rgba(15,23,42,0.1),inset_0_1px_0_rgba(255,255,255,0.95),inset_0_-1px_0_rgba(15,23,42,0.04)] hover:shadow-[0_22px_56px_rgba(15,23,42,0.14)]"
                : "bg-white/[0.07] text-white border-white/14 shadow-[0_22px_56px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.1)] hover:shadow-[0_26px_64px_rgba(0,0,0,0.58)]"
            }`}
          >
            <div className="relative z-10">
              {featured && (
                <span
                  className={`inline-block mb-2 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-full ${
                    isLight ? "bg-black/5 text-black/70" : "bg-white/10 text-white/80"
                  }`}
                >
                  Featured
                </span>
              )}
              <h3 className="text-lg md:text-xl font-bold tracking-tight mb-2">
                {title}
              </h3>
              <p className="text-sm opacity-75 line-clamp-3 leading-relaxed mb-4">
                {description}
              </p>

              {/* Tags */}
              {tags && tags.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-0.5 text-xs font-medium rounded-full border border-current opacity-85"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Links at bottom */}
            <div className="relative z-10 pt-2">{links}</div>
          </div>
        </motion.div>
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
