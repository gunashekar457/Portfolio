"use client";

import { Download, Github, Mail, MousePointer2 } from "lucide-react";
import { motion } from "framer-motion";
import { ParticleField } from "@/components/ui/ParticleField";
import { profile } from "@/data/resume";
import { assetPath } from "@/lib/asset-path";

export function Hero() {
  const githubHref = profile.githubUrl || "#github";

  return (
    <section
      id="home"
      className="relative isolate min-h-[100svh] overflow-hidden pt-16"
      aria-label="Portfolio hero"
    >
      <div
        className="absolute inset-0 -z-30 bg-cover bg-center"
        style={{ backgroundImage: `url(${assetPath("/images/hero-gameplay-systems.png")})` }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 -z-20 bg-gradient-to-r from-surface via-surface/82 to-surface/32" />
      <div className="absolute inset-0 -z-10 scanline-overlay opacity-50" />
      <ParticleField />

      <div className="section-shell grid min-h-[calc(100svh-4rem)] items-center py-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <p className="eyebrow">{profile.availability}</p>
          <h1 className="mt-5 max-w-5xl text-5xl font-black leading-[0.98] text-text sm:text-6xl lg:text-7xl">
            {profile.fullName}
          </h1>
          <p className="mt-5 max-w-3xl text-xl font-bold text-accent sm:text-2xl">
            {profile.title}
          </p>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-muted sm:text-xl">
            {profile.tagline} {profile.about}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a className="btn-primary" href={profile.resumeUrl} download>
              <Download size={18} aria-hidden />
              Download Resume
            </a>
            <a className="btn-secondary" href="#contact">
              <Mail size={18} aria-hidden />
              Contact
            </a>
            <a className="btn-secondary" href={githubHref} aria-label="Open GitHub section">
              <Github size={18} aria-hidden />
              GitHub
            </a>
          </div>

          <div className="mt-10 grid max-w-3xl gap-3 sm:grid-cols-2">
            {profile.highlights.map((highlight) => (
              <div key={highlight} className="glass-panel px-4 py-3">
                <span className="text-sm font-bold text-text">{highlight}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="mt-12 lg:mt-0"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, ease: "easeOut", delay: 0.14 }}
        >
          <div className="glass-panel relative overflow-hidden p-5">
            <div className="absolute inset-0 bg-radial-grid bg-[length:22px_22px] opacity-20" />
            <div className="relative grid gap-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-muted">
                    Gameplay Systems
                  </p>
                  <p className="mt-1 text-2xl font-black">Unity / C# Pipeline</p>
                </div>
                <MousePointer2 className="text-accent" size={26} aria-hidden />
              </div>
              {[
                ["Player Mechanics", "input, lives, checkpoints"],
                ["Enemy AI", "behaviors, combat logic"],
                ["Data Systems", "configurable stats, progression"],
                ["Team Delivery", "Scrum, Jira, GitHub"]
              ].map(([label, value], index) => (
                <motion.div
                  key={label}
                  className="rounded-md border border-white/10 bg-black/20 p-4"
                  whileHover={{ x: 6, borderColor: "rgb(0 229 255 / 0.55)" }}
                  transition={{ type: "spring", stiffness: 260, damping: 22 }}
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-bold">{label}</span>
                    <span className="text-right text-sm text-muted">{value}</span>
                  </div>
                  <div className="mt-3 h-1.5 rounded-full bg-white/10">
                    <motion.div
                      className="h-full rounded-full bg-gradient-to-r from-accent to-signal"
                      initial={{ width: 0 }}
                      animate={{ width: `${88 - index * 8}%` }}
                      transition={{ duration: 0.9, delay: 0.35 + index * 0.08 }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
