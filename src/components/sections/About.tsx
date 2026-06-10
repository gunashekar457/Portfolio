import { Activity, Crosshair, GraduationCap, Target } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { profile } from "@/data/resume";

const cards = [
  {
    icon: GraduationCap,
    label: "Current Track",
    value: "Game Programming at FutureGames, Warsaw"
  },
  {
    icon: Crosshair,
    label: "Core Focus",
    value: "Gameplay systems, AI behaviors, player mechanics"
  },
  {
    icon: Activity,
    label: "Experience",
    value: profile.experienceSummary
  },
  {
    icon: Target,
    label: "Goal",
    value: profile.careerGoal
  }
];

export function About() {
  return (
    <section id="about" className="section-shell">
      <Reveal>
        <SectionHeading
          eyebrow="About"
          title="Gameplay programmer with a systems-first mindset."
          copy={profile.technicalBackground}
        />
      </Reveal>

      <div className="grid gap-4 md:grid-cols-2">
        {cards.map((card, index) => {
          const Icon = card.icon;

          return (
            <Reveal key={card.label} delay={index * 0.05}>
              <article className="glass-panel h-full p-6">
                <div className="mb-5 inline-grid h-12 w-12 place-items-center rounded-md bg-accent/10 text-accent">
                  <Icon size={22} aria-hidden />
                </div>
                <h3 className="text-xl font-black">{card.label}</h3>
                <p className="mt-3 leading-7 text-muted">{card.value}</p>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
