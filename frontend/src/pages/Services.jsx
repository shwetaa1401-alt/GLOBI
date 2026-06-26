import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  ArrowRight,
  ChevronRight,
  Building2,
  Briefcase,
  Plane,
  Package,
  ShoppingBag,
  Warehouse,
  ClipboardCheck,
  Globe2,
  Users,
  LineChart,
} from "lucide-react";
import SectionHeading from "@/components/site/SectionHeading";

const FlowDiagram = ({ steps }) => (
  <div className="grid grid-cols-2 md:grid-cols-7 items-center gap-y-4 md:gap-0">
    {steps.map((s, i) => (
      <>
        <div
          key={s + i}
          className="col-span-2 md:col-span-1 border border-gray-300 px-4 py-5 text-center font-sans text-xs uppercase tracking-[0.18em] text-[#0A192F] bg-white"
        >
          {s}
        </div>
        {i < steps.length - 1 && (
          <div key={`a-${i}`} className="hidden md:flex col-span-1 items-center justify-center">
            <ArrowRight className="h-5 w-5 text-[#D4AF37]" />
          </div>
        )}
      </>
    ))}
  </div>
);

const ukServices = [
  { icon: Warehouse, t: "UK Warehouse Storage", d: "Inventory storage in our UK fulfillment hub, ready for marketplace dispatch." },
  { icon: ClipboardCheck, t: "Product Onboarding", d: "Catalogue preparation, compliance checks and marketplace listing creation." },
  { icon: ShoppingBag, t: "Marketplace Operations", d: "Launch and ongoing operations across UK Amazon, eBay, Etsy, TikTok Shop and Shopify." },
  { icon: Package, t: "Order Fulfillment", d: "Pick, pack, dispatch and customer order management for UK consumers." },
];

const asiaServices = [
  { icon: Globe2, t: "Market-Entry Planning", d: "Country prioritisation, regulatory and channel readiness for India and emerging Asia." },
  { icon: Users, t: "Marketplace Introductions", d: "Onboarding to Indian and Asian marketplaces with the right local partners." },
  { icon: ClipboardCheck, t: "Localization Support", d: "Listing, content and pricing localized for South and Southeast Asian buyers." },
  { icon: Warehouse, t: "India Warehouse Support", d: "Local inventory holding, dispatch and reverse logistics across India." },
];

const advisoryServices = [
  "Marketplace strategy",
  "Marketplace audits",
  "Growth consulting",
  "Marketplace optimization",
  "International expansion planning",
  "Executive advisory",
];

