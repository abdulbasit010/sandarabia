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
        description="Selected programs spanning design, supply, and implementation of ICT, ELV, AV, IPTV, CCTV, and PON works for national and enterprise clients. Filter by status, client, or keyword."
        image="/images/desert-clean.jpg"
        imageAlt="Saudi landscape representing national-scale programs"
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
