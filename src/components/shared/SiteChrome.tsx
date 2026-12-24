"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useReducedMotion } from "framer-motion";
import clsx from "clsx";
import { company } from "@/content/site";

function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(window.scrollY / max, 1) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-x-0 top-0 z-[80] h-[2px] bg-transparent"
      aria-hidden="true"
    >
      <div
        className="h-full origin-left bg-cyan-300 shadow-[0_0_16px_rgba(103,232,249,0.7)]"
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  );
}

function BackToTop() {
  const [visible, setVisible] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 640);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" })}
      className={clsx(
        "fixed right-4 z-[60] hidden h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-[#071018]/90 text-cyan-300 shadow-[0_12px_30px_rgba(0,0,0,0.35)] backdrop-blur transition lg:flex",
        visible ? "bottom-6 opacity-100" : "pointer-events-none bottom-4 opacity-0",
      )}
      aria-label="Back to top"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
    >
      <span aria-hidden="true">↑</span>
    </button>
  );
}

function CursorGlow() {
  const reduce = useReducedMotion();
  const [pos, setPos] = useState({ x: -200, y: -200 });
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (reduce) return;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const desktop = window.matchMedia("(min-width: 1024px)").matches;
    if (!fine || !desktop) return;

    setEnabled(true);
    const onMove = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [reduce]);

  if (!enabled) return null;

  return (
    <div
      className="pointer-events-none fixed z-[40] hidden h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(103,232,249,0.12),transparent_68%)] mix-blend-screen lg:block"
      style={{ left: pos.x, top: pos.y }}
      aria-hidden="true"
    />
  );
}

function MobileActionBar() {
  const pathname = usePathname();
  if (pathname === "/contact") return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-[60] border-t border-white/10 bg-[#04080d]/94 px-3 py-2.5 backdrop-blur-xl lg:hidden">
      <div className="mx-auto grid max-w-lg grid-cols-3 gap-2">
        <a
          href={`tel:${company.phone.replace(/\s/g, "")}`}
          className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-xs font-semibold text-white"
        >
          Call
        </a>
        <a
          href={company.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center justify-center rounded-full border border-[#25D366]/35 bg-[#25D366]/10 text-xs font-semibold text-[#7dffa8]"
        >
          WhatsApp
        </a>
        <Link
          href="/contact"
          className="inline-flex min-h-11 items-center justify-center rounded-full bg-cyan-300 text-xs font-semibold text-[#041018]"
        >
          Inquire
        </Link>
      </div>
    </div>
  );
}

export function SiteChrome() {
  const pathname = usePathname();

  useEffect(() => {
    const showBar = pathname !== "/contact";
    document.body.classList.toggle("safe-bottom", showBar);
    return () => document.body.classList.remove("safe-bottom");
  }, [pathname]);

  return (
    <>
      <ScrollProgress />
      <CursorGlow />
      <BackToTop />
      <MobileActionBar />
    </>
  );
}
