import { Award, GraduationCap } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { certifications, education } from "@/data/resume";

export function Education() {
  return (
    <section id="education" className="section-shell">
      <Reveal>
        <SectionHeading
          eyebrow="Education"
          title="Formal game programming and computer science background."
          copy="Academic foundations extracted from the uploaded resume, with room for certifications when added."
        />
      </Reveal>

      <div className="grid gap-5 lg:grid-cols-2">
        {education.map((item, index) => (
          <Reveal key={item.school} delay={index * 0.04}>
            <article className="glass-panel h-full p-6">
              <div className="mb-5 inline-grid h-12 w-12 place-items-center rounded-md bg-signal/10 text-signal">
                <GraduationCap size={24} aria-hidden />
              </div>
              <p className="eyebrow">{item.duration}</p>
              <h3 className="mt-2 text-2xl font-black">{item.school}</h3>
              <p className="mt-2 font-bold text-accent">{item.program}</p>
              <p className="mt-1 text-sm font-semibold text-muted">{item.location}</p>
              <p className="mt-4 leading-7 text-muted">{item.details}</p>
            </article>
          </Reveal>
        ))}
      </div>

      {certifications.length > 0 ? (
        <div className="mt-6 grid gap-5 lg:grid-cols-3">
          {certifications.map((certification) => (
            <Reveal key={certification.name}>
              <article className="glass-panel h-full p-6">
                <Award className="text-ember" size={24} aria-hidden />
                <h3 className="mt-4 text-xl font-black">{certification.name}</h3>
                <p className="mt-2 text-muted">
                  {certification.issuer} · {certification.date}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      ) : null}
    </section>
  );
}
