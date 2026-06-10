"use client";

import { Download, Github, Linkedin, Mail, MapPin, Phone, Send } from "lucide-react";
import { FormEvent, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { profile } from "@/data/resume";

export function Contact() {
  const [status, setStatus] = useState("");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") || "");
    const email = String(form.get("email") || "");
    const message = String(form.get("message") || "");
    const subject = encodeURIComponent(`Portfolio contact from ${name || "recruiter"}`);
    const body = encodeURIComponent(`${message}\n\nFrom: ${name}\nEmail: ${email}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setStatus("Opening your email client...");
  }

  return (
    <section id="contact" className="section-shell">
      <Reveal>
        <SectionHeading
          eyebrow="Contact"
          title="Ready to talk gameplay systems, Unity roles, and production teams."
          copy="For interviews, project discussions, and Game Developer opportunities, use the direct contact details or send a quick message."
        />
      </Reveal>

      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal>
          <aside className="glass-panel p-6">
            <div className="grid gap-4">
              <a className="flex items-center gap-3 rounded-md border border-white/10 bg-white/[0.05] p-4 transition hover:border-accent/60" href={`mailto:${profile.email}`}>
                <Mail className="text-accent" size={20} aria-hidden />
                <span>
                  <span className="block text-xs font-bold uppercase tracking-[0.16em] text-muted">
                    Email
                  </span>
                  <span className="font-bold">{profile.email}</span>
                </span>
              </a>
              <div className="flex items-center gap-3 rounded-md border border-white/10 bg-white/[0.05] p-4">
                <Phone className="text-signal" size={20} aria-hidden />
                <span>
                  <span className="block text-xs font-bold uppercase tracking-[0.16em] text-muted">
                    Phone
                  </span>
                  <span className="font-bold">{profile.phone}</span>
                </span>
              </div>
              <div className="flex items-center gap-3 rounded-md border border-white/10 bg-white/[0.05] p-4">
                <MapPin className="text-ember" size={20} aria-hidden />
                <span>
                  <span className="block text-xs font-bold uppercase tracking-[0.16em] text-muted">
                    Location
                  </span>
                  <span className="font-bold">{profile.location}</span>
                </span>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <a className="btn-primary" href={profile.resumeUrl} download>
                <Download size={18} aria-hidden />
                Resume
              </a>
              {profile.linkedinUrl ? (
                <a className="btn-secondary" href={profile.linkedinUrl} target="_blank" rel="noreferrer">
                  <Linkedin size={18} aria-hidden />
                  LinkedIn
                </a>
              ) : null}
              {profile.githubUrl ? (
                <a className="btn-secondary" href={profile.githubUrl} target="_blank" rel="noreferrer">
                  <Github size={18} aria-hidden />
                  GitHub
                </a>
              ) : null}
            </div>
          </aside>
        </Reveal>

        <Reveal delay={0.05}>
          <form className="glass-panel grid gap-4 p-6" onSubmit={onSubmit}>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="grid gap-2 text-sm font-bold">
                Name
                <input
                  className="h-12 rounded-md border border-white/10 bg-white/[0.06] px-4 text-text placeholder:text-muted"
                  name="name"
                  placeholder="Recruiter or studio name"
                  required
                />
              </label>
              <label className="grid gap-2 text-sm font-bold">
                Email
                <input
                  className="h-12 rounded-md border border-white/10 bg-white/[0.06] px-4 text-text placeholder:text-muted"
                  name="email"
                  placeholder="you@studio.com"
                  required
                  type="email"
                />
              </label>
            </div>
            <label className="grid gap-2 text-sm font-bold">
              Message
              <textarea
                className="min-h-36 resize-y rounded-md border border-white/10 bg-white/[0.06] px-4 py-3 text-text placeholder:text-muted"
                name="message"
                placeholder="Role, studio, project, or interview availability"
                required
              />
            </label>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <button className="btn-primary" type="submit">
                <Send size={18} aria-hidden />
                Send Message
              </button>
              {status ? <p className="text-sm font-semibold text-signal">{status}</p> : null}
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
