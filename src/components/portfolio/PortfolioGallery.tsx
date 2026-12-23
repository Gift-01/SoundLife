"use client";

import { useState } from "react";

import { ProjectCard } from "@/components/portfolio/ProjectCard";
import { Button } from "@/components/ui/button";
import { projectCategories } from "@/data/portfolio";
import type { Project, ProjectCategory } from "@/types/content";

const filters = ["All", ...projectCategories] as const;

export function PortfolioGallery({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<"All" | ProjectCategory>("All");
  const visible = projects.filter((project) => filter === "All" || project.category === filter);

  return (
    <>
      <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
        {filters.map((name) => (
          <Button
            key={name}
            variant={filter === name ? "default" : "outline"}
            aria-pressed={filter === name}
            onClick={() => setFilter(name)}
            className="h-11 px-4"
          >
            {name}
          </Button>
        ))}
      </div>
      <p role="status" className="mt-6 text-muted-foreground">
        {visible.length === 1 ? "1 project" : `${visible.length} projects`}
      </p>
      <ul className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((project) => (
          <li key={project.id}>
            <ProjectCard project={project} showDetails />
          </li>
        ))}
      </ul>
    </>
  );
}
