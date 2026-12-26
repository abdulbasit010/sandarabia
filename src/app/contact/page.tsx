import type { Metadata } from "next";
import { SiteHeader } from "@/components/shared/SiteHeader";
import { SiteFooter } from "@/components/shared/SiteFooter";
import { PageHero } from "@/components/shared/PageHero";
import { ContactForm } from "@/components/shared/ContactForm";
import { Reveal } from "@/components/shared/Reveal";
import { CopyButton } from "@/components/shared/CopyButton";
import { company, offices } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Sand Arabia in Al Khobar, Saudi Arabia. Call (966) 13-889-0128 or email sales@sandarabia.com.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="min-h-screen overflow-x-clip bg-[#04080d] font-grotesk text-white">
      <SiteHeader overHero />
      <PageHero
        eyebrow="Contact"
        title="Let’s discuss your next ICT program"
        description="Reach our Al Khobar team for design, supply, implementation, and support inquiries."
        image="/images/contact-header-call.jpg"
        imageAlt="Sand Arabia representative on a call from the office"
        imageClassName="kenburns object-cover object-[82%_center] opacity-75 md:object-[92%_center] md:opacity-80"
        overlayClassName="bg-[linear-gradient(90deg,rgba(4,8,13,0.9)_0%,rgba(4,8,13,0.68)_40%,rgba(4,8,13,0.34)_70%,rgba(4,8,13,0.16)_100%),linear-gradient(180deg,rgba(4,8,13,0.46)_0%,rgba(4,8,13,0.28)_52%,#04080d_100%)]"
        crumbs={[{ label: "Contact" }]}
      />

      <section className="pb-16 sm:pb-20 md:pb-24">
        <div className="container-wide grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
          <Reveal>
            <div className="space-y-4">
              <div className="card-lift rounded-[1.35rem] border border-cyan-300/30 bg-cyan-300/10 p-5 sm:p-6">
                <p className="text-[11px] uppercase tracking-[0.18em] opacity-70">Call</p>
                <a
                  href={`tel:${company.phone.replace(/\s/g, "")}`}
                  className="mt-3 block text-xl transition hover:text-cyan-200 sm:text-2xl"
                >
                  {company.phoneDisplay}
                </a>
                <CopyButton value={company.phone} label="phone" />
              </div>
              <div className="card-lift rounded-[1.35rem] border border-white/15 bg-white/5 p-5 sm:p-6">
                <p className="text-[11px] uppercase tracking-[0.18em] text-white/50">Email</p>
                <a
                  href={`mailto:${company.email}`}
                  className="mt-3 block break-all text-xl transition hover:text-cyan-300 sm:text-2xl"
                >
                  {company.email}
                </a>
                <CopyButton value={company.email} label="email" />
              </div>
              <a
                href={company.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="card-lift block rounded-[1.35rem] border border-[#25D366]/35 bg-[#25D366]/10 p-5 sm:p-6"
              >
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#25D366]/90">WhatsApp</p>
                <p className="mt-3 text-xl sm:text-2xl">{company.whatsapp}</p>
                <p className="mt-2 text-sm text-white/50">Chat with our team directly</p>
              </a>

              {offices.map((office) => (
                <div
                  key={office.id}
                  className="rounded-[1.35rem] border border-white/15 bg-white/5 p-5 sm:p-6"
                >
                  <p className="text-[11px] uppercase tracking-[0.18em] text-cyan-300">
                    {office.label}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-white/70 text-pretty">
                    {office.address}
                  </p>
                  {"poBox" in office && office.poBox && (
                    <p className="mt-2 text-sm text-white/45">{office.poBox}</p>
                  )}
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-6 sm:rounded-[2rem] sm:p-8">
              <h2 className="text-2xl font-medium tracking-tight sm:text-3xl">Send a message</h2>
              <p className="mt-3 text-sm leading-relaxed text-white/55 text-pretty">
                Tell us about your site, scope, and timeline. Our team will respond using the
                contact details you provide.
              </p>
              <div className="mt-8">
                <ContactForm />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
