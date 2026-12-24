"use client";

import Link from "next/link";
import { useState } from "react";
import clsx from "clsx";
import { services } from "@/content/site";

export function ServiceExplorer() {
  const [active, setActive] = useState(services[0].id);
  const current = services.find((s) => s.id === active) ?? services[0];

  return (
    <div className="mt-10 grid gap-4 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-6">
      <div className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0">
        {services.map((service, index) => {
          const selected = service.id === current.id;
          return (
            <button
              key={service.id}
              type="button"
              onClick={() => setActive(service.id)}
              className={clsx(
                "min-w-[220px] rounded-[1.25rem] border px-4 py-4 text-left transition lg:min-w-0",
                selected
                  ? "border-cyan-300/50 bg-cyan-300/10"
                  : "border-white/10 bg-white/[0.03] hover:border-cyan-300/30",
              )}
              aria-pressed={selected}
            >
              <p className="text-[11px] uppercase tracking-[0.16em] text-cyan-300/80">
                {String(index + 1).padStart(2, "0")}
              </p>
              <p className="mt-1 text-base font-medium sm:text-lg">{service.title}</p>
            </button>
          );
        })}
      </div>

      <article className="rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-5 sm:rounded-[1.75rem] sm:p-8">
        <p className="text-[11px] uppercase tracking-[0.2em] text-cyan-300">Selected domain</p>
        <h3 className="mt-3 text-[clamp(1.6rem,3vw,2.4rem)] font-medium tracking-tight">
          {current.title}
        </h3>
        <p className="mt-4 text-sm leading-relaxed text-white/70 sm:text-base text-pretty">
          {current.description}
        </p>
        <ul className="mt-6 grid gap-2 sm:grid-cols-2">
          {current.items.map((item) => (
            <li
              key={item}
              className="rounded-xl border border-white/15 bg-black/20 px-3 py-2.5 text-xs leading-snug text-white/80 sm:text-sm"
            >
              {item}
            </li>
          ))}
        </ul>
        <Link href={`/services/${current.slug}`} className="btn-primary mt-7 w-fit">
          View {current.title}
        </Link>
      </article>
    </div>
  );
}
