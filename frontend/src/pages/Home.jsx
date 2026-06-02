import { Link } from "react-router-dom";
import { ArrowUpRight, Globe2, Briefcase, ShoppingBag, Warehouse, TrendingUp, MapPin, Quote, ChevronRight } from "lucide-react";
import { HERO } from "@/lib/testIds";
import SectionHeading from "@/components/site/SectionHeading";

const stats = [
  { value: "20+", label: "Markets Served" },
  { value: "50+", label: "Brands Advised" },
  { value: "2", label: "Fulfillment Hubs" },
  { value: "8+", label: "Years International Commerce" },
];

const corridors = [
  { from: "United Kingdom", to: "India", note: "UK brands entering South Asia" },
  { from: "India", to: "United Kingdom", note: "Asian brands entering the UK" },
  { from: "Vietnam · Thailand", to: "Europe", note: "Manufacturer-led export programs" },
  { from: "Pakistan · Bangladesh", to: "Marketplaces", note: "Artisan and textile exporters" },
];

const services = [
  { icon: Globe2, title: "International Market Entry", desc: "Country selection, regulatory readiness, channel sequencing." },
  { icon: Briefcase, title: "Cross-Border Strategy", desc: "Pricing, tax, logistics and brand positioning for new markets." },
  { icon: ShoppingBag, title: "Marketplace Expansion", desc: "Amazon, eBay, Etsy, TikTok Shop, Shopify operations." },
  { icon: Warehouse, title: "Fulfillment & Warehousing", desc: "UK and India inventory, dispatch and marketplace prep." },
  { icon: TrendingUp, title: "Growth Advisory", desc: "Quarterly board-style guidance for international scaling." },
  { icon: MapPin, title: "UK & Asia Programs", desc: "Two-way corridor support across UK, India and emerging Asia." },
];

const industries = ["Fashion", "Beauty", "Home & Living", "Consumer Goods", "Handmade", "Lifestyle", "Manufacturing"];

