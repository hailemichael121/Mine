"use client";

import React, { useMemo, useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import ProjectSecCard from "../components/projectsSec/ProjectSecCard";
import ProjectSecCategory from "../components/projectsSec/ProjectSecCategory";
import ProjectSecHeader from "../components/projectsSec/ProjectSecHeader";
import { projects } from "../components/projectsSec/dummyData";

const MobileShowcase = dynamic(
  () => import("../components/projectsSec/MobileShowcase/MobileShowcase"),
  { ssr: false },
);

const INITIAL_VISIBLE_MOBILE = 4;

const Projects: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState("Web");
  const [showAll, setShowAll] = useState(false);

  const isWebProject = (category: string) =>
    ["Web", "FrontEnd", "Backend", "Full Stack"].includes(category);

  const isMobileProject = (category: string) => category === "Mobile";

  const isOthersProject = (category: string) =>
    ["Others", "Machine Learning", "ML", "C++", "ML / Others"].includes(category);

  const projectCounts = useMemo(
    () => ({
      all: projects.length,
      web: projects.filter((p) => isWebProject(p.category)).length,
      mobile: projects.filter((p) => isMobileProject(p.category)).length,
      others: projects.filter((p) => isOthersProject(p.category)).length,
    }),
    [],
  );

  const filteredProjects = useMemo(() => {
    if (activeCategory === "Web")
      return projects.filter((p) => isWebProject(p.category));
    if (activeCategory === "Mobile")
      return projects.filter((p) => isMobileProject(p.category));
    if (activeCategory === "Others")
      return projects.filter((p) => isOthersProject(p.category));
    return projects.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  const mobileShowcaseProjects = useMemo(
    () =>
      projects
        .filter((p) => isMobileProject(p.category))
        .map((p) => ({
          id: p.id,
          title: p.title,
          category: "Mobile" as const,
          status: ((p as unknown) as Record<string, unknown>).status as "live" | "wip" || "live",
          description: p.description,
          icon: ((p as unknown) as Record<string, unknown>).icon as string || "/images/mobile/mezgebe_sbhat.png",
          apkLink: ((p as unknown) as Record<string, unknown>).apkLink as string | undefined,
          playStoreLink: ((p as unknown) as Record<string, unknown>).playStoreLink as string | undefined,
          images: p.images,
          video: ((p as unknown) as Record<string, unknown>).video as string | undefined,
          features: (((p as unknown) as Record<string, unknown>).features as string[]) || [],
          tags: p.tags,
          sourceLink: ((p as unknown) as Record<string, unknown>).sourceLink as string | undefined,
        })),
    [],
  );

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category);
    setShowAll(false);
  };

  return (
    <section className="w-full px-4 sm:px-6 md:px-8 md:pl-32 lg:pl-48 py-8 md:py-12 max-w-7xl mx-auto">
      <ProjectSecHeader />

      <ProjectSecCategory
        onCategoryChange={handleCategoryChange}
        activeCategory={activeCategory}
        projectCounts={projectCounts}
      />

      {/* Category View */}
      {activeCategory === "Mobile" ? (
        <div className="w-full">
          <MobileShowcase projects={mobileShowcaseProjects} />
        </div>
      ) : (
        <div className="flex flex-col gap-8 w-full">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: index * 0.05 }}
                className="project-card h-full"
              >
                <ProjectSecCard
                  title={project.title}
                  description={project.description}
                  images={project.images}
                  video={((project as unknown) as Record<string, unknown>).video as string | undefined}
                  tags={project.tags}
                  siteLink={((project as unknown) as Record<string, unknown>).siteLink as string | undefined}
                  sourceLink={((project as unknown) as Record<string, unknown>).sourceLink as string | undefined}
                  category={project.category}
                />
              </motion.div>
            ))}
          </div>

          {/* Show More button if truncated */}
          {!showAll && filteredProjects.length > INITIAL_VISIBLE_MOBILE && (
            <div className="flex md:hidden justify-center pt-2">
              <button
                type="button"
                onClick={() => setShowAll(true)}
                className="px-6 py-2.5 rounded-full border border-current text-sm font-semibold hover:bg-current/10"
              >
                View all {filteredProjects.length} projects
              </button>
            </div>
          )}
        </div>
      )}
    </section>
  );
};

export default Projects;
