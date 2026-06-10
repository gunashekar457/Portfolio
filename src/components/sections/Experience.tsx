import { BriefcaseBusiness, CalendarDays, CheckCircle2 } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { experiences } from "@/data/resume";

export function Experience() {
  return (
    <section id="experience" className="section-shell">
      <Reveal>
        <SectionHeading
          eyebrow="Experience"
          title="Agile game development experience with Unity production habits."
          copy="An interactive timeline focused on responsibilities, technologies, and outcomes from the uploaded resume."
        />
      </Reveal>

      <div className="relative">
        <div className="absolute left-4 top-0 hidden h-full w-px bg-gradient-to-b from-accent via-signal to-transparent md:block" />
        <div className="grid gap-6">
          {experiences.map((experience, index) => (
            <Reveal key={`${experience.company}-${experience.role}`} delay={index * 0.05}>
              <article className="glass-panel relative p-6 md:ml-12">
                <div className="absolute -left-[3.25rem] top-6 hidden h-9 w-9 place-items-center rounded-md border border-accent/40 bg-surface text-accent shadow-glow md:grid">
                  <BriefcaseBusiness size={18} aria-hidden />
                </div>
                <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                  <div>
                    <p className="eyebrow">{experience.company}</p>
                    <h3 className="mt-2 text-2xl font-black">{experience.role}</h3>
                    <p className="mt-3 max-w-3xl leading-7 text-muted">{experience.summary}</p>
                  </div>
                  <span className="inline-flex w-fit items-center gap-2 rounded-md border border-white/10 bg-white/[0.06] px-3 py-2 text-sm font-bold text-text">
                    <CalendarDays size={16} aria-hidden />
                    {experience.duration}
                  </span>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {experience.technologies.map((technology) => (
                    <span className="chip" key={technology}>
                      {technology}
                    </span>
                  ))}
                </div>

                <div className="mt-6 grid gap-6 lg:grid-cols-2">
                  <div>
                    <h4 className="text-sm font-black uppercase tracking-[0.16em] text-muted">
                      Responsibilities
                    </h4>
                    <ul className="mt-3 grid gap-3">
                      {experience.responsibilities.map((item) => (
                        <li className="flex gap-3 text-sm leading-6 text-muted" key={item}>
                          <CheckCircle2 className="mt-0.5 shrink-0 text-signal" size={17} aria-hidden />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-sm font-black uppercase tracking-[0.16em] text-muted">
                      Achievements
                    </h4>
                    <ul className="mt-3 grid gap-3">
                      {experience.achievements.map((item) => (
                        <li className="flex gap-3 text-sm leading-6 text-muted" key={item}>
                          <CheckCircle2 className="mt-0.5 shrink-0 text-ember" size={17} aria-hidden />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
