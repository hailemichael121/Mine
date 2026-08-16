"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { FaArrowLeft } from "react-icons/fa";
import BlogCard from "../components/blogsSec/BlogCard";
import { blogPosts } from "../components/blogsSec/blogsData";

const Blogs: React.FC = () => {
  const router = useRouter();

  return (
    <main className="w-full px-4 sm:px-8 lg:px-16 py-8 md:py-16 min-h-screen max-w-7xl mx-auto">
      <button
        type="button"
        onClick={() => router.push("/")}
        className="flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-full border border-current opacity-80 hover:opacity-100 hover:bg-current/5 transition-all mb-8 cursor-pointer"
      >
        <FaArrowLeft />
        <span>Back to Home</span>
      </button>

      <div className="mb-10">
        <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-2">
          My Tech Writings
        </h1>
        <p className="text-base md:text-lg opacity-75">
          Thoughts, tutorials and case studies
        </p>
      </div>

      <div className="rounded-2xl border border-current/20 p-6 mb-10 shadow-sm">
        <h2 className="text-xl font-bold mb-1">All Articles</h2>
        <p className="text-sm opacity-75">
          Browse every post here, then open a card to read the full story.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {blogPosts.map((post) => (
          <BlogCard key={post.id} post={post} />
        ))}
      </div>
    </main>
  );
};

export default Blogs;
