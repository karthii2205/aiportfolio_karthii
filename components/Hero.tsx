"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Download, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { interests, profile, projects } from "@/lib/data";
import NeuralBackground from "./NeuralBackground";

function useTypingRoles(roles: string[]) {
  const [text, setText] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (reduced) {
      setText(roles[0]);
      return;
    }
    const current = roles[roleIndex];
    let timer: ReturnType<typeof setTimeout> | undefined;
    if (!deleting && text === current) {
      timer = setTimeout(() => setDeleting(true), 1500);
    } else if (deleting && text === "") {
      setDeleting(false);
      setRoleIndex((roleIndex + 1) % roles.length);
    } else {
      timer = setTimeout(
        () =>
          setText(
            deleting
              ? current.slice(0, text.length - 1)
              : current.slice(0, text.length + 1)
          ),
        deleting ? 35 : 60
      );
    }
    return () => clearTimeout(timer);
  }, [text, deleting, roleIndex, roles, reduced]);

  return text;
}

export default function Hero() {
  const typed = useTypingRoles(profile.roles);

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-void"
    >
      <div className="absolute inset-0 bg-aurora-gradient" />
      <div className="absolute inset-0 opacity-70">
        <NeuralBackground />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-void" />

      <div className="container-shell relative z-10 grid w-full items-center gap-12 pb-24 pt-32 lg:grid-cols-[1.35fr_0.65fr]">
        <div className="min-w-0">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="section-label mb-6"
        >
          <span className="inline-flex items-center gap-2.5 rounded-full border border-border bg-glass px-4 py-2 normal-case tracking-normal backdrop-blur">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span className="text-xs text-ink-muted">{profile.status}</span>
          </span>
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="max-w-4xl font-display text-5xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-6xl md:text-7xl"
        >
          {profile.name}
        </motion.h1>
        <p className="sr-only">{profile.role} based in {profile.location}</p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          aria-hidden="true"
          className="mt-5 min-h-10 font-mono text-base text-violet-glow sm:text-xl"
        >
          {typed}
          <span className="ml-0.5 inline-block h-5 w-[2px] translate-y-0.5 animate-blink bg-violet-glow align-middle" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-6 max-w-xl text-balance text-lg leading-relaxed text-ink-muted"
        >
          {profile.tagline}
        </motion.p>

        <p className="mt-4 flex items-center gap-2 font-mono text-xs text-ink-muted">
          <MapPin size={14} aria-hidden="true" /> {profile.location}
        </p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <a href="#projects" className="btn-primary">
            View projects
          </a>
          <a href={profile.resumeUrl} download className="btn-secondary">
            <Download size={16} aria-hidden="true" /> Download Resume
          </a>

          <div className="flex items-center gap-1 text-ink-muted">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="icon-link"
            >
              <Github size={20} />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="icon-link"
            >
              <Linkedin size={20} />
            </a>
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email"
              className="icon-link"
            >
              <Mail size={20} />
            </a>
          </div>
        </motion.div>
        </div>

        <motion.aside
          aria-label="Profile summary"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="glass hidden rounded-3xl p-7 shadow-card lg:block"
        >
          <div aria-hidden="true" className="flex h-16 w-16 items-center justify-center rounded-2xl bg-signal-gradient font-display text-2xl font-bold text-void shadow-glow">
            KM
          </div>
          <p className="mt-5 font-display text-xl font-semibold text-ink">{profile.name}</p>
          <p className="mt-1 text-sm text-ink-muted">{profile.role}</p>
          <ul className="mt-6 space-y-2.5 border-t border-border pt-5">
            {interests.map((i) => (
              <li key={i.title} className="flex items-center gap-3 font-mono text-xs text-ink">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-signal-gradient" />
                {i.title}
              </li>
            ))}
          </ul>
          <a href="#projects" className="mt-6 block border-t border-border pt-5 font-mono text-xs text-violet-glow hover:text-ink">
            {projects.length} featured projects →
          </a>
        </motion.aside>
      </div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.9 }}
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-ink-muted transition-colors hover:text-ink"
        aria-label="Scroll to about section"
      >
        <ArrowDown size={18} className="animate-bounce" />
      </motion.a>
    </section>
  );
}
