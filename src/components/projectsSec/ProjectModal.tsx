"use client";

import React, { useState } from "react";
import Image from "next/image";
import { BsGithub, BsArrowLeft, BsArrowRight } from "react-icons/bs";
import { GrLink } from "react-icons/gr";
import { FaXmark } from "react-icons/fa6";
import { useColorMode } from "@/context/ThemeContext";

interface ProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  description: string;
  images?: string[];
  video?: string;
  tags?: string[];
  siteLink?: string;
  sourceLink?: string;
}

const ProjectModal: React.FC<ProjectModalProps> = ({
  isOpen,
  onClose,
  title,
  description,
  images,
  video,
  tags,
  siteLink,
  sourceLink,
}) => {
  const { colorMode } = useColorMode();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const isDark = colorMode === "dark";

  if (!isOpen) return null;

  const handleNextImage = () => {
    if (images && images.length > 0) {
      setCurrentImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
    }
  };

  const handlePrevImage = () => {
    if (images && images.length > 0) {
      setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
    }
  };

  const currentImg = images?.[currentImageIndex];

  return (
    <div className="fixed inset-0 z-[100000] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />

      {/* Modal Dialog */}
      <div
        className={`relative max-w-4xl w-full rounded-2xl overflow-hidden shadow-2xl border z-10 flex flex-col md:flex-row min-h-[480px] max-h-[90vh] animate-in zoom-in-95 duration-200 ${
          isDark
            ? "bg-[#1A1A1A] text-white border-gray-800"
            : "bg-white text-black border-gray-200"
        }`}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/40 text-white hover:bg-black/60 transition-colors"
        >
          <FaXmark className="w-5 h-5" />
        </button>

        {/* Media Preview Column */}
        <div className="md:w-7/12 relative min-h-[300px] md:min-h-full bg-gray-100 dark:bg-black/40 flex items-center justify-center p-4">
          {video ? (
            <video
              controls
              autoPlay
              className="w-full h-full object-contain rounded-lg"
            >
              <source src={video} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          ) : currentImg ? (
            <div className="relative w-full h-72 md:h-full flex items-center justify-center">
              <Image
                src={currentImg.startsWith("/") ? currentImg : `/${currentImg}`}
                alt={title}
                fill
                className="object-contain p-2"
              />
              {images && images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrevImage}
                    className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/60 text-white hover:bg-black/80 transition-colors shadow-lg z-10"
                  >
                    <BsArrowLeft className="text-lg" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNextImage}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/60 text-white hover:bg-black/80 transition-colors shadow-lg z-10"
                  >
                    <BsArrowRight className="text-lg" />
                  </button>
                  <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-black/60 text-white text-xs px-3 py-1 rounded-full font-mono">
                    {currentImageIndex + 1} / {images.length}
                  </div>
                </>
              )}
            </div>
          ) : (
            <div className="text-sm opacity-60">No Image Available</div>
          )}
        </div>

        {/* Project Information Details Column */}
        <div className="md:w-5/12 p-6 md:p-8 flex flex-col gap-5 overflow-y-auto max-h-[75vh] md:max-h-none">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold">{title}</h2>
            <div className="h-0.5 w-16 bg-teal-400 mt-2 rounded" />
          </div>

          <p className="text-sm md:text-base leading-relaxed opacity-85">
            {description}
          </p>

          {/* Tags */}
          {tags && tags.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-2">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 text-xs font-semibold rounded-full bg-teal-500/10 text-teal-600 dark:text-teal-400 border border-teal-500/20"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          {/* Action Links */}
          {(siteLink || sourceLink) && (
            <div className="flex flex-col sm:flex-row items-center gap-3 pt-4 border-t border-gray-200 dark:border-gray-800 mt-auto">
              {sourceLink && (
                <a
                  href={sourceLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2 text-sm font-semibold rounded-full border border-current hover:opacity-80 transition-opacity"
                >
                  <BsGithub className="text-lg" />
                  <span>Source Code</span>
                </a>
              )}
              {siteLink && (
                <a
                  href={siteLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2 text-sm font-semibold rounded-full bg-teal-500 text-white hover:bg-teal-600 transition-colors shadow-md"
                >
                  <GrLink className="text-lg" />
                  <span>Live Demo</span>
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;
