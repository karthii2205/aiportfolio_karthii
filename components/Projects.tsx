"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  BarChart3,
  Clapperboard,
  Github,
  MessagesSquare,
  ScanEye,
  X,
} from "lucide-react";
import {
  projectCategories,
  projects,
  type Project,
  type ProjectCategory,
} from "@/lib/data";
import Reveal from "./Reveal";
import SpotlightCard from "./SpotlightCard";

type Filter = "All" | ProjectCategory;

const icons = { scan: ScanEye, chat: MessagesSquare, chart: BarChart3, film: Clapperboard } as const;

function RepoLink({ project }: { project: Project }) {
  if (!project.repo) {
    return (
      <span className="inline-flex items-center gap-2 rounded-full border border-dashed border-border-strong px-4 py-2 font-mono text-xs text-ink-faint">
        <Github size={14} aria-hidden="true" /> Repo link coming soon
      </span>
    );
  }
  return (
    <a
      href={project.repo}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 rounded-full border border-border-strong px-4 py-2 font-mono text-xs text-ink transition-colors hover:border-violet-glow hover:text-violet-glow"
    >
      <Github size={14} aria-hidden="true" /> GitHub repo
    </a>
  );
}

function ProjectModal({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onMouseDown={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-title"
        initial={{ opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 12, scale: 0.98 }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        onMouseDown={(e) => e.stopPropagation()}
        className="glass max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-elevated/95 p-7 shadow-card md:p-10"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="mb-3 inline-block rounded-full border border-violet-glow/40 px-2.5 py-1 font-mono text-[11px] text-violet-glow">
              {project.category}
            </span>
            <h3 id="project-title" className="font-display text-2xl font-semibold text-ink sm:text-3xl">
              {project.name}
            </h3>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border text-ink-muted transition-colors hover:text-ink"
          >
            <X size={18} />
          </button>
        </div>

        <p className="mt-6 leading-relaxed text-ink-muted">
          {project.description}
        </p>

        <p className="mb-3 mt-8 font-mono text-xs uppercase tracking-[0.15em] text-ink-faint">
          Key features
        </p>
        <ul className="space-y-2.5">
          {project.features.map((h) => (
            <li key={h} className="flex gap-3 text-sm text-ink">
              <span
                aria-hidden="true"
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-signal-gradient"
              />
              {h}
            </li>
          ))}
        </ul>

        <p className="mb-3 mt-8 font-mono text-xs uppercase tracking-[0.15em] text-ink-faint">
          Technologies
        </p>
        <div className="flex flex-wrap gap-2">
          {project.tags.map((t) => (
            <span
              key={t}
              className="rounded-full border border-border px-3 py-1 font-mono text-xs text-ink-muted"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="mt-9 flex flex-wrap gap-3">
          <RepoLink project={project} />
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border-strong px-5 py-2.5 font-mono text-sm text-ink transition-colors hover:border-violet-glow hover:text-violet-glow"
            >
              Live demo <ArrowUpRight size={16} />
            </a>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState<Filter>("All");
  const [selected, setSelected] = useState<Project | null>(null);
  const trigger = useRef<HTMLElement | null>(null);

  const visible =
    filter === "All"
      ? projects
      : projects.filter((p) => p.category === filter);

  const openProject = (p: Project) => {
    trigger.current = document.activeElement as HTMLElement;
    setSelected(p);
  };
  const closeProject = useCallback(() => {
    setSelected(null);
    trigger.current?.focus();
  }, []);

  const filters: Filter[] = ["All", ...projectCategories];

  return (
    <section id="projects" className="section">
      <div className="container-shell">
        <Reveal>
          <p className="section-label mb-4">Featured projects</p>
          <h2 className="max-w-xl font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Things I&apos;ve built
          </h2>
        </Reveal>

        <Reveal delay={0.05}>
          <div
            role="group"
            aria-label="Filter projects"
            className="mt-10 flex flex-wrap gap-2"
          >
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                aria-pressed={filter === f}
                className={`rounded-full border px-4 py-2 font-mono text-xs transition-colors ${
                  filter === f
                    ? "border-violet-glow bg-violet/15 text-ink"
                    : "border-border text-ink-muted hover:border-border-strong hover:text-ink"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </Reveal>

        <motion.div layout className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {visible.map((p) => {
              const Icon = icons[p.icon];
              return (
                <motion.article
                  key={p.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="min-w-0"
                >
                  <SpotlightCard className="h-full">
                    <div className="flex h-full flex-col p-6 md:p-8">
                      <div className="flex items-center justify-between gap-3">
                        <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-border bg-violet/10 text-violet-glow">
                          <Icon size={22} aria-hidden="true" />
                        </span>
                        <span className="font-mono text-[11px] text-ink-faint">{p.category}</span>
                      </div>
                      <h3 className="mt-6 font-display text-xl font-semibold leading-snug text-ink sm:text-2xl">
                        {p.name}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-ink-muted">{p.description}</p>
                      <ul className="mt-5 space-y-2">
                        {p.features.slice(0, 3).map((f) => (
                          <li key={f} className="flex gap-3 text-sm text-ink">
                            <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-signal-gradient" />
                            {f}
                          </li>
                        ))}
                      </ul>
                      <ul aria-label="Technologies" className="mb-6 mt-6 flex flex-wrap gap-2">
                        {p.tags.map((tag) => (
                          <li key={tag} className="rounded-full border border-border px-2.5 py-1 font-mono text-[11px] text-ink-muted">
                            {tag}
                          </li>
                        ))}
                      </ul>
                      <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
                        <button
                          type="button"
                          onClick={() => openProject(p)}
                          aria-haspopup="dialog"
                          aria-label={`Details: ${p.name}`}
                          className="inline-flex items-center gap-1.5 py-2 font-mono text-xs text-violet-glow transition-colors hover:text-ink"
                        >
                          View details <ArrowUpRight size={14} aria-hidden="true" />
                        </button>
                        <RepoLink project={p} />
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {selected && <ProjectModal project={selected} onClose={closeProject} />}
      </AnimatePresence>
    </section>
  );
}
