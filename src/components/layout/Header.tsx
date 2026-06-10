"use client";

import { Menu, Moon, Sun, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { navItems, profile } from "@/data/resume";

export function Header() {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const nav = (
    <nav aria-label="Primary navigation">
      <ul className="flex flex-col gap-2 lg:flex-row lg:items-center">
        {navItems.map((item) => (
          <li key={item.href}>
            <a
              className="block rounded-md px-3 py-2 text-sm font-semibold text-muted transition hover:bg-white/[0.08] hover:text-text"
              href={item.href}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-surface/72 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a className="flex items-center gap-3" href="#home" aria-label="Go to hero section">
          <span className="grid h-10 w-10 place-items-center rounded-md border border-accent/40 bg-accent/10 font-black text-accent shadow-glow">
            GB
          </span>
          <span className="hidden min-w-0 sm:block">
            <span className="block truncate text-sm font-black">{profile.fullName}</span>
            <span className="block truncate text-xs font-semibold text-muted">{profile.shortTitle}</span>
          </span>
        </a>

        <div className="hidden items-center gap-2 lg:flex">
          {nav}
          <button
            className="icon-btn"
            type="button"
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            onClick={() => setTheme((current) => (current === "dark" ? "light" : "dark"))}
          >
            {theme === "dark" ? <Sun size={18} aria-hidden /> : <Moon size={18} aria-hidden />}
          </button>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <button
            className="icon-btn"
            type="button"
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            onClick={() => setTheme((current) => (current === "dark" ? "light" : "dark"))}
          >
            {theme === "dark" ? <Sun size={18} aria-hidden /> : <Moon size={18} aria-hidden />}
          </button>
          <button
            className="icon-btn"
            type="button"
            aria-label="Open navigation"
            aria-expanded={open}
            onClick={() => setOpen((current) => !current)}
          >
            {open ? <X size={20} aria-hidden /> : <Menu size={20} aria-hidden />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            className="border-t border-white/10 bg-surface/95 px-4 py-4 backdrop-blur-xl lg:hidden"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
          >
            {nav}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
