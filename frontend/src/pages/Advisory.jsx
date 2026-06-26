import { Link } from "react-router-dom";
import { ArrowUpRight, Quote, Briefcase, ClipboardCheck, LineChart, ShoppingBag, Globe2, Users, CheckCircle2, Linkedin } from "lucide-react";
import SectionHeading from "@/components/site/SectionHeading";

const offerings = [
  { icon: Briefcase, t: "Marketplace Strategy", d: "Channel architecture, sequencing and growth planning for international marketplaces." },
  { icon: ClipboardCheck, t: "Marketplace Audits", d: "Deep diagnostic of account health, listing quality, operations and growth levers." },
  { icon: LineChart, t: "Growth Consulting", d: "Ongoing advisory on traffic, conversion, pricing, promotions and category strategy." },
  { icon: ShoppingBag, t: "Marketplace Optimization", d: "Listing, content, media and operational tuning to lift performance across SKUs." },
  { icon: Globe2, t: "International Expansion Planning", d: "Country prioritisation, entry sequencing and operating models for new markets." },
  { icon: Users, t: "Executive Advisory", d: "A senior partner at your side — without the overhead of a full-time hire." },
];

const Advisory = () => {
  return (
    <div className="bg-white">
      {/* Page hero */}
      <section className="relative bg-[#0A192F] text-white pt-32 pb-24 overflow-hidden">
        <img
          src="https://images.pexels.com/photos/7693692/pexels-photo-7693692.jpeg"
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#0A192F]/95 to-[#0A192F]/70" />
        <div className="relative mx-auto max-w-[1440px] px-6 md:px-12 lg:px-20">
          <div className="overline mb-6 !text-[#D4AF37]">Advisory Services</div>
          <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl tracking-tight max-w-4xl leading-[1.02]">
            Work directly with the experts.
          </h1>
          <p className="mt-8 text-white/75 text-lg max-w-2xl leading-relaxed">
            Get experienced marketplace and international expansion guidance — without hiring a
            full-time marketplace manager.
          </p>
        </div>
      </section>

      {/* Value prop */}
      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <SectionHeading
              overline="Why Executive Advisory"
              title="A senior operator on call — not an agency layer."
              description="Most growing brands don&apos;t need another vendor. They need a senior, accountable partner who has done this before, across markets and marketplaces."
            />
          </div>
          <div className="lg:col-span-7">
            <ul className="space-y-5">
              {[
                "Direct access to Sunny Chauhan — not a junior account manager",
                "Sharp written strategy and quarterly operating reviews",
                "Marketplace, fulfillment and international expansion depth in one conversation",
                "Flexible engagement model (monthly retainer, project-based, or board-style)",
                "Confidential, senior-grade discretion across markets",
              ].map((p) => (
                <li key={p} className="flex items-start gap-4 border-b border-gray-200 pb-5">
                  <CheckCircle2 className="h-5 w-5 text-[#D4AF37] mt-0.5 flex-shrink-0" />
                  <span className="text-[#1A1A1A] text-[16px] leading-relaxed">{p}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* What's included */}
      <section className="bg-[#F8F9FA] py-24 md:py-32 border-y border-gray-200">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-20">
          <SectionHeading
            overline="Scope of Engagement"
            title="What an advisory engagement covers."
          />
          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-gray-200">
            {offerings.map((o) => {
              const Icon = o.icon;
              return (
                <div key={o.t} className="bg-white p-8 md:p-10 group hover:bg-[#0A192F] transition-colors">
                  <Icon className="h-7 w-7 text-[#D4AF37] mb-6" />
                  <h3 className="font-serif text-xl text-[#0A192F] group-hover:text-white tracking-tight">{o.t}</h3>
                  <p className="mt-3 text-[#333333] group-hover:text-white/70 text-[15px] leading-relaxed">{o.d}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-20">
          <SectionHeading overline="Leadership" title="Your Advisory Team" />

          <div className="mt-16 space-y-24 md:space-y-32">
            {/* Sunny */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-5">
                <div className="relative">
                  <img
                    src="https://customer-assets.emergentagent.com/job_market-expansion-hub-2/artifacts/byj0zslp_Gemini_Generated_Image_hs60afhs60afhs60%20%281%29.png"
                    alt="Sunny Chauhan, Lead Consultant at GlobiSync"
                    className="w-full aspect-[4/5] object-cover object-center"
                  />
                  <div className="absolute -bottom-4 -right-4 bg-[#D4AF37] text-[#0A192F] px-6 py-3 text-xs uppercase tracking-[0.22em] font-bold">
                    Lead Consultant
                  </div>
                </div>
              </div>
              <div className="lg:col-span-7 lg:pl-8">
                <div className="overline mb-4">Lead Consultant</div>
                <h3 className="font-serif text-4xl md:text-6xl text-[#0A192F] tracking-tight leading-[1.05]">
                  Sunny Chauhan
                </h3>
                <div className="mt-2 flex flex-wrap items-center gap-3">
                  <p className="text-[#333333] text-sm uppercase tracking-[0.2em]">
                    Lead Consultant · MBA · United Kingdom
                  </p>
                  <a
                    href="https://www.linkedin.com/in/sunnychauhanuk/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Sunny Chauhan on LinkedIn"
                    data-testid="sunny-linkedin"
                    className="inline-flex h-8 w-8 items-center justify-center border border-[#0A192F]/20 text-[#0A192F] hover:bg-[#0A192F] hover:text-[#D4AF37] hover:border-[#0A192F] transition-colors"
                  >
                    <Linkedin className="h-4 w-4" />
                  </a>
                </div>

                <Quote className="h-7 w-7 text-[#D4AF37] mt-8" />
                <p className="mt-4 text-[#1A1A1A] text-xl md:text-2xl leading-relaxed font-serif italic max-w-2xl">
                  &ldquo;The brands I work with don&apos;t need another agency deck. They need a
                  partner who has launched, scaled and operated across borders — and will say what
                  needs to be said.&rdquo;
                </p>

                <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-px bg-gray-200">
                  {[
                    ["Education", "MBA from a leading UK business school"],
                    ["Tenure", "A decade in international e-commerce"],
                    ["Markets", "UK, India, EU and Southeast Asia"],
                    ["Specialisations", "Marketplace operations · Market entry · Fulfilment"],
                  ].map(([k, v]) => (
                    <div key={k} className="bg-[#F8F9FA] p-6">
                      <div className="overline mb-2 text-[10px]">{k}</div>
                      <p className="text-[#1A1A1A] text-sm leading-relaxed">{v}</p>
                    </div>
                  ))}
                </div>

                <p className="mt-10 text-[#333333] text-[15px] leading-relaxed max-w-2xl">
                  Sunny has spent his career at the intersection of brand, marketplace and operations.
                  He has led marketplace launches, scaled cross-border catalogues, designed
                  warehousing operations and advised founders entering the UK and Asian markets for
                  the first time. His background bridges Western governance with Asian operating
                  reality.
                </p>
              </div>
            </div>

            {/* Zain */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-5">
                <div className="relative">
                  <div className="overflow-hidden">
                    <img
                      src="https://customer-assets.emergentagent.com/job_market-expansion-hub-2/artifacts/4lg3hezw_Gemini_Generated_Image_boto27boto27boto.png"
                      alt="Zain Alvi, Senior Advisor at GlobiSync"
                      className="w-full aspect-[4/5] object-cover object-center scale-[1.25] origin-center"
                    />
                  </div>
                  <div className="absolute -bottom-4 -right-4 bg-[#D4AF37] text-[#0A192F] px-6 py-3 text-xs uppercase tracking-[0.22em] font-bold z-10">
                    Senior Advisor
                  </div>
                </div>
              </div>
              <div className="lg:col-span-7 lg:pl-8">
                <div className="overline mb-4">Senior Advisor</div>
                <h3 className="font-serif text-4xl md:text-6xl text-[#0A192F] tracking-tight leading-[1.05]">
                  Zain Alvi
                </h3>
                <div className="mt-2 flex flex-wrap items-center gap-3">
                  <p className="text-[#333333] text-sm uppercase tracking-[0.2em]">
                    Senior Advisor · India &amp; Emerging Markets
                  </p>
                  <a
                    href="https://www.linkedin.com/in/zainalvi/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Zain Alvi on LinkedIn"
                    data-testid="zain-linkedin"
                    className="inline-flex h-8 w-8 items-center justify-center border border-[#0A192F]/20 text-[#0A192F] hover:bg-[#0A192F] hover:text-[#D4AF37] hover:border-[#0A192F] transition-colors"
                  >
                    <Linkedin className="h-4 w-4" />
                  </a>
                </div>

                <Quote className="h-7 w-7 text-[#D4AF37] mt-8" />
                <p className="mt-4 text-[#1A1A1A] text-xl md:text-2xl leading-relaxed font-serif italic max-w-2xl">
                  &ldquo;Real expansion isn&apos;t just about entering new markets — it&apos;s about
                  building the right foundations to grow and sustain in them.&rdquo;
                </p>

                <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-px bg-gray-200">
                  {[
                    ["Experience", "25+ years in international business development"],
                    ["Markets", "Asia · Middle East · Africa · Europe · Kenya"],
                    ["Specialisations", "B2B & B2C expansion · Retail & D2C · Strategic partnerships · Franchisee networks"],
                    ["Base", "Mumbai, India"],
                  ].map(([k, v]) => (
                    <div key={k} className="bg-[#F8F9FA] p-6">
                      <div className="overline mb-2 text-[10px]">{k}</div>
                      <p className="text-[#1A1A1A] text-sm leading-relaxed">{v}</p>
                    </div>
                  ))}
                </div>

                <p className="mt-10 text-[#333333] text-[15px] leading-relaxed max-w-2xl">
                  Zain has built and scaled businesses across some of the world&apos;s most complex
                  and rewarding markets. From heading international business at Shaze Luxury Retail to
                  driving partner expansion across 40 countries at Aptech, and serving as CEO in
                  Kenya, he brings both boardroom strategy and on-the-ground execution. Based in
                  Mumbai, he leads GlobiSync&apos;s India and emerging markets practice.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#0A192F] py-24 md:py-28 text-white">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-20 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <h2 className="font-serif text-3xl md:text-4xl tracking-tight max-w-2xl leading-tight">
            Ready for a senior advisory team at your side?
          </h2>
          <Link
            to="/contact"
            className="btn-shine inline-flex items-center gap-2 bg-[#D4AF37] text-[#0A192F] px-8 py-4 text-sm font-semibold tracking-wide hover:bg-[#E5C158] transition-colors"
          >
            Schedule a Consultation <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Advisory;