const Solutions = () => {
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
          <div className="overline mb-6 !text-[#D4AF37]">Solutions</div>
          <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl tracking-tight max-w-4xl leading-[1.02]">
            Three integrated pathways for international growth.
          </h1>
          <p className="mt-8 text-white/75 text-lg max-w-2xl leading-relaxed">
            Whether you are entering the UK, scaling into Asia or working directly with our founder on
            marketplace strategy — we provide a defined operating model for each.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href="#enter-uk" className="inline-flex items-center gap-2 border border-white/40 text-white px-5 py-3 text-xs uppercase tracking-[0.18em] font-semibold hover:bg-white hover:text-[#0A192F] transition-colors">01 · Enter the UK</a>
            <a href="#advisory" className="inline-flex items-center gap-2 border border-white/40 text-white px-5 py-3 text-xs uppercase tracking-[0.18em] font-semibold hover:bg-white hover:text-[#0A192F] transition-colors">02 · Advisory</a>
            <a href="#expand-asia" className="inline-flex items-center gap-2 border border-white/40 text-white px-5 py-3 text-xs uppercase tracking-[0.18em] font-semibold hover:bg-white hover:text-[#0A192F] transition-colors">03 · Expand into Asia</a>
          </div>
        </div>
      </section>

      {/* SOLUTION 1: ENTER THE UK */}
      <section id="enter-uk" className="py-24 md:py-32 scroll-mt-24">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
            <div className="lg:col-span-7">
              <div className="overline mb-4">Solution 01 · For International Brands</div>
              <h2 className="font-serif text-3xl md:text-5xl text-[#0A192F] tracking-tight leading-[1.05]">
                Enter the <span className="italic text-[#D4AF37]">United Kingdom</span>.
              </h2>
              <p className="mt-6 text-[#333333] text-lg leading-relaxed max-w-2xl">
                Brands from India, the European Union, the United States, Canada, Africa and other international
                markets send inventory to our UK warehouse. We onboard your catalogue, create marketplace
                listings, run UK operations and manage customer orders — so your brand can reach UK
                consumers without setting up its own UK presence.
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="border border-[#0A192F] p-8 bg-[#F8F9FA]">
                <div className="overline mb-3">The Result</div>
                <p className="font-serif text-xl text-[#0A192F] leading-snug">
                  Your brand sells in the UK as if it were local — without UK incorporation, staffing or warehousing.
                </p>
              </div>
            </div>
          </div>

          {/* Flow */}
          <div className="mt-16 border border-gray-200 p-8 md:p-12 bg-white">
            <div className="overline mb-6">The Flow</div>
            <FlowDiagram steps={["Your Brand", "UK Warehouse", "UK Marketplaces", "UK Customers"]} />
          </div>

          {/* Capabilities */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-gray-200">
            {ukServices.map((s) => {
              const Icon = s.icon;
              return (
                <div key={s.t} className="bg-white p-8 group hover:bg-[#0A192F] transition-colors">
                  <Icon className="h-7 w-7 text-[#D4AF37] mb-6" />
                  <h3 className="font-serif text-lg text-[#0A192F] group-hover:text-white tracking-tight">{s.t}</h3>
                  <p className="mt-3 text-[#333333] group-hover:text-white/70 text-[14px] leading-relaxed">{s.d}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SOLUTION 2: ADVISORY */}
      <section id="advisory" className="bg-[#F8F9FA] py-24 md:py-32 border-y border-gray-200 scroll-mt-24">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
            <div className="lg:col-span-7">
              <div className="overline mb-4">Solution 02 · For Businesses Seeking Guidance</div>
              <h2 className="font-serif text-3xl md:text-5xl text-[#0A192F] tracking-tight leading-[1.05]">
                Executive <span className="italic text-[#D4AF37]">Advisory</span>.
              </h2>
              <p className="mt-6 text-[#333333] text-lg leading-relaxed max-w-2xl">
                Many businesses don&apos;t need a full-time marketplace manager — they need a senior
                operator they can think with. Work directly with Sunny Chauhan on strategy, audits,
                growth and international expansion planning.
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="border border-[#D4AF37] bg-white p-8">
                <Briefcase className="h-7 w-7 text-[#D4AF37] mb-4" />
                <p className="font-serif text-xl text-[#0A192F] leading-snug">
                  Get experienced guidance without hiring a full-time marketplace manager.
                </p>
                <Link
                  to="/advisory"
                  className="mt-6 inline-flex items-center gap-2 text-[#0A192F] text-sm font-semibold hover:gap-3 transition-all"
                >
                  Explore Advisory <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-gray-200">
            {advisoryServices.map((s, i) => (
              <div key={s} className="bg-white p-8 flex items-start gap-4 hover:bg-[#0A192F] group transition-colors">
                <div className="font-serif text-2xl text-[#D4AF37] leading-none mt-1">0{i + 1}</div>
                <h3 className="font-serif text-lg text-[#0A192F] group-hover:text-white tracking-tight">{s}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SOLUTION 3: EXPAND INTO ASIA */}
      <section id="expand-asia" className="py-24 md:py-32 scroll-mt-24">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
            <div className="lg:col-span-7">
              <div className="overline mb-4">Solution 03 · For UK Brands</div>
              <h2 className="font-serif text-3xl md:text-5xl text-[#0A192F] tracking-tight leading-[1.05]">
                Expand into <span className="italic text-[#D4AF37]">Asia</span>.
              </h2>
              <p className="mt-6 text-[#333333] text-lg leading-relaxed max-w-2xl">
                We help UK brands enter Asian markets — beginning with India — through market-entry
                planning, marketplace introductions, localization, inventory placement and local
                fulfillment via our India infrastructure.
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="border border-[#0A192F] p-8 bg-[#F8F9FA]">
                <div className="overline mb-3">The Result</div>
                <p className="font-serif text-xl text-[#0A192F] leading-snug">
                  Your UK brand reaches Indian and Asian buyers locally — no Indian entity, no overseas team.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-16 border border-gray-200 p-8 md:p-12 bg-white">
            <div className="overline mb-6">The Flow</div>
            <FlowDiagram steps={["UK Brand", "India Warehouse", "Asian Marketplaces", "Asian Customers"]} />
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-gray-200">
            {asiaServices.map((s) => {
              const Icon = s.icon;
              return (
                <div key={s.t} className="bg-white p-8 group hover:bg-[#0A192F] transition-colors">
                  <Icon className="h-7 w-7 text-[#D4AF37] mb-6" />
                  <h3 className="font-serif text-lg text-[#0A192F] group-hover:text-white tracking-tight">{s.t}</h3>
                  <p className="mt-3 text-[#333333] group-hover:text-white/70 text-[14px] leading-relaxed">{s.d}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ENGAGEMENT MODEL */}
      <section className="bg-[#0A192F] py-24 md:py-32 text-white">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-20">
          <SectionHeading
            invert
            overline="Engagement Model"
            title="How a typical engagement unfolds."
          />
          <div className="mt-16 grid grid-cols-1 md:grid-cols-4 gap-px bg-white/10">
            {[
              ["01", "Diagnostic", "We assess readiness, target markets and the right solution path."],
              ["02", "Plan", "A written plan covering channels, pricing, inventory and timelines."],
              ["03", "Activate", "Warehouse onboarding, marketplace launches and partner setup."],
              ["04", "Operate", "Daily operations, customer handling and quarterly growth reviews."],
            ].map(([n, t, d]) => (
              <div key={n} className="bg-[#0A192F] p-8 md:p-10">
                <div className="font-serif text-4xl text-[#D4AF37]">{n}</div>
                <h3 className="mt-6 font-serif text-xl text-white tracking-tight">{t}</h3>
                <p className="mt-3 text-white/70 text-[15px] leading-relaxed">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 md:py-28">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-20 flex flex-col md:flex-row items-start md:items-center justify-between gap-8 border border-gray-200 p-10 md:p-14">
          <div>
            <div className="overline mb-3">Next Step</div>
            <h2 className="font-serif text-3xl md:text-4xl text-[#0A192F] tracking-tight max-w-2xl leading-tight">
              Tell us which market you&apos;re trying to reach.
            </h2>
          </div>
          <Link
            to="/contact"
            className="btn-shine inline-flex items-center gap-2 bg-[#0A192F] text-white px-8 py-4 text-sm font-semibold tracking-wide hover:bg-[#112240] transition-colors"
          >
            Book a Strategy Consultation <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Solutions;
