"use client";

import { motion } from "framer-motion";
import { Code2, Cpu, Gamepad2, Wrench } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { skillCategories } from "@/data/resume";

const icons = [Code2, Cpu, Gamepad2, Wrench];

export function Skills() {
  return (
    <section id="skills" className="section-shell">
      <Reveal>
        <SectionHeading
          eyebrow="Technical Skills"
          title="Production-minded skills for gameplay, tools, and team delivery."
          copy="Grouped from the uploaded resume, with emphasis on the areas most relevant to gameplay programming roles."
        />
      </Reveal>

      <div className="grid gap-5 lg:grid-cols-2">
        {skillCategories.map((category, categoryIndex) => {
          const Icon = icons[categoryIndex] ?? Code2;

          return (
            <Reveal key={category.label} delay={categoryIndex * 0.05}>
              <article className="glass-panel h-full p-6">
                <div className="flex items-start justify-between gap-5">
                  <div>
                    <p className="eyebrow">{category.label}</p>
                    <h3 className="mt-2 text-2xl font-black">{category.summary}</h3>
                  </div>
                  <div className="grid h-12 w-12 shrink-0 place-items-center rounded-md bg-accent/10 text-accent">
                    <Icon size={23} aria-hidden />
                  </div>
                </div>

                <div className="mt-6 grid gap-4">
                  {category.skills.map((skill) => (
                    <div key={skill.name}>
                      <div className="mb-2 flex items-center justify-between gap-4">
                        <span className="text-sm font-bold">{skill.name}</span>
                        <span className="text-xs font-semibold text-muted">{skill.level}%</span>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-white/10">
                        <motion.div
                          className="h-full rounded-full bg-gradient-to-r from-accent via-signal to-ember"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true, amount: 0.8 }}
                          transition={{ duration: 0.8, ease: "easeOut" }}
                        />
                      </div>
                      {skill.note ? <p className="mt-2 text-xs text-muted">{skill.note}</p> : null}
                    </div>
                  ))}
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
