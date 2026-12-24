"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import type { Project } from "@/content/site";

export function ProjectRail({ projects }: { projects: Project[] }) {
  const scroller = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  function scrollByCard(direction: -1 | 1) {
    const el = scroller.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-rail-card]");
    const amount = (card?.offsetWidth ?? 320) + 16;
    el.scrollBy({ left: direction * amount, behavior: "smooth" });
  }

  function onScroll() {
    const el = scroller.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-rail-card]");
    const width = (card?.offsetWidth ?? 320) + 16;
    setIndex(Math.round(el.scrollLeft / width));
  }

  return (
    <div>
      <div className="mb-4 flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={() => scrollByCard(-1)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition hover:border-cyan-300/40 hover:text-cyan-300"
          aria-label="Previous projects"
        >
          ←
        </button>
        <button
          type="button"
          onClick={() => scrollByCard(1)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition hover:border-cyan-300/40 hover:text-cyan-300"
          aria-label="Next projects"
        >
          →
        </button>
      </div>

      <div
        ref={scroller}
        onScroll={onScroll}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3 [-ms-overflow-style:none] [scrollbar-width:none] sm:gap-5 [&::-webkit-scrollbar]:hidden"
      >
        {projects.map((project) => (
          <Link
            key={project.slug}
            data-rail-card
            href={`/projects/${project.slug}`}
            className="card-lift w-[min(84vw,340px)] shrink-0 snap-start rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-5 backdrop-blur sm:w-[360px] sm:rounded-[1.75rem] sm:p-6"
          >
            <div className="flex items-start justify-between gap-3">
              <p className="text-[11px] uppercase tracking-[0.16em] text-cyan-300">{project.client}</p>
              <span className="shrink-0 text-[10px] uppercase tracking-[0.14em] text-white/45">
                {project.status}
              </span>
            </div>
            <h3 className="mt-4 text-xl font-medium leading-tight sm:mt-5 sm:text-2xl text-balance">
              {project.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-white/65 text-pretty sm:mt-4">
              {project.nature}
            </p>
            <p className="mt-5 text-[11px] uppercase tracking-[0.14em] text-white/40 sm:mt-6">
              {project.start} — {project.end}
            </p>
          </Link>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap gap-1.5" aria-hidden="true">
        {projects.map((project, i) => (
          <span
            key={project.slug}
            className={`h-1.5 rounded-full transition-all ${
              i === index ? "w-6 bg-cyan-300" : "w-2 bg-white/20"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
