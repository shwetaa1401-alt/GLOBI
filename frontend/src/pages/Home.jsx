import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  ChevronRight,
  Quote,
  Globe2,
  Warehouse,
  ShoppingBag,
  Compass,
  Building2,
  Briefcase,
  Plane,
  ArrowRight,
  Users,
} from "lucide-react";
import { HERO } from "@/lib/testIds";
import SectionHeading from "@/components/site/SectionHeading";

const stats = [
  { value: "2", label: "Infrastructure Hubs · UK & India" },
  { value: "8+", label: "Marketplaces Covered" },
  { value: "10+", label: "Years Cross-Border Commerce" },
  { value: "5+", label: "Markets We Operate Across" },
];

const benefits = [
  {
    icon: Globe2,
    title: "Access New Markets",
    desc: "Enter new countries without establishing local entities, offices or teams.",
  },
  {
    icon: Warehouse,
    title: "Local Infrastructure",
    desc: "Leverage warehousing and fulfillment support in the United Kingdom and India.",
  },
  {
    icon: ShoppingBag,
    title: "Marketplace Expertise",
    desc: "Navigate Amazon, eBay, Etsy, TikTok Shop, Shopify and regional marketplaces with confidence.",
  },
  {
    icon: Compass,
    title: "Strategic Guidance",
    desc: "Work directly with experienced international commerce professionals.",
  },
];

const solutions = [
  {
    n: "01",
    badge: "For International Brands",
    icon: Building2,
    title: "Enter the United Kingdom",
    desc: "Brands from India, the European Union, the United States, Africa and other international markets send inventory to our UK warehouse. We onboard your products, launch and operate your UK marketplace presence end-to-end.",
    to: "/solutions",
    flow: ["Your Brand", "UK Warehouse", "UK Marketplaces", "UK Customers"],
  },
  {
    n: "02",
    badge: "For Businesses Seeking Guidance",
    icon: Briefcase,
    title: "Executive Advisory",
    desc: "Work directly with Sunny Chauhan on marketplace strategy, audits, growth and international expansion planning — without hiring a full-time marketplace manager.",
    to: "/advisory",
    flow: ["Your Team", "Executive Advisor", "Strategy & Execution", "Market Growth"],
  },
  {
    n: "03",
    badge: "For UK Brands",
    icon: Plane,
    title: "Expand into Asia",
    desc: "UK brands enter Asian markets through our India infrastructure. We provide market-entry planning, marketplace introductions, localization, inventory and local fulfillment.",
    to: "/solutions",
    flow: ["UK Brand", "India Warehouse", "Asian Marketplaces", "Asian Customers"],
  },
];

const industries = ["Fashion", "Beauty", "Lifestyle", "Home & Living", "Handmade", "Food & Specialty", "Manufacturing"];

