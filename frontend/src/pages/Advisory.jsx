import { Link } from "react-router-dom";
import { ArrowUpRight, Quote, Briefcase, ClipboardCheck, LineChart, ShoppingBag, Globe2, Users, CheckCircle2 } from "lucide-react";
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

          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-px bg-gray-200">
            {/* Sunny */}
            <article className="bg-white p-8 md:p-10">
              <div className="relative">
                <img
                  src="https://customer-assets.emergentagent.com/job_market-expansion-hub-2/artifacts/4aj1wr6v_Sunny.jpg"
                  alt="Sunny Chauhan, Lead Consultant at GlobiSync"
                  className="w-full aspect-[4/5] object-cover object-center"
                />
                <div className="absolute -bottom-3 -right-3 bg-[#D4AF37] text-[#0A192F] px-5 py-2 text-[10px] uppercase tracking-[0.22em] font-bold">
                  Lead Consultant
                </div>
              </div>
              <div className="mt-10">
                <h3 className="font-serif text-3xl md:text-4xl text-[#0A192F] tracking-tight leading-[1.05]">
                  Sunny Chauhan
                </h3>
                <p className="mt-2 text-[#333333] text-xs uppercase tracking-[0.2em]">
                  Lead Consultant · MBA · United Kingdom
                </p>
                <Quote className="h-6 w-6 text-[#D4AF37] mt-6" />
                <p className="mt-3 text-[#1A1A1A] text-[17px] leading-relaxed font-serif italic">
                  &ldquo;The brands I work with don&apos;t need another agency deck. They need a partner
                  who has launched, scaled and operated across borders — and will say what needs to be said.&rdquo;
                </p>
                <p className="mt-6 text-[#333333] text-[15px] leading-relaxed">
                  Sunny brings deep hands-on experience across marketplace strategy, international
                  expansion and cross-border commerce. With an MBA and years of operating across the
                  UK, Asia and emerging markets, he works directly with GlobiSync&apos;s clients as
                  their senior advisor — bringing frank, commercially grounded perspective that most
                  agencies simply can&apos;t offer.
                </p>
              </div>
            </article>

            {/* Zain */}
            <article className="bg-white p-8 md:p-10">
              <div className="relative">
                <img
                  src="https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg"
                  alt="Zain Alvi, Senior Advisor at GlobiSync"
                  className="w-full aspect-[4/5] object-cover object-center grayscale-[10%]"
                />
                <div className="absolute -bottom-3 -right-3 bg-[#D4AF37] text-[#0A192F] px-5 py-2 text-[10px] uppercase tracking-[0.22em] font-bold">
                  Senior Advisor
                </div>
              </div>
              <div className="mt-10">
                <h3 className="font-serif text-3xl md:text-4xl text-[#0A192F] tracking-tight leading-[1.05]">
                  Zain Alvi
                </h3>
                <p className="mt-2 text-[#333333] text-xs uppercase tracking-[0.2em]">
                  Senior Advisor · India &amp; Emerging Markets
                </p>
                <Quote className="h-6 w-6 text-[#D4AF37] mt-6" />
                <p className="mt-3 text-[#1A1A1A] text-[17px] leading-relaxed font-serif italic">
                  &ldquo;Real expansion isn&apos;t just about entering new markets — it&apos;s about
                  building the right foundations to grow and sustain in them.&rdquo;
                </p>
                <p className="mt-6 text-[#333333] text-[15px] leading-relaxed">
                  With over 25 years of experience scaling brands across Asia, the Middle East, Africa
                  and Europe, Zain has built and grown businesses across B2C, B2B, D2C, ecommerce,
                  retail and SaaS. From heading international business at Shaze Luxury Retail to
                  driving expansion across 40 countries at Aptech, he brings both strategic depth and
                  on-the-ground execution. Based in Mumbai, he leads GlobiSync&apos;s India and
                  emerging markets practice.
                </p>
              </div>
            </article>
          </div>

          {/* Founder note */}
          <p className="mt-16 max-w-3xl text-[#6B7280] text-[15px] leading-relaxed italic border-l-2 border-[#D4AF37] pl-6">
            GlobiSync was founded by <span className="text-[#0A192F] not-italic font-semibold">Shweta Chauhan</span> with
            a belief that ambitious brands deserve access to senior, experienced guidance. The advisory
            team she has built reflects exactly that.
          </p>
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
