"use client";

import { useReducedMotion } from "framer-motion";

type ClientMarqueeProps = {
  items: string[];
};

export function ClientMarquee({ items }: ClientMarqueeProps) {
  const reduce = useReducedMotion();
  const loop = [...items, ...items];

  if (reduce) {
    return (
      <div className="flex flex-wrap gap-2 sm:gap-3">
        {items.map((item) => (
          <span
            key={item}
            className="rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-2 text-xs text-white/75 sm:px-4 sm:text-sm"
          >
            {item}
          </span>
        ))}
      </div>
    );
  }

  return (
    <div className="marquee relative overflow-hidden">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#04080d] to-transparent sm:w-16" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#04080d] to-transparent sm:w-16" />
      <div className="marquee-track flex w-max gap-2 sm:gap-3">
        {loop.map((item, index) => (
          <span
            key={`${item}-${index}`}
            className="rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-2 text-xs text-white/75 sm:px-4 sm:text-sm"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
