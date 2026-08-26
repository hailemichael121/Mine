"use client";

import React from "react";
import Link from "next/link";
import { blogPosts } from "./blogsData";
import { useColorMode } from "@/context/ThemeContext";

const BlogsHighlight: React.FC = () => {
  const { colorMode } = useColorMode();
  const isLight = colorMode === "light";
  const cards = blogPosts.slice(0, 3);

  const rotations = [-8, 0, 8];
  const offsets = [-100, 0, 100];

  return (
    <section className="w-full px-4 md:px-8 lg:px-16 py-8 md:py-14 max-w-7xl mx-auto overflow-hidden">
      <div className="flex flex-col gap-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
              Featured Writings
            </h2>
            <p className="text-xs md:text-sm opacity-70 mt-1">
              Tap any card to explore.
            </p>
          </div>
          <Link
            href="/blogs/"
            className="px-4 py-1.5 rounded-full border border-current text-xs md:text-sm font-semibold opacity-80 hover:opacity-100 transition-opacity"
          >
            View all →
          </Link>
        </div>

        <div className="relative h-72 sm:h-80 md:h-96 mt-4 flex items-center justify-center">
          {cards.map((post, index) => {
            const rotation = rotations[index];
            const offset = offsets[index];

            return (
              <Link
                key={post.id}
                href="/blogs/"
                style={{
                  transform: `translate(-50%, -50%) rotate(${rotation}deg) translateX(${offset}px)`,
                }}
                className={`absolute top-1/2 left-1/2 w-44 sm:w-56 md:w-64 h-60 sm:h-72 md:h-80 rounded-2xl overflow-hidden border shadow-xl transition-all duration-300 hover:z-20 hover:scale-105 hover:rotate-0 ${
                  isLight
                    ? "bg-white border-black/20 text-black shadow-[0_20px_40px_-20px_rgba(0,0,0,0.3)]"
                    : "bg-[#262626] border-white/20 text-white shadow-[0_20px_40px_-20px_rgba(255,255,255,0.2)]"
                }`}
              >
                <div
                  className="w-full h-full bg-cover bg-center relative"
                  style={{ backgroundImage: `url(${post.image})` }}
                >
                  <div
                    className={`absolute inset-0 bg-gradient-to-t ${
                      isLight
                        ? "from-white via-white/70 to-transparent"
                        : "from-[#262626] via-[#262626]/70 to-transparent"
                    }`}
                  />
                  <div className="absolute bottom-0 p-4 flex flex-col gap-1">
                    <span className="text-[10px] md:text-xs opacity-80 font-mono">
                      {post.readTime}
                    </span>
                    <h3 className="font-bold text-xs md:text-sm line-clamp-2 leading-snug">
                      {post.title}
                    </h3>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default BlogsHighlight;
