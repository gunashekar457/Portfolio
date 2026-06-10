"use client";

import { Github, GitPullRequestArrow, Star } from "lucide-react";
import { useMemo } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { github, projects } from "@/data/resume";

function buildContributionCells() {
  return Array.from({ length: 91 }, (_, index) => {
    const wave = Math.sin(index * 0.55) + Math.cos(index * 0.23);
    const projectPulse = index % 11 === 0 || index % 17 === 0 ? 2 : 0;
    return Math.max(0, Math.min(4, Math.round(wave + 2 + projectPulse)));
  });
}

export function GitHubStats() {
  const cells = useMemo(() => buildContributionCells(), []);

  return (
    <section id="github" className="section-shell">
      <Reveal>
        <SectionHeading
          eyebrow="GitHub Integration"
          title="Repository-ready project showcase and coding activity."
          copy="A clean view of coding focus, repository-style project highlights, and portfolio activity aligned with the resume."
          action={
            github.profileUrl ? (
              <a className="btn-secondary" href={github.profileUrl} target="_blank" rel="noreferrer">
                <Github size={18} aria-hidden />
                GitHub Profile
              </a>
            ) : null
          }
        />
      </Reveal>

      <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <Reveal>
          <article className="glass-panel p-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="eyebrow">Contribution Graph</p>
                <h3 className="mt-2 text-2xl font-black">Gameplay coding cadence</h3>
              </div>
              <GitPullRequestArrow className="text-accent" size={26} aria-hidden />
            </div>
            <div
              className="mt-6 grid grid-cols-13 gap-1"
              role="img"
              aria-label="Decorative contribution graph based on portfolio project activity"
            >
              {cells.map((level, index) => (
                <span
                  className="h-4 rounded-[3px] border border-white/5"
                  key={`${level}-${index}`}
                  style={{
                    background:
                      level === 0
                        ? "rgb(255 255 255 / 0.06)"
                        : `rgb(${level > 2 ? "66 255 181" : "0 229 255"} / ${0.18 + level * 0.15})`
                  }}
                />
              ))}
            </div>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {github.codingStats.map((stat) => (
                <div className="rounded-md border border-white/10 bg-white/[0.05] p-4" key={stat.label}>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted">
                    {stat.label}
                  </p>
                  <p className="mt-2 text-lg font-black">{stat.value}</p>
                </div>
              ))}
            </div>
          </article>
        </Reveal>

        <Reveal delay={0.05}>
          <article className="glass-panel p-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="eyebrow">Repository Showcase</p>
                <h3 className="mt-2 text-2xl font-black">Latest project systems</h3>
              </div>
              <Star className="text-ember" size={25} aria-hidden />
            </div>
            <div className="mt-6 grid gap-4">
              {projects.map((project) => (
                <a
                  className="rounded-md border border-white/10 bg-white/[0.05] p-4 transition hover:border-accent/60 hover:bg-accent/10"
                  href={project.demoUrl}
                  key={project.slug}
                  target="_blank"
                  rel="noreferrer"
                >
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <h4 className="text-lg font-black">{project.name}</h4>
                      <p className="mt-1 text-sm leading-6 text-muted">{project.subtitle}</p>
                    </div>
                    <span className="chip shrink-0">{project.engine}</span>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.technologies.slice(0, 5).map((technology) => (
                      <span className="chip" key={technology}>
                        {technology}
                      </span>
                    ))}
                  </div>
                </a>
              ))}
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
