"use client";

import { useState, useMemo } from "react";
import ProjectCard from "./ProjectCard";
import { projects } from "@/data/projects";

// Build the category buttons from the data: All + each unique category
const categories = ["All", ...new Set(projects.map((p) => p.category))];

export default function ProjectList() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");

  // Recalculate the list only when the category or search text changes
  const filtered = useMemo(
    () =>
      projects.filter(
        (p) =>
          (category === "All" || p.category === category) &&
          p.title.toLowerCase().includes(search.toLowerCase())
      ),
    [category, search]
  );

  return (
    <>
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`rounded-full px-4 py-2 text-sm font-semibold ${
                category === cat
                  ? "bg-[#dc6c91] text-white"
                  : "border border-[#eccedb] text-[#9a6176] dark:border-[#59434d]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search projects"
          aria-label="Search projects"
          className="rounded border border-stone-400 px-3 py-1 dark:border-stone-600 dark:bg-stone-900"
        />
      </div>

      {filtered.length === 0 ? (
        <p>No projects match. Try another category or search word.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <ProjectCard key={project.id} {...project} />
          ))}
        </div>
      )}
    </>
  );
}
