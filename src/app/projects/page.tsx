import type { Metadata } from "next";
import { SiteHeader } from "@/components/shared/SiteHeader";
import { SiteFooter } from "@/components/shared/SiteFooter";
import { PageHero } from "@/components/shared/PageHero";
import { CtaBand } from "@/components/shared/CtaBand";
import { ProjectExplorer } from "@/components/projects/ProjectExplorer";
import { projects } from "@/content/site";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Landmark Sand Arabia projects across NEOM, Saudi Aramco, Qiddiya, SEC, Red Sea, and more — ICT, ELV, IPTV, CCTV, and PON delivery.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <div className="min-h-screen overflow-x-clip bg-[#04080d] font-grotesk text-white">
      <SiteHeader overHero />
      <PageHero
        eyebrow="Landmark Projects"
        title="Delivery across giga-projects and critical infrastructure"
        description="Selected programs spanning design, supply, and implementation of ICT, ELV, AV, IPTV, CCTV, and PON works for national and enterprise clients."
        image="/images/projects-line-trojena.jpg"
        imageAlt="The Line and Trojena at dusk"
        imageClassName="kenburns object-cover object-[74%_center] opacity-80"
        overlayClassName="bg-[linear-gradient(90deg,rgba(4,8,13,0.82)_0%,rgba(4,8,13,0.55)_46%,rgba(4,8,13,0.28)_100%),linear-gradient(180deg,rgba(4,8,13,0.45)_0%,rgba(4,8,13,0.35)_50%,#04080d_100%)]"
        crumbs={[{ label: "Projects" }]}
      />

      <section className="pb-16 sm:pb-20">
        <div className="container-wide">
          <ProjectExplorer projects={projects} />
        </div>
      </section>

      <CtaBand title="Planning a similar program?" />
      <SiteFooter />
    </div>
  );
}
