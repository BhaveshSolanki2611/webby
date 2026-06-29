"use client";

import { useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import type { Project } from "@/data/projects";

export function ProjectCard({ project }: { project: Project }) {
  const [from, to] = project.accent;
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  function onMove(e: React.PointerEvent<HTMLElement>) {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    el.style.setProperty("--mx", `${px * 100}%`);
    el.style.setProperty("--my", `${py * 100}%`);
    if (!reduce) {
      el.style.transform = `perspective(1000px) rotateX(${(py - 0.5) * -5}deg) rotateY(${(px - 0.5) * 5}deg) translateY(-4px)`;
    }
  }
  function reset() {
    if (ref.current) ref.current.style.transform = "";
  }

  return (
    <article
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={reset}
      className="spotlight gradient-border group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-bg-card/60 transition-[transform,border-color] duration-300 ease-out [transform-style:preserve-3d]"
    >
      {/* Gradient cover */}
      <div
        className="relative h-40 overflow-hidden"
        style={{ background: `linear-gradient(135deg, ${from}, ${to})` }}
      >
        <div className="absolute inset-0 bg-grid opacity-30 mix-blend-overlay" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.4),transparent_55%)]" />
        <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-[radial-gradient(circle_at_70%_80%,rgba(255,255,255,0.25),transparent_50%)]" />
        <span className="absolute left-4 top-4 rounded-full bg-black/30 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
          {project.category}
        </span>
        {project.liveUrl && (
          <span className="absolute right-4 top-4 flex items-center gap-1.5 rounded-full bg-black/30 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse-glow" />
            Live
          </span>
        )}
        <span className="absolute bottom-2 right-4 text-6xl font-bold text-white/25 transition-transform duration-500 group-hover:scale-110 font-[family-name:var(--font-display)]">
          {project.title.charAt(0)}
        </span>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5 [transform:translateZ(30px)]">
        <h3 className="text-lg font-semibold leading-snug">{project.title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-fg-muted">{project.description}</p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tags.map((t) => (
            <Badge key={t}>{t}</Badge>
          ))}
        </div>

        <div className="mt-5 flex items-center gap-3 border-t border-line pt-4">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="Visit"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-primary transition-colors hover:text-fg"
            >
              Visit live <ArrowUpRight size={15} />
            </a>
          )}
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="Code"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-fg-muted transition-colors hover:text-fg"
            >
              <Github size={15} /> Code
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
