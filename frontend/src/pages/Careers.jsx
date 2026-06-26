import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ChevronDown, MapPin, Clock, Users, Briefcase, Mail } from "lucide-react";
import careersData from "@/data/careers.json";
import SectionHeading from "@/components/site/SectionHeading";

const ROLES = careersData.roles;

const Careers = () => {
  const [openId, setOpenId] = useState(ROLES[0]?.id ?? "");

  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="relative bg-[#0A192F] text-white pt-32 pb-24 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?q=80&w=1600&auto=format&fit=crop"
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#0A192F]/95 to-[#0A192F]/70" />
        <div className="relative mx-auto max-w-[1440px] px-6 md:px-12 lg:px-20">
          <div className="overline mb-6 !text-[#D4AF37]">Careers at GlobiSync</div>
          <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl tracking-tight max-w-4xl leading-[1.02]">
            Build the platform <span className="italic text-[#D4AF37]">that moves brands</span> across borders.
          </h1>
          <p className="mt-8 text-white/75 text-lg max-w-2xl leading-relaxed">
            We&apos;re a small, senior team across London and Mumbai building the operating system for
            cross-border commerce. If you want to work with seasoned practitioners on serious problems,
            we&apos;d love to hear from you.
          </p>
        </div>
      </section>

      {/* Why work here */}
      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-20">
          <SectionHeading overline="Why GlobiSync" title="A team built for global commerce." />
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-px bg-gray-200">
            {[
              ["Senior People", "Work directly with senior advisors and founders — no agency middle layers."],
              ["Two Markets", "Hands-on exposure to both UK and Indian commerce, brands and operations."],
              ["Real Ownership", "Small team means real scope, real accountability and real outcomes."],
            ].map(([t, d]) => (
              <div key={t} className="bg-white p-8 md:p-10">
                <div className="overline mb-4">{t}</div>
                <p className="text-[#333333] text-[16px] leading-relaxed">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open roles */}
      <section className="bg-[#F8F9FA] py-24 md:py-32 border-y border-gray-200">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-20">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <SectionHeading overline="Open Roles" title={`We're currently hiring for ${ROLES.length} positions.`} />
            <p className="text-[#333333] text-[15px] max-w-sm">
              Don&apos;t see a role that fits? Email us anyway —{" "}
              <a href="mailto:growth@globisync.com" className="text-[#0A192F] underline underline-offset-4">
                growth@globisync.com
              </a>
            </p>
          </div>

          <div className="bg-white border border-gray-200">
            {ROLES.map((role, i) => {
              const isOpen = openId === role.id;
              const subject = encodeURIComponent(`Application — ${role.title}`);
              const body = encodeURIComponent(
                `Hi GlobiSync,\n\nI'd like to apply for the ${role.title} role.\n\nName:\nLocation:\nLinkedIn:\nCV link / attached:\n\nBriefly, why I'd be a good fit:\n\n\nThanks,\n`
              );
              return (
                <div
                  key={role.id}
                  data-testid={`career-role-${role.id}`}
                  className={`border-b border-gray-200 last:border-b-0 ${isOpen ? "bg-[#F8F9FA]" : "bg-white"}`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? "" : role.id)}
                    className="w-full text-left p-6 md:p-8 group"
                    aria-expanded={isOpen}
                    data-testid={`career-toggle-${role.id}`}
                  >
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                      <div>
                        <div className="overline mb-2 text-[10px]">0{i + 1} · {role.team}</div>
                        <h3 className="font-serif text-2xl md:text-3xl text-[#0A192F] tracking-tight group-hover:text-[#D4AF37] transition-colors">
                          {role.title}
                        </h3>
                      </div>
                      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#333333]">
                        <span className="inline-flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5 text-[#D4AF37]" /> {role.location}</span>
                        <span className="inline-flex items-center gap-1.5"><Clock className="h-3.5 w-3.5 text-[#D4AF37]" /> {role.type}</span>
                        <span className="inline-flex items-center gap-1.5"><Users className="h-3.5 w-3.5 text-[#D4AF37]" /> {role.experience}</span>
                        <ChevronDown className={`h-5 w-5 text-[#0A192F] transition-transform ${isOpen ? "rotate-180" : ""}`} />
                      </div>
                    </div>
                  </button>

                  <div className={`overflow-hidden transition-all duration-500 ease-out ${isOpen ? "max-h-[2000px] opacity-100" : "max-h-0 opacity-0"}`}>
                    <div className="px-6 md:px-8 pb-8 md:pb-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
                      <div className="lg:col-span-7 space-y-8">
                        <p className="text-[#333333] text-[16px] leading-relaxed">{role.summary}</p>

                        <div>
                          <div className="overline mb-4">What you&apos;ll do</div>
                          <ul className="space-y-2.5">
                            {role.responsibilities.map((r) => (
                              <li key={r} className="flex items-start gap-3 text-[15px] text-[#1A1A1A]">
                                <span className="mt-2 h-1.5 w-1.5 bg-[#D4AF37] flex-shrink-0" /> {r}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <div className="overline mb-4">What we&apos;re looking for</div>
                          <ul className="space-y-2.5">
                            {role.requirements.map((r) => (
                              <li key={r} className="flex items-start gap-3 text-[15px] text-[#1A1A1A]">
                                <span className="mt-2 h-1.5 w-1.5 bg-[#0A192F] flex-shrink-0" /> {r}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="lg:col-span-5">
                        <div className="border border-[#0A192F]/15 p-8 bg-white">
                          <Briefcase className="h-6 w-6 text-[#D4AF37] mb-4" />
                          <h4 className="font-serif text-xl text-[#0A192F] tracking-tight">How to apply</h4>
                          <p className="mt-3 text-[#333333] text-[14px] leading-relaxed">
                            Send your CV and a short note on why this role fits you. We read every application personally.
                          </p>
                          <a
                            href={`mailto:growth@globisync.com?subject=${subject}&body=${body}`}
                            data-testid={`career-apply-${role.id}`}
                            className="btn-shine mt-6 w-full inline-flex items-center justify-center gap-2 bg-[#0A192F] text-white px-6 py-3 text-sm font-semibold tracking-wide hover:bg-[#112240] transition-colors"
                          >
                            <Mail className="h-4 w-4" /> Apply for this role
                          </a>
                          <p className="mt-3 text-[11px] text-[#6B7280] text-center">
                            Or email{" "}
                            <a href="mailto:growth@globisync.com" className="text-[#0A192F] underline underline-offset-2">
                              growth@globisync.com
                            </a>
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#0A192F] py-24 md:py-28 text-white">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-20 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <h2 className="font-serif text-3xl md:text-4xl tracking-tight max-w-2xl leading-tight">
            Want to work with us but don&apos;t see your role?
          </h2>
          <a
            href="mailto:growth@globisync.com?subject=Working with GlobiSync"
            className="btn-shine inline-flex items-center gap-2 bg-[#D4AF37] text-[#0A192F] px-8 py-4 text-sm font-semibold tracking-wide hover:bg-[#E5C158] transition-colors"
          >
            Get in Touch <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </section>
    </div>
  );
};

export default Careers;
