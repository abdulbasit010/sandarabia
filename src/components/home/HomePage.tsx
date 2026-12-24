"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { SiteHeader } from "@/components/shared/SiteHeader";
import { SiteFooter } from "@/components/shared/SiteFooter";
import { Reveal } from "@/components/shared/Reveal";
import { ApprovalsTable } from "@/components/shared/ApprovalsTable";
import { ClientMarquee } from "@/components/shared/ClientMarquee";
import { ServiceExplorer } from "@/components/home/ServiceExplorer";
import { ProjectRail } from "@/components/home/ProjectRail";
import {
  approvals,
  certifications,
  clients,
  company,
  images,
  overview,
  projects,
  services,
  values,
} from "@/content/site";

function useCountUp(target: number, active: boolean, duration = 1400) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!active) {
      setValue(0);
      return;
    }
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      setValue(Math.round(target * (1 - Math.pow(1 - progress, 3))));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, duration, target]);
  return value;
}

function Metric({
  value,
  suffix,
  label,
  active,
}: {
  value: number;
  suffix: string;
  label: string;
  active: boolean;
}) {
  const count = useCountUp(value, active);
  return (
    <div className="card-lift min-w-0 rounded-[1.35rem] border border-white/10 bg-white/[0.03] px-5 py-5 sm:px-6">
      <p className="font-grotesk text-4xl font-medium tracking-tight text-white sm:text-5xl md:text-6xl">
        {count}
        {suffix}
      </p>
      <p className="mt-2 text-[11px] uppercase tracking-[0.16em] text-cyan-200/70 sm:text-xs sm:tracking-[0.18em]">
        {label}
      </p>
    </div>
  );
}

