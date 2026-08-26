"use client";

import React, { useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FaArrowLeft } from "react-icons/fa";
import { blogPosts, BlogContentBlock } from "@/components/blogsSec/blogsData";
import NavigationBar from "@/views/NavigationBar";
import Footer from "@/components/shared/Footer";

const renderBlock = (block: BlogContentBlock, key: number) => {
  switch (block.type) {
    case "heading":
      return (
        <h3 key={key} className="text-xl md:text-2xl font-bold mt-6 mb-2">
          {block.text}
        </h3>
      );
    case "quote":
      return (
        <blockquote
          key={key}
          className="border-l-2 border-teal-400 pl-4 py-2 my-4 italic opacity-90 text-base md:text-lg"
        >
          &ldquo;{block.text}&rdquo;
        </blockquote>
      );
    case "list":
      return (
        <ul key={key} className="flex flex-col gap-2 my-3 pl-2">
          {block.items.map((item, index) => (
            <li key={`${key}-${index}`} className="flex items-start gap-2.5">
              <span className="w-1.5 h-1.5 rounded-full bg-teal-400 mt-2 flex-shrink-0" />
              <span className="text-sm md:text-base opacity-85 leading-relaxed">
                {item}
              </span>
            </li>
          ))}
        </ul>
      );
    default:
      return (
        <p key={key} className="text-sm md:text-base opacity-85 leading-relaxed my-2">
          {block.text}
        </p>
      );
  }
};

export default function BlogDetailClient({ slug }: { slug: string }) {
  const router = useRouter();

  const post = useMemo(
    () => blogPosts.find((item) => item.slug === slug),
    [slug],
  );

  const handleBack = () => {
    if (typeof window !== "undefined" && window.history.length > 1) {
      router.back();
      return;
    }
    router.replace("/blogs/");
  };

  if (!post) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
        <h1 className="text-2xl font-bold mb-4">Article Not Found</h1>
        <Link
          href="/blogs/"
          className="px-5 py-2 rounded-full bg-teal-500 text-white font-semibold"
        >
          Back to Articles
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col justify-between">
      <div>
        <NavigationBar />
        <main className="max-w-3xl mx-auto px-5 md:px-8 py-8 md:py-12">
          {/* Back button */}
          <button
            type="button"
            onClick={handleBack}
            className="flex items-center gap-2 text-sm font-semibold opacity-75 hover:opacity-100 mb-8 transition-opacity cursor-pointer"
          >
            <FaArrowLeft />
            <span>Back to all articles</span>
          </button>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-4">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 text-xs font-semibold rounded-full border border-current opacity-85"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Title */}
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
            {post.title}
          </h1>

          {/* Metadata */}
          <div className="flex items-center gap-4 text-xs font-mono opacity-70 mb-8 pb-4 border-b border-current/15">
            <span>{post.date}</span>
            <span>•</span>
            <span>{post.readTime}</span>
          </div>

          {/* Featured Image */}
          <div className="relative aspect-video w-full rounded-2xl overflow-hidden mb-10 shadow-lg border border-current/15">
            <Image
              src={post.image}
              alt={post.title}
              fill
              className="object-cover"
            />
          </div>

          {/* Content Body */}
          <div className="flex flex-col gap-3 leading-relaxed">
            {post.content.map((block, idx) => renderBlock(block, idx))}
          </div>
        </main>
      </div>

      <Footer />
    </div>
  );
}
