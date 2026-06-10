import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ExternalLink, Gamepad2, Github, Layers3, Zap } from "lucide-react";
import { Project } from "@/data/resume";

type ProjectDetailProps = {
  project: Project;
};

function BulletList({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="glass-panel p-6">
      <h2 className="text-xl font-black">{title}</h2>
      <ul className="mt-4 grid gap-3">
        {items.map((item) => (
          <li className="flex gap-3 text-sm leading-6 text-muted" key={item}>
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function ProjectDetail({ project }: ProjectDetailProps) {
  const stats = [
    { label: "Engine", value: project.engine, icon: Gamepad2 },
    { label: "Platform", value: project.platform, icon: Layers3 },
    { label: "Timeframe", value: project.timeframe, icon: Zap }
  ];

  return (
    <main className="min-h-screen bg-surface text-text">
      <section className="relative isolate overflow-hidden pt-16">
        <div className="absolute inset-0 -z-20">
          <Image src={project.image} alt="" fill className="object-cover opacity-[0.34]" priority />
        </div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-surface/60 via-surface/88 to-surface" />
        <div className="section-shell py-14">
          <Link className="btn-secondary mb-8" href="/#projects">
            <ArrowLeft size={18} aria-hidden />
            Back to Projects
          </Link>
          <div className="max-w-4xl">
            <p className="eyebrow">{project.type}</p>
            <h1 className="mt-4 text-5xl font-black leading-tight sm:text-6xl">{project.name}</h1>
            <p className="mt-5 text-xl font-bold text-accent">{project.subtitle}</p>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-muted">{project.description}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              {project.demoUrl ? (
                <a className="btn-primary" href={project.demoUrl} target="_blank" rel="noreferrer">
                  <ExternalLink size={18} aria-hidden />
                  Playable Demo
                </a>
              ) : null}
              {project.githubUrl ? (
                <a className="btn-secondary" href={project.githubUrl} target="_blank" rel="noreferrer">
                  <Github size={18} aria-hidden />
                  Repository
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      <section className="section-shell pt-8">
        <div className="grid gap-4 md:grid-cols-3">
          {stats.map(({ label, value, icon: Icon }) => (
            <article className="glass-panel p-5" key={label}>
              <Icon className="text-accent" size={22} aria-hidden />
              <p className="mt-4 text-xs font-bold uppercase tracking-[0.16em] text-muted">
                {label}
              </p>
              <p className="mt-2 text-lg font-black">{value}</p>
            </article>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {project.technologies.map((technology) => (
            <span className="chip" key={technology}>
              {technology}
            </span>
          ))}
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <BulletList title="Gameplay Systems" items={project.features} />
          <BulletList title="Code Challenges" items={project.challenges} />
          <BulletList title="Architecture" items={project.architecture} />
          <BulletList title="Performance Optimizations" items={project.optimizations} />
        </div>

        <section className="mt-8">
          <div className="mb-5">
            <p className="eyebrow">Gallery</p>
            <h2 className="section-title">Screenshots and visuals</h2>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {project.gallery.map((item) => (
              <figure className="glass-panel overflow-hidden" key={item.src}>
                <div className="relative aspect-video">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    className="object-cover"
                    sizes="(min-width: 768px) 50vw, 100vw"
                  />
                </div>
                <figcaption className="p-4 text-sm leading-6 text-muted">{item.caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <BulletList title="Lessons Learned" items={project.lessons} />
      </section>
    </main>
  );
}