const FlowDiagram = ({ steps, invert = false }) => {
  const textColor = invert ? "text-white" : "text-[#0A192F]";
  const subColor = invert ? "text-white/60" : "text-[#6B7280]";
  const borderColor = invert ? "border-white/20" : "border-gray-300";
  const accent = "text-[#D4AF37]";
  return (
    <div className="grid grid-cols-2 md:grid-cols-7 items-center gap-y-4 md:gap-0">
      {steps.map((s, i) => (
        <>
          <div
            key={s + i}
            className={`col-span-2 md:col-span-1 border ${borderColor} px-4 py-5 text-center font-sans text-xs uppercase tracking-[0.18em] ${textColor} bg-transparent`}
          >
            {s}
          </div>
          {i < steps.length - 1 && (
            <div
              key={`arrow-${i}`}
              className="hidden md:flex col-span-1 items-center justify-center"
            >
              <ArrowRight className={`h-5 w-5 ${accent}`} />
            </div>
          )}
        </>
      ))}
    </div>
  );
};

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
              <div className="overline mb-6 !text-[#D4AF37]">Cross-Border Commerce Platform · United Kingdom</div>
              <h1 className="font-serif text-white text-4xl sm:text-5xl lg:text-7xl leading-[1.02] tracking-tight">
                Helping Brands <span className="italic text-[#D4AF37]">Expand</span><br />
                Beyond Borders.
              </h1>
              <p className="mt-8 text-white/75 text-base md:text-lg leading-relaxed max-w-2xl">
                Market access, local infrastructure, fulfillment and strategic guidance for businesses
                seeking growth across the United Kingdom, Asia and emerging markets.
              </p>
              <div className="mt-10 flex flex-col sm:flex-row gap-3">
                <Link
                  to="/contact"
                  data-testid={HERO.ctaPrimary}
                  className="btn-shine inline-flex items-center justify-center gap-2 bg-[#D4AF37] text-[#0A192F] px-8 py-4 text-sm font-semibold tracking-wide hover:bg-[#E5C158] transition-colors"
                >
                  Book a Strategy Consultation <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/solutions"
                  data-testid={HERO.ctaSecondary}
                  className="inline-flex items-center justify-center gap-2 border border-white/40 text-white px-8 py-4 text-sm font-semibold tracking-wide hover:bg-white hover:text-[#0A192F] transition-colors"
                >
                  Explore Market Access Solutions <ChevronRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-4 reveal">
              <div className="border border-white/15 bg-white/5 backdrop-blur-sm p-8">
                <div className="overline mb-4 !text-white/60">Your Gateway To</div>
                <ul className="space-y-3 text-white/90 text-sm">
                  {["United Kingdom", "India", "European Union", "United States", "Emerging Africa"].map((c) => (
                    <li key={c} className="flex items-center gap-3 border-b border-white/10 pb-3 last:border-0 last:pb-0">
                      <span className="h-1 w-6 bg-[#D4AF37]" /> {c}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="relative border-t border-white/10 bg-[#0A192F] overflow-hidden">
          <div className="flex marquee-track whitespace-nowrap py-5">
            {[...Array(2)].map((_, i) => (
              <div key={i} className="flex items-center gap-12 px-6 text-white/40 text-xs uppercase tracking-[0.3em]">
                {["Amazon", "eBay", "Etsy", "TikTok Shop", "International Shopify Orders", "Walmart", "Flipkart", "Noon", "Marketplaces · UK", "Marketplaces · Asia"].map((b) => (
                  <span key={b + i} className="flex items-center gap-12">
                    {b} <span className="h-1 w-1 rounded-full bg-[#D4AF37]" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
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

      {/* WHY GLOBISYNC */}
      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-20">
          <SectionHeading
            overline="Why GlobiSync"
            title="A complete platform for international market access."
            description="We combine warehousing, marketplace operations, fulfillment and executive guidance into a single relationship — so brands can expand without building their own local presence."
          />
          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-gray-200">
            {benefits.map((b) => {
              const Icon = b.icon;
              return (
                <div key={b.title} className="bg-white p-8 md:p-10 group hover:bg-[#0A192F] transition-colors">
                  <Icon className="h-8 w-8 text-[#D4AF37] mb-6" />
                  <h3 className="font-serif text-xl text-[#0A192F] group-hover:text-white tracking-tight">{b.title}</h3>
                  <p className="mt-3 text-[#333333] group-hover:text-white/70 text-[15px] leading-relaxed">{b.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SOLUTIONS */}
      <section className="bg-[#F8F9FA] py-24 md:py-32 border-y border-gray-200">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-20">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
            <SectionHeading
              overline="Solutions"
              title="Three pathways for international growth."
              description="Whether you are entering the UK, scaling across Asia or seeking executive marketplace guidance — we have a defined model for each."
            />
            <Link to="/solutions" className="inline-flex items-center gap-2 text-[#0A192F] text-sm font-semibold hover:gap-3 transition-all">
              All Solutions <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-px bg-gray-200">
            {solutions.map((s) => {
              const Icon = s.icon;
              return (
                <Link
                  key={s.n}
                  to={s.to}
                  data-testid={`home-solution-${s.n}`}
                  className="group bg-white p-10 hover:bg-[#0A192F] transition-colors duration-300 flex flex-col"
                >
                  <div className="flex items-center justify-between">
                    <div className="overline text-[#D4AF37]">{s.n}</div>
                    <Icon className="h-7 w-7 text-[#D4AF37] transition-transform group-hover:-translate-y-1" />
                  </div>
                  <div className="overline mt-8 !text-[#6B7280] group-hover:!text-white/50 !tracking-[0.18em]">{s.badge}</div>
                  <h3 className="mt-2 font-serif text-2xl md:text-3xl text-[#0A192F] group-hover:text-white tracking-tight leading-tight">
                    {s.title}
                  </h3>
                  <p className="mt-4 text-[#333333] group-hover:text-white/75 text-[15px] leading-relaxed flex-1">
                    {s.desc}
                  </p>
                  <div className="mt-8 inline-flex items-center gap-2 text-[#0A192F] group-hover:text-[#D4AF37] text-sm font-semibold">
                    Learn more <ArrowUpRight className="h-4 w-4" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* MARKET ACCESS MODEL */}
      <section className="relative bg-[#0A192F] py-24 md:py-32 text-white overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1562504208-03d85cc8c23e?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjY2NzN8MHwxfHNlYXJjaHwyfHx3b3JsZCUyMG1hcCUyMGFic3RyYWN0JTIwbGluZXN8ZW58MHx8fHwxNzgwMzkwMjYwfDA&ixlib=rb-4.1.0&q=85"
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-15"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#0A192F]/95 to-[#112240]/95" />
        <div className="relative mx-auto max-w-[1440px] px-6 md:px-12 lg:px-20">
          <SectionHeading
            invert
            overline="Market Access Model"
            title="How a brand reaches a new market through GlobiSync."
            description="A single integrated flow — from your inventory to local customers — without the cost or complexity of building your own infrastructure overseas."
          />

          <div className="mt-16 space-y-12">
            {/* Inbound UK */}
            <div className="border border-white/15 p-8 md:p-12">
              <div className="flex flex-wrap items-center gap-3 mb-8">
                <span className="overline !text-[#D4AF37]">Inbound · UK</span>
                <span className="h-px w-12 bg-[#D4AF37]" />
                <span className="text-white/70 text-sm">International brands entering the United Kingdom</span>
              </div>
              <FlowDiagram steps={["Your Brand", "UK Warehouse", "UK Marketplaces", "UK Customers"]} invert />
            </div>

            {/* Outbound Asia */}
            <div className="border border-white/15 p-8 md:p-12">
              <div className="flex flex-wrap items-center gap-3 mb-8">
                <span className="overline !text-[#D4AF37]">Outbound · Asia</span>
                <span className="h-px w-12 bg-[#D4AF37]" />
                <span className="text-white/70 text-sm">UK brands expanding into India and emerging Asia</span>
              </div>
              <FlowDiagram steps={["UK Brand", "India Warehouse", "Asian Marketplaces", "Asian Customers"]} invert />
            </div>
          </div>
        </div>
      </section>

      {/* FOUNDER */}
      <section className="bg-[#F8F9FA] py-24 md:py-32 border-y border-gray-200">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <div className="relative">
              <img
                src="https://customer-assets.emergentagent.com/job_market-expansion-hub-2/artifacts/4aj1wr6v_Sunny.jpg"
                alt="Sunny C, Founder of GlobiSync"
                className="w-full aspect-[4/5] object-cover object-center"
              />
              <div className="absolute -bottom-4 -right-4 bg-[#D4AF37] text-[#0A192F] px-6 py-3 text-xs uppercase tracking-[0.22em] font-bold">
                Founder &amp; Principal Advisor
              </div>
            </div>
          </div>
          <div className="lg:col-span-7 lg:pl-8">
            <div className="overline mb-4">Leadership</div>
            <h2 className="font-serif text-3xl md:text-5xl text-[#0A192F] tracking-tight leading-[1.08]">
              Sunny C
            </h2>
            <p className="mt-2 text-[#333333] text-sm uppercase tracking-[0.18em]">MBA · United Kingdom</p>

            <Quote className="h-7 w-7 text-[#D4AF37] mt-8" />
            <p className="mt-4 text-[#1A1A1A] text-lg md:text-xl leading-relaxed font-serif italic">
              &ldquo;International growth is not a marketing decision — it is an infrastructure decision.
              We give brands the warehouse, the marketplace and the guidance to operate abroad as if
              they were local.&rdquo;
            </p>
            <p className="mt-8 text-[#333333] text-[15px] leading-relaxed max-w-xl">
              UK-based with Indian heritage, Sunny brings over a decade of experience across
              international marketplaces and cross-border commerce. He works directly with businesses
              navigating market entry and expansion across the UK and Asia.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/advisory"
                className="inline-flex items-center gap-2 bg-[#0A192F] text-white px-6 py-3 text-sm font-semibold tracking-wide hover:bg-[#112240] transition-colors"
              >
                <Users className="h-4 w-4" /> Work With Sunny
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-[#0A192F] text-sm font-semibold tracking-wide hover:gap-3 transition-all px-2 py-3"
              >
                Read the full story <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* INDUSTRIES STRIP */}
      <section className="py-24 md:py-28">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <SectionHeading
              overline="Industries"
              title="Where we have deep operating ground."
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
              Ready to access a new market?<br />
              Let&apos;s structure your entry.
            </h2>
          </div>
          <div className="lg:col-span-4 flex flex-col gap-3">
            <Link
              to="/contact"
              className="btn-shine inline-flex items-center justify-center gap-2 bg-[#D4AF37] text-[#0A192F] px-8 py-5 text-sm font-semibold tracking-wide hover:bg-[#E5C158] transition-colors"
            >
              Book a Strategy Consultation <ArrowUpRight className="h-4 w-4" />
            </Link>
            <a
              href="mailto:growth@globisync.com"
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