const Home = () => {
  return (
    <div className="bg-white">
      {/* HERO */}
      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <img
            src="https://images.pexels.com/photos/940308/pexels-photo-940308.jpeg"
            alt="London architecture"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-[#0A192F]/85" />
          <div className="absolute inset-0 bg-gradient-to-br from-[#0A192F]/95 via-[#0A192F]/80 to-[#0A192F]/60" />
        </div>

        <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-20 pt-24 pb-32 md:pt-32 md:pb-40">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
            <div className="lg:col-span-8 reveal">
              <div className="overline mb-6 !text-[#D4AF37]">International Commerce Consultancy · United Kingdom</div>
              <h1 className="font-serif text-white text-4xl sm:text-5xl lg:text-7xl leading-[1.02] tracking-tight">
                Helping Brands <span className="italic text-[#D4AF37]">Expand</span><br />
                Beyond Borders.
              </h1>
              <p className="mt-8 text-white/75 text-base md:text-lg leading-relaxed max-w-2xl">
                International commerce, market entry and growth consulting for businesses seeking opportunities
                across the United Kingdom, Asia and emerging markets.
              </p>
              <div className="mt-10 flex flex-col sm:flex-row gap-3">
                <Link
                  to="/contact"
                  data-testid={HERO.ctaPrimary}
                  className="btn-shine inline-flex items-center justify-center gap-2 bg-[#D4AF37] text-[#0A192F] px-8 py-4 text-sm font-semibold tracking-wide hover:bg-[#E5C158] transition-colors"
                >
                  Book a Consultation <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/services"
                  data-testid={HERO.ctaSecondary}
                  className="inline-flex items-center justify-center gap-2 border border-white/40 text-white px-8 py-4 text-sm font-semibold tracking-wide hover:bg-white hover:text-[#0A192F] transition-colors"
                >
                  Explore Services <ChevronRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-4 reveal">
              <div className="border border-white/15 bg-white/5 backdrop-blur-sm p-8">
                <div className="overline mb-4 !text-white/60">Operating Across</div>
                <ul className="space-y-3 text-white/90 text-sm">
                  {["United Kingdom", "India", "Pakistan & Bangladesh", "Vietnam & Thailand", "Emerging Africa"].map((c) => (
                    <li key={c} className="flex items-center gap-3 border-b border-white/10 pb-3 last:border-0 last:pb-0">
                      <span className="h-1 w-6 bg-[#D4AF37]" /> {c}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Marquee strip */}
        <div className="relative border-t border-white/10 bg-[#0A192F] overflow-hidden">
          <div className="flex marquee-track whitespace-nowrap py-5">
            {[...Array(2)].map((_, i) => (
              <div key={i} className="flex items-center gap-12 px-6 text-white/40 text-xs uppercase tracking-[0.3em]">
                {["Amazon", "eBay", "Etsy", "TikTok Shop", "Shopify", "Walmart", "Flipkart", "Noon", "Marketplaces · UK", "Marketplaces · Asia"].map((b) => (
                  <span key={b + i} className="flex items-center gap-12">
                    {b} <span className="h-1 w-1 rounded-full bg-[#D4AF37]" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STATS - GRID BORDERS */}
      <section className="border-b border-gray-200">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-20 py-20">
          <div className="grid grid-cols-2 md:grid-cols-4">
            {stats.map((s, i) => (
              <div
                key={s.label}
                className={`p-8 md:p-10 ${i < 3 ? "md:border-r border-gray-200" : ""} ${i < 2 ? "border-r border-gray-200 md:border-r" : ""} ${i < 2 ? "border-b md:border-b-0 border-gray-200" : ""}`}
              >
                <div className="font-serif text-5xl md:text-6xl text-[#0A192F] tracking-tight">{s.value}</div>
                <div className="mt-4 text-sm uppercase tracking-[0.18em] text-[#333333]">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHO WE ARE */}
      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-20 grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          <div className="lg:col-span-5">
            <SectionHeading
              overline="Who We Are"
              title="A boutique consultancy for international commerce."
              description="We advise founders and operators on how to enter, scale and operate across borders — combining the rigour of management consulting with hands-on marketplace and fulfillment execution."
            />
            <Link
              to="/about"
              className="mt-10 inline-flex items-center gap-2 text-[#0A192F] text-sm font-semibold tracking-wide hover:gap-3 transition-all"
            >
              About GlobiSync <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2">
            {[
              { k: "Strategy", v: "Market selection, positioning, channel architecture and entry sequencing tailored to each brand." },
              { k: "Operations", v: "Hands-on fulfillment, marketplace operations and partner management in the UK and India." },
              { k: "Perspective", v: "Lived experience of both Western and Asian commerce environments — bridging the cultural gap." },
              { k: "Authority", v: "Led by a UK MBA founder with years of international e-commerce and trade execution." },
            ].map((b, i) => (
              <div
                key={b.k}
                className={`p-8 border-b border-gray-200 ${i % 2 === 0 ? "sm:border-r" : ""} ${i < 2 ? "sm:border-b" : ""}`}
              >
                <div className="overline mb-3">{b.k}</div>
                <p className="text-[#333333] leading-relaxed text-[15px]">{b.v}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CORRIDORS - WORLD MAP */}
      <section className="relative bg-[#0A192F] py-24 md:py-32 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1562504208-03d85cc8c23e?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjY2NzN8MHwxfHNlYXJjaHwyfHx3b3JsZCUyMG1hcCUyMGFic3RyYWN0JTIwbGluZXN8ZW58MHx8fHwxNzgwMzkwMjYwfDA&ixlib=rb-4.1.0&q=85"
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-15"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#0A192F]/95 to-[#112240]/95" />
        <div className="relative mx-auto max-w-[1440px] px-6 md:px-12 lg:px-20">
          <SectionHeading
            invert
            overline="Trade Corridors"
            title="Two-way bridges between East and West."
            description="Most of our work runs along corridors that move brands, products and capabilities between the UK, India and emerging Asian markets."
          />
          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-px bg-white/10">
            {corridors.map((c) => (
              <div key={c.from + c.to} className="bg-[#0A192F] p-8 md:p-10">
                <div className="flex items-center gap-3 text-[#D4AF37] text-xs uppercase tracking-[0.22em] font-bold">
                  <span>{c.from}</span>
                  <span className="h-px w-8 bg-[#D4AF37]" />
                  <span className="text-white">{c.to}</span>
                </div>
                <p className="mt-4 text-white/75 text-base leading-relaxed">{c.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES PREVIEW */}
      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-20">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
            <SectionHeading
              overline="Services"
              title="A complete operating system for international expansion."
            />
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-[#0A192F] text-sm font-semibold tracking-wide hover:gap-3 transition-all"
            >
              All Services <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Tetris Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-gray-200">
            {services.map((s, i) => {
              const Icon = s.icon;
              return (
                <div
                  key={s.title}
                  className={`group bg-white p-8 md:p-10 hover:bg-[#0A192F] transition-colors duration-300 ${
                    i === 0 ? "md:row-span-2 md:col-span-1" : ""
                  } ${i === 0 ? "min-h-[360px]" : "min-h-[240px]"}`}
                >
                  <Icon className="h-7 w-7 text-[#D4AF37] mb-6 transition-transform group-hover:-translate-y-1" />
                  <h3 className="font-serif text-xl md:text-2xl text-[#0A192F] group-hover:text-white tracking-tight">
                    {s.title}
                  </h3>
                  <p className="mt-3 text-[#333333] group-hover:text-white/70 text-[15px] leading-relaxed">
                    {s.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FOUNDER */}
      <section className="bg-[#F8F9FA] py-24 md:py-32 border-y border-gray-200">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/20374423/pexels-photo-20374423.jpeg"
                alt="Sunny Chauhan, Founder of GlobiSync"
                className="w-full aspect-[4/5] object-cover grayscale-[20%]"
              />
              <div className="absolute -bottom-4 -right-4 bg-[#D4AF37] text-[#0A192F] px-6 py-3 text-xs uppercase tracking-[0.22em] font-bold">
                Founder & Principal Consultant
              </div>
            </div>
          </div>
          <div className="lg:col-span-7 lg:pl-8">
            <div className="overline mb-4">Leadership</div>
            <h2 className="font-serif text-3xl md:text-5xl text-[#0A192F] tracking-tight leading-[1.08]">
              Sunny Chauhan
            </h2>
            <p className="mt-2 text-[#333333] text-sm uppercase tracking-[0.18em]">MBA · United Kingdom</p>

            <Quote className="h-7 w-7 text-[#D4AF37] mt-8" />
            <p className="mt-4 text-[#1A1A1A] text-lg md:text-xl leading-relaxed font-serif italic">
              “Real expansion is rarely a transaction. It is a series of disciplined,
              well-sequenced moves — across culture, channel and capital.”
            </p>
            <p className="mt-8 text-[#333333] text-[15px] leading-relaxed max-w-xl">
              Sunny brings a decade of international e-commerce, marketplace and trade experience across
              the United Kingdom and Asia. He partners with brands, manufacturers and exporters to
              navigate cross-border commerce with strategic clarity and operational depth.
            </p>
            <Link
              to="/about"
              className="mt-10 inline-flex items-center gap-2 text-[#0A192F] text-sm font-semibold tracking-wide hover:gap-3 transition-all"
            >
              Read the full story <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* INDUSTRIES STRIP */}
      <section className="py-24 md:py-28">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <SectionHeading
              overline="Industries"
              title="Categories where we have deep operating ground."
            />
            <Link to="/industries" className="inline-flex items-center gap-2 text-[#0A192F] text-sm font-semibold hover:gap-3 transition-all">
              View Industries <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="flex flex-wrap gap-px bg-gray-200">
            {industries.map((i) => (
              <div
                key={i}
                className="bg-white px-8 py-6 font-serif text-xl md:text-2xl text-[#0A192F] hover:bg-[#0A192F] hover:text-[#D4AF37] transition-colors flex-1 min-w-[180px] text-center"
              >
                {i}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA STRIP */}
      <section className="relative bg-[#0A192F] py-24 md:py-32 overflow-hidden">
        <img
          src="https://images.pexels.com/photos/262353/pexels-photo-262353.jpeg"
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A192F] via-[#0A192F]/85 to-[#0A192F]/40" />
        <div className="relative mx-auto max-w-[1440px] px-6 md:px-12 lg:px-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8">
            <div className="overline mb-6 !text-[#D4AF37]">Begin the Engagement</div>
            <h2 className="font-serif text-white text-3xl md:text-5xl leading-[1.08] tracking-tight max-w-2xl">
              Planning your next international move?<br />
              Let&apos;s structure it properly.
            </h2>
          </div>
          <div className="lg:col-span-4 flex flex-col gap-3">
            <Link
              to="/contact"
              className="btn-shine inline-flex items-center justify-center gap-2 bg-[#D4AF37] text-[#0A192F] px-8 py-5 text-sm font-semibold tracking-wide hover:bg-[#E5C158] transition-colors"
            >
              Book a Consultation <ArrowUpRight className="h-4 w-4" />
            </Link>
            <a
              href="mailto:hello@globisync.co.uk"
              className="inline-flex items-center justify-center gap-2 border border-white/40 text-white px-8 py-5 text-sm font-semibold tracking-wide hover:bg-white hover:text-[#0A192F] transition-colors"
            >
              Email the Team
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
