import { Mail, MapPin, Phone } from "lucide-react";
import { profile } from "@/data/resume";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black/20">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-8 text-sm text-muted sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <p>
          © {new Date().getFullYear()} {profile.fullName}. Built for game development roles.
        </p>
        <div className="flex flex-wrap gap-4">
          <a className="inline-flex items-center gap-2 hover:text-accent" href={`mailto:${profile.email}`}>
            <Mail size={16} aria-hidden />
            {profile.email}
          </a>
          <span className="inline-flex items-center gap-2">
            <Phone size={16} aria-hidden />
            {profile.phone}
          </span>
          <span className="inline-flex items-center gap-2">
            <MapPin size={16} aria-hidden />
            {profile.location}
          </span>
        </div>
      </div>
    </footer>
  );
}