export function HomePage() {
  const heroRef = useRef<HTMLElement>(null);
  const metricsRef = useRef<HTMLDivElement>(null);
  const [metricsActive, setMetricsActive] = useState(false);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "18%"]);
  const scale = useSpring(useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.08]), {
    stiffness: 80,
    damping: 24,
  });

  useEffect(() => {
    const el = metricsRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setMetricsActive(true);
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const ongoing = projects.filter((p) => p.status === "ongoing").slice(0, 3);
  const featured = projects.slice(0, 8);

  return (
    <div id="top" className="overflow-x-clip bg-[#04080d] font-grotesk text-white">
      <SiteHeader overHero />

      <section
        ref={heroRef}
        className="relative h-[100svh] min-h-[640px] overflow-hidden"
        onMouseMove={(e) => {
          if (reduce) return;
          const rect = e.currentTarget.getBoundingClientRect();
          setPointer({
            x: ((e.clientX - rect.left) / rect.width - 0.5) * 18,
            y: ((e.clientY - rect.top) / rect.height - 0.5) * 12,
          });
        }}
        onMouseLeave={() => setPointer({ x: 0, y: 0 })}
      >
        <motion.div
          style={{
            y,
            scale,
            x: reduce ? 0 : pointer.x,
          }}
          className="absolute inset-0"
        >
          <Image
            src={images.hero}
            alt="Immersive technology environment representing Sand Arabia ICT capabilities"
            fill
            priority
            className="object-cover object-center"
            sizes="100vw"
          />
        </motion.div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_8%,rgba(4,8,13,0.35)_50%,rgba(4,8,13,0.88)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,8,13,0.45)_0%,transparent_35%,rgba(4,8,13,0.88)_100%)]" />
        <div className="absolute inset-0 hero-grid opacity-70" />
        <div className="absolute inset-0 opacity-[0.12] mix-blend-screen grain" />

        <div className="relative flex h-full flex-col justify-center px-4 pb-40 pt-24 sm:px-6 sm:pt-28 md:px-8 lg:pb-16">
          <div className="container-wide">
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-4 max-w-3xl text-[11px] font-medium uppercase tracking-[0.22em] text-cyan-300 sm:mb-5 sm:tracking-[0.3em]"
            >
              <span lang="ar" className="font-arabic normal-case tracking-normal">
                {company.nameAr}
              </span>
              <span className="mx-2 opacity-50">·</span>
              <span>{company.tagline}</span>
              <span className="mx-2 opacity-50">·</span>
              <span lang="ar" className="font-arabic normal-case tracking-normal">
                {company.taglineAr}
              </span>
            </motion.p>
            <motion.h1
              initial={reduce ? false : { opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08 }}
              className="max-w-5xl text-[clamp(2.6rem,8vw,6.5rem)] font-medium leading-[0.92] tracking-[-0.035em]"
            >
              Sand Arabia
              <span className="mt-3 block text-[clamp(1.15rem,2.8vw,2.35rem)] font-normal tracking-[-0.02em] text-cyan-300">
                Communications & Information Technology
              </span>
            </motion.h1>
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16 }}
              className="mt-4 max-w-2xl text-xs font-medium uppercase tracking-[0.14em] text-white/55 sm:text-[13px]"
            >
              {company.endToEndTagline}
            </motion.p>
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.22 }}
              className="mt-6 max-w-2xl text-sm leading-relaxed text-white/72 sm:mt-7 sm:text-base md:text-lg text-pretty"
            >
              {overview.body}
            </motion.p>
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.28 }}
              className="mt-8 flex flex-wrap gap-3 sm:mt-10 sm:gap-4"
            >
              <Link href="/services" className="btn-primary">
                Explore capabilities
              </Link>
              <Link href="/projects" className="btn-ghost">
                Landmark projects
              </Link>
            </motion.div>
          </div>
        </div>

        <a
          href="#metrics"
          className="absolute bottom-20 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-white/50 sm:flex lg:bottom-8"
        >
          Scroll
          <span className="h-8 w-px animate-pulse bg-cyan-300/70" aria-hidden="true" />
        </a>
      </section>

      <section
        id="metrics"
        ref={metricsRef}
        className="relative border-y border-white/10 bg-[linear-gradient(180deg,#071018,#04080d)] py-12 sm:py-16"
      >
        <div className="container-wide grid gap-4 sm:grid-cols-3 sm:gap-5">
          <Metric
            value={company.experienceYears}
            suffix="+"
            label="Years of experience"
            active={metricsActive}
          />
          <Metric
            value={projects.length}
            suffix="+"
            label="Landmark projects"
            active={metricsActive}
          />
          <Metric value={services.length} suffix="" label="Service domains" active={metricsActive} />
        </div>
      </section>

      <section className="relative py-16 sm:py-24 md:py-32">
        <div className="container-wide grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-12">
          <Reveal>
            <p className="text-[11px] uppercase tracking-[0.28em] text-cyan-300">Who we are</p>
            <h2 className="mt-4 text-[clamp(1.9rem,4.5vw,3.8rem)] font-medium leading-[0.98] tracking-tight text-balance">
              Saudi system integrator for national-scale ICT
            </h2>
            <Link
              href="/about"
              className="mt-6 inline-flex text-sm font-semibold text-cyan-300 transition hover:text-white"
            >
              About Sand Arabia →
            </Link>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="card-lift rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-6 backdrop-blur sm:rounded-[2rem] sm:p-8">
              <p className="text-base leading-relaxed text-white/75 sm:text-lg text-pretty">
                {overview.supporting}
              </p>
              <p className="mt-5 text-sm leading-relaxed text-white/60 sm:text-base text-pretty">
                {values.mission.body}
              </p>
              <div className="mt-7 flex flex-wrap gap-2">
                {[...approvals.slice(0, 2), ...certifications, company.registeredProvider].map(
                  (item) => (
                    <span
                      key={item}
                      className="rounded-full border border-cyan-300/25 bg-cyan-300/5 px-3 py-1.5 text-[10px] uppercase tracking-[0.1em] text-cyan-100/80 sm:text-[11px]"
                    >
                      {item}
                    </span>
                  ),
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="pb-6 sm:pb-10">
        <div className="container-wide">
          <Reveal>
            <ApprovalsTable />
          </Reveal>
        </div>
      </section>

      <section className="relative py-6 sm:py-10">
        <div className="container-wide">
          <div className="grid gap-4 md:grid-cols-3">
            {[values.coreValues, values.mission, values.vision].map((item, i) => (
              <Reveal key={item.title} delay={i * 0.06}>
                <article className="card-lift relative flex min-h-[280px] flex-col overflow-hidden rounded-[1.5rem] border border-white/10 sm:min-h-[320px] sm:rounded-[1.75rem]">
                  <Image
                    src={i === 2 ? images.controlRoom : images.network}
                    alt=""
                    fill
                    className="object-cover opacity-45 transition duration-700 hover:scale-105"
                    sizes="(max-width:768px) 100vw, 33vw"
                    aria-hidden
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#04080d] via-[#04080d]/75 to-[#04080d]/25" />
                  <div className="relative mt-auto flex flex-col justify-end p-5 sm:p-6">
                    <h3 className="text-[11px] uppercase tracking-[0.2em] text-cyan-300">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-white/75 text-pretty">
                      {item.body}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24 md:py-32">
        <div className="container-wide">
          <Reveal>
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-[11px] uppercase tracking-[0.28em] text-cyan-300">Capabilities</p>
                <h2 className="mt-4 max-w-3xl text-[clamp(1.9rem,4.5vw,4rem)] font-medium leading-[0.98] text-balance">
                  End-to-end ICT domains
                </h2>
                <p className="mt-3 max-w-xl text-sm text-white/55">
                  Select a domain to preview scope, then open the full service page.
                </p>
              </div>
              <Link
                href="/services"
                className="text-sm font-semibold text-cyan-300 transition hover:text-white"
              >
                All services →
              </Link>
            </div>
          </Reveal>
          <ServiceExplorer />
        </div>
      </section>

      <section className="relative py-16 sm:py-24 md:py-32">
        <div className="absolute inset-0">
          <Image
            src={images.desert}
            alt=""
            fill
            className="object-cover opacity-30"
            sizes="100vw"
            aria-hidden
          />
          <div className="absolute inset-0 bg-[#04080d]/88" />
        </div>
        <div className="container-wide relative">
          <Reveal>
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div className="min-w-0">
                <p className="text-[11px] uppercase tracking-[0.28em] text-cyan-300">Projects</p>
                <h2 className="mt-4 text-[clamp(1.9rem,4.5vw,3.8rem)] font-medium leading-[0.98]">
                  Landmark delivery across the Kingdom
                </h2>
              </div>
              <div className="max-w-sm">
                <p className="text-sm text-white/60 text-pretty">
                  Ongoing: {ongoing.map((p) => p.title).join(" · ")}
                </p>
                <Link
                  href="/projects"
                  className="mt-3 inline-flex text-sm font-semibold text-cyan-300 transition hover:text-white"
                >
                  View all projects →
                </Link>
              </div>
            </div>
          </Reveal>

          <div className="mt-8">
            <ProjectRail projects={featured} />
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 py-16 sm:py-20">
        <div className="container-wide">
          <Reveal>
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-[11px] uppercase tracking-[0.28em] text-cyan-300">Clients</p>
                <h2 className="mt-4 max-w-3xl text-[clamp(1.75rem,4vw,3.25rem)] font-medium leading-[1.05] text-balance">
                  Trusted across giga-projects and enterprise programs
                </h2>
              </div>
              <Link
                href="/clients"
                className="text-sm font-semibold text-cyan-300 transition hover:text-white"
              >
                All clients →
              </Link>
            </div>
          </Reveal>
          <div className="mt-8 sm:mt-10">
            <ClientMarquee items={clients} />
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden py-16 sm:py-24 md:py-32">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(0,200,220,0.16),transparent_35%),radial-gradient(circle_at_80%_80%,rgba(0,120,160,0.18),transparent_40%)]" />
        <div className="container-wide relative">
          <Reveal>
            <h2 className="max-w-3xl text-[clamp(2rem,5.5vw,4.5rem)] font-medium leading-[0.98] text-balance">
              Ready to scope your next ICT program
            </h2>
            <div className="mt-8 grid gap-3 sm:mt-10 sm:gap-4 md:grid-cols-3">
              <a
                href={`tel:${company.phone.replace(/\s/g, "")}`}
                className="card-lift rounded-[1.35rem] border border-cyan-300/30 bg-cyan-300/10 p-5 transition hover:bg-cyan-300 hover:text-[#041018] sm:rounded-[1.5rem] sm:p-6"
              >
                <p className="text-[11px] uppercase tracking-[0.18em] opacity-70">Call</p>
                <p className="mt-3 text-lg sm:text-xl">{company.phone}</p>
              </a>
              <a
                href={`mailto:${company.email}`}
                className="card-lift rounded-[1.35rem] border border-white/15 bg-white/5 p-5 sm:rounded-[1.5rem] sm:p-6"
              >
                <p className="text-[11px] uppercase tracking-[0.18em] text-white/50">Email</p>
                <p className="mt-3 break-all text-lg sm:text-xl">{company.email}</p>
              </a>
              <Link
                href="/contact"
                className="card-lift rounded-[1.35rem] border border-white/15 bg-white/5 p-5 sm:rounded-[1.5rem] sm:p-6"
              >
                <p className="text-[11px] uppercase tracking-[0.18em] text-white/50">Inquire</p>
                <p className="mt-3 text-lg sm:text-xl">Open contact form</p>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
