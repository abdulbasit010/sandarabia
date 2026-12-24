"use client";

import { useState } from "react";
import clsx from "clsx";
import { values } from "@/content/site";

const items = [values.coreValues, values.mission, values.vision];

export function ValueTabs() {
  const [active, setActive] = useState(items[0].title);
  const current = items.find((item) => item.title === active) ?? items[0];

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {items.map((item) => (
          <button
            key={item.title}
            type="button"
            onClick={() => setActive(item.title)}
            className={clsx(
              "inline-flex min-h-11 items-center rounded-full border px-4 text-sm transition",
              active === item.title
                ? "border-cyan-300/50 bg-cyan-300/15 text-cyan-100"
                : "border-white/15 text-white/70 hover:border-cyan-300/30",
            )}
            aria-pressed={active === item.title}
          >
            {item.title}
          </button>
        ))}
      </div>
      <article className="mt-6 rounded-[1.5rem] border border-cyan-300/20 bg-cyan-300/[0.04] p-6 sm:p-8">
        <h3 className="text-[11px] uppercase tracking-[0.2em] text-cyan-300">{current.title}</h3>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-white/75 sm:text-base text-pretty">
          {current.body}
        </p>
      </article>
    </div>
  );
}
