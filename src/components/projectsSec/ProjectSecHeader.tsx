"use client";

import React from "react";
import { FaFolderOpen } from "react-icons/fa";
import { motion } from "framer-motion";

const ProjectSecHeader: React.FC = () => {
  return (
    <div className="mb-8 w-full">
      <div className="flex items-center gap-4">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <FaFolderOpen className="text-2xl md:text-3xl text-teal-400" />
        </motion.div>
        <div>
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight">Projects</h2>
          <p className="text-sm md:text-base opacity-75 mt-0.5">
            Selected work across web, mobile, and ML
          </p>
        </div>
      </div>
      <div className="mt-6 h-[1px] w-full md:w-[70%] bg-current opacity-20" />
    </div>
  );
};

export default ProjectSecHeader;
