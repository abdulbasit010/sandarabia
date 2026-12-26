"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import clsx from "clsx";
import { Reveal } from "@/components/shared/Reveal";
import type { Project } from "@/content/site";

type Filter = "all" | "ongoing" | "completed";

export function ProjectExplorer({ projects }: { projects: Project[] }) {
  const [status, setStatus] = useState<Filter>("all");
  const [client, setClient] = useState("all");
  const [query, setQuery] = useState("");

  const clients = useMemo(
    () => Array.from(new Set(projects.map((p) => p.client))).sort(),
    [projects],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((project) => {
      if (status !== "all" && project.status !== status) return false;
      if (client !== "all" && project.client !== client) return false;
      if (!q) return true;
      return [project.title, project.client, project.contractor, project.nature]
        .join(" ")
        .toLowerCase()
        .includes(q);
    });
  }, [client, projects, query, status]);

  return (
    <div>
      <div className="grid gap-3 lg:grid-cols-[1fr_auto_auto]">
        <label className="block">
          <span className="sr-only">Search projects</span>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects, clients, or scope"
            className="w-full rounded-full border border-white/15 bg-white/[0.04] px-5 py-3 text-sm text-white outline-none placeholder:text-white/35 focus:border-cyan-300/50"
          />
        </label>
        <label className="relative block">
          <span className="sr-only">Filter by client</span>
          <select
            value={client}
            onChange={(e) => setClient(e.target.value)}
            className="w-full appearance-none rounded-full border border-white/15 bg-white/[0.04] py-3 pl-5 pr-12 text-sm text-white outline-none focus:border-cyan-300/50 lg:min-w-[220px]"
          >
            <option value="all">All clients</option>
            {clients.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </select>
          <span
            className="pointer-events-none absolute right-3 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full border border-cyan-300/30 bg-cyan-300/10 text-cyan-200"
            aria-hidden="true"
          >
            <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none">
              <path
                d="M4 6.25 8 10.25 12 6.25"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </label>
        <div className="flex flex-wrap gap-2">
          {(["all", "ongoing", "completed"] as Filter[]).map((value) => (
            <button
              key={value}
              type="button"
              onClick={() => setStatus(value)}
              className={clsx(
                "inline-flex min-h-11 items-center rounded-full border px-4 text-xs uppercase tracking-[0.14em] transition",
                status === value
                  ? "border-cyan-300/50 bg-cyan-300/15 text-cyan-200"
                  : "border-white/15 text-white/70 hover:border-cyan-300/30",
              )}
              aria-pressed={status === value}
            >
              {value === "all" ? "All" : value === "ongoing" ? "Ongoing" : "Completed"}
            </button>
          ))}
        </div>
      </div>

      <p className="mt-4 text-sm text-white/50">
        {filtered.length} project{filtered.length === 1 ? "" : "s"}
      </p>

      {filtered.length === 0 ? (
        <p className="mt-8 rounded-[1.25rem] border border-white/10 bg-white/[0.03] p-6 text-sm text-white/65">
          No projects match these filters. Clear search or choose another client.
        </p>
      ) : (
        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((project, i) => (
            <Reveal key={project.slug} delay={Math.min(i * 0.02, 0.16)}>
              <Link
                href={`/projects/${project.slug}`}
                className="card-lift flex h-full flex-col rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-5 sm:p-6"
              >
                <div className="flex items-start justify-between gap-3">
                  <p className="text-[11px] uppercase tracking-[0.16em] text-cyan-300">
                    {project.client}
                  </p>
                  <span className="shrink-0 rounded-full border border-white/10 px-2.5 py-1 text-[10px] uppercase tracking-[0.12em] text-white/45">
                    {project.status}
                  </span>
                </div>
                <h3 className="mt-4 text-xl font-medium leading-tight text-balance">{project.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-white/60 text-pretty">
                  {project.nature}
                </p>
                <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/10 pt-4 text-[11px] uppercase tracking-[0.12em] text-white/40">
                  <span>
                    {project.start} — {project.end}
                  </span>
                  <span className="text-cyan-300/70">Details →</span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      )}
    </div>
  );
}
