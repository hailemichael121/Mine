"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { BlogPost } from "./blogsData";
import { useColorMode } from "@/context/ThemeContext";

interface BlogCardProps {
  post: BlogPost;
}

const BlogCard: React.FC<BlogCardProps> = ({ post }) => {
  const { colorMode } = useColorMode();
  const isLight = colorMode === "light";

  return (
    <Link
      href={`/blog/${post.slug}/`}
      className={`block rounded-2xl overflow-hidden border transition-all duration-300 hover:-translate-y-1.5 h-full ${
        isLight
          ? "bg-white text-black border-black/15 shadow-[0_22px_40px_-30px_rgba(0,0,0,0.3)] hover:border-black hover:shadow-xl"
          : "bg-[#262626] text-white border-white/15 shadow-[0_22px_40px_-30px_rgba(255,255,255,0.2)] hover:border-white hover:shadow-xl"
      }`}
    >
      <div className="relative h-48 w-full overflow-hidden bg-gray-100 dark:bg-black/30">
        <Image
          src={post.image}
          alt={post.title}
          fill
          className="object-cover"
        />
      </div>

      <div className="p-5 md:p-6 flex flex-col justify-between flex-1">
        <div>
          <div className="flex flex-wrap gap-2 mb-3">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-0.5 text-xs font-semibold rounded-full border border-current opacity-85"
              >
                {tag}
              </span>
            ))}
          </div>

          <h3 className="text-xl font-bold mb-2 leading-snug">{post.title}</h3>
          <p className="text-sm opacity-75 line-clamp-3 leading-relaxed mb-4">
            {post.excerpt}
          </p>
        </div>

        <div className="flex items-center justify-between text-xs opacity-75 font-mono pt-4 border-t border-current/10">
          <span className="px-2.5 py-0.5 rounded-full border border-current">
            {post.date}
          </span>
          <span className="px-2.5 py-0.5 rounded-full border border-current">
            {post.readTime}
          </span>
        </div>
      </div>
    </Link>
  );
};

export default BlogCard;
