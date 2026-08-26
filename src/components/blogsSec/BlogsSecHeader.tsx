"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FaPenFancy } from "react-icons/fa";

const BlogsSecHeader: React.FC = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="flex items-center gap-4 mb-10 w-full">
      {mounted ? (
        <motion.div
          animate={{ y: [0, -4, 0] }}
          transition={{ repeat: Infinity, duration: 2.4, ease: "easeInOut" }}
        >
          <FaPenFancy className="text-2xl md:text-3xl text-teal-400" />
        </motion.div>
      ) : (
        <FaPenFancy className="text-2xl md:text-3xl text-teal-400" />
      )}
      <div>
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
          My Tech Writings
        </h2>
        <p className="text-sm md:text-base opacity-75 mt-0.5">
          Thoughts, tutorials and case studies
        </p>
      </div>
      <div className="flex-1 h-[1px] bg-current opacity-20 hidden md:block ml-4" />
    </div>
  );
};

export default BlogsSecHeader;
