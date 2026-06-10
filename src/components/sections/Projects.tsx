"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ExternalLink, Filter, Github, Search, SlidersHorizontal } from "lucide-react";
import { useMemo, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projects } from "@/data/resume";
import { cn } from "@/lib/utils";

const filters = ["All", "Unity", "C#", "Agile", "Data-driven Design", "Jira"];

export function Projects() {
  const [query, setQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProjects = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return projects.filter((project) => {
      const matchesFilter =
        activeFilter === "All" ||
        project.technologies.includes(activeFilter) ||
        project.engine === activeFilter;

      const searchable = [
        project.name,
        project.subtitle,
        project.description,
        project.engine,
        project.platform,
        ...project.technologies,
        ...project.features
      ]
        .join(" ")
        .toLowerCase();

      return matchesFilter && (!normalizedQuery || searchable.includes(normalizedQuery));
    });
  }, [activeFilter, query]);

  return (
    <section id="projects" className="section-shell">
      <Reveal>
        <SectionHeading
          eyebrow="Projects"
          title="Playable systems, clear architecture, and shipped academic demos."
          copy="Project cards include engine, platform, implemented features, challenges solved, and dedicated deep-dive pages."
        />
      </Reveal>

      <Reveal>
        <div className="glass-panel mb-6 flex flex-col gap-4 p-4 lg:flex-row lg:items-center lg:justify-between">
          <label className="relative flex min-h-11 flex-1 items-center">
            <Search className="pointer-events-none absolute left-3 text-muted" size={18} aria-hidden />
            <span className="sr-only">Search projects</span>
            <input
              className="h-11 w-full rounded-md border border-white/10 bg-white/[0.06] px-10 text-sm text-text placeholder:text-muted"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search projects, systems, tools"
              type="search"
            />
          </label>
          <div className="flex flex-wrap items-center gap-2" aria-label="Project filters">
            <span className="inline-flex items-center gap-2 pr-1 text-xs font-bold uppercase tracking-[0.16em] text-muted">
              <Filter size={15} aria-hidden />
              Filter
            </span>
            {filters.map((filter) => (
              <button
                className={cn(
                  "rounded-md border px-3 py-2 text-xs font-bold transition",
                  activeFilter === filter
                    ? "border-accent bg-accent text-slate-950"
                    : "border-white/10 bg-white/[0.06] text-text hover:border-accent/60"
                )}
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>
      </Reveal>

      <div className="grid gap-6 lg:grid-cols-2">
        {filteredProjects.map((project, index) => (
          <Reveal key={project.slug} delay={index * 0.04}>
            <motion.article
              className="glass-panel h-full overflow-hidden"
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 240, damping: 22 }}
            >
              <div className="relative aspect-video overflow-hidden">
                <Image
                  src={project.image}
                  alt={`${project.name} project visual`}
                  fill
                  className="object-cover transition duration-500 hover:scale-105"
                  sizes="(min-width: 1024px) 50vw, 100vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface/86 via-transparent to-transparent" />
                <span className="absolute left-4 top-4 rounded-md bg-black/55 px-3 py-1 text-xs font-black text-accent backdrop-blur">
                  {project.engine}
                </span>
              </div>
              <div className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="eyebrow">{project.type}</p>
                    <h3 className="mt-2 text-2xl font-black">{project.name}</h3>
                  </div>
                  <SlidersHorizontal className="shrink-0 text-accent" size={23} aria-hidden />
                </div>
                <p className="mt-3 leading-7 text-muted">{project.description}</p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <span className="chip" key={technology}>
                      {technology}
                    </span>
                  ))}
                </div>

                <div className="mt-5 grid gap-3 text-sm text-muted">
                  <p>
                    <span className="font-bold text-text">Platform:</span> {project.platform}
                  </p>
                  <p>
                    <span className="font-bold text-text">Key challenge:</span>{" "}
                    {project.challenges[0]}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <Link className="btn-primary" href={`/projects/${project.slug}`}>
                    Project Details
                  </Link>
                  {project.demoUrl ? (
                    <a className="btn-secondary" href={project.demoUrl} target="_blank" rel="noreferrer">
                      <ExternalLink size={17} aria-hidden />
                      Demo
                    </a>
                  ) : null}
                  {project.githubUrl ? (
                    <a className="btn-secondary" href={project.githubUrl} target="_blank" rel="noreferrer">
                      <Github size={17} aria-hidden />
                      Code
                    </a>
                  ) : null}
                </div>
              </div>
            </motion.article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
