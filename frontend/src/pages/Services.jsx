import { Link } from "react-router-dom";
import {
  Globe2,
  Briefcase,
  ShoppingBag,
  ArrowUpRight,
  Building2,
  Plane,
  Warehouse,
  LineChart,
  ChevronRight,
} from "lucide-react";
import SectionHeading from "@/components/site/SectionHeading";

const services = [
  {
    icon: Globe2,
    name: "International Market Entry",
    summary:
      "Country selection, regulatory readiness, channel sequencing, partner mapping and a 90-day execution roadmap.",
    points: ["Country prioritisation matrix", "Compliance & regulatory readiness", "Local partner identification", "Go-to-market sequencing"],
  },
  {
    icon: Briefcase,
    name: "Cross-Border Commerce Consulting",
    summary: "Pricing architecture, tax & duty modelling, logistics design and brand positioning for new markets.",
    points: ["Landed cost & pricing models", "VAT, GST & import duty mapping", "Brand & narrative localisation", "Catalogue and translation strategy"],
  },
  {
    icon: ShoppingBag,
    name: "Marketplace Expansion",
    summary: "Operations across Amazon, eBay, Etsy, TikTok Shop, Shopify, Flipkart, Noon and regional marketplaces.",
    points: ["Account setup & gating support", "Listing & content optimisation", "Performance media & promotions", "Operational audits and growth plans"],
  },
  {
    icon: Building2,
    name: "UK Expansion for International Brands",
    summary: "Helping Asian, African and emerging-market brands enter and scale in the United Kingdom.",
    points: ["UK company setup advisory", "Marketplace UK launches", "UK fulfillment placement", "Buyer & distributor introductions"],
  },
  {
    icon: Plane,
    name: "Asian Expansion for UK Brands",
    summary: "Programs for UK consumer brands expanding into India and emerging Asia with operational support.",
    points: ["India market entry roadmap", "Channel partner sourcing", "Marketplace India operations", "On-ground fulfillment in India"],
  },
  {
    icon: Warehouse,
    name: "Fulfillment & Warehousing Solutions",
    summary:
      "Access to fulfillment and warehousing capacity in the UK and India — without building local infrastructure.",
    points: ["Inventory storage and management", "Order dispatch & marketplace prep", "Returns & reverse logistics", "Inventory visibility reporting"],
  },
  {
    icon: LineChart,
    name: "Strategic Growth Advisory",
    summary: "Board-style quarterly advisory for founders scaling internationally across multiple markets.",
    points: ["Quarterly strategy reviews", "KPI & operating cadence design", "Market-mix rebalancing", "Capital efficiency & unit economics"],
  },
];

const Services = () => {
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
          <div className="overline mb-6 !text-[#D4AF37]">Services</div>
          <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl tracking-tight max-w-4xl leading-[1.02]">
            An operating system for international expansion.
          </h1>
          <p className="mt-8 text-white/75 text-lg max-w-2xl leading-relaxed">
            Seven integrated practices that take brands from market diagnosis through to ongoing
            international operations.
          </p>
        </div>
      </section>

      {/* Services grid */}
      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-gray-200">
            {services.map((s, i) => {
              const Icon = s.icon;
              return (
                <article
                  key={s.name}
                  data-testid={`service-card-${i}`}
                  className="group bg-white p-10 md:p-12 hover:bg-[#0A192F] transition-colors duration-300"
                >
                  <div className="flex items-center justify-between">
                    <div className="overline text-[#D4AF37]">0{i + 1}</div>
                    <Icon className="h-7 w-7 text-[#D4AF37] transition-transform group-hover:-translate-y-1" />
                  </div>
                  <h2 className="mt-8 font-serif text-2xl md:text-3xl text-[#0A192F] group-hover:text-white tracking-tight leading-tight">
                    {s.name}
                  </h2>
                  <p className="mt-4 text-[#333333] group-hover:text-white/75 text-[15px] leading-relaxed">
                    {s.summary}
                  </p>
                  <ul className="mt-8 space-y-3">
                    {s.points.map((p) => (
                      <li
                        key={p}
                        className="flex items-start gap-3 text-sm text-[#1A1A1A] group-hover:text-white/85"
                      >
                        <ChevronRight className="h-4 w-4 text-[#D4AF37] mt-0.5 flex-shrink-0" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Engagement model */}
      <section className="bg-[#F8F9FA] py-24 md:py-32 border-y border-gray-200">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-20">
          <SectionHeading
            overline="Engagement Model"
            title="How a typical engagement unfolds."
          />
          <div className="mt-16 grid grid-cols-1 md:grid-cols-4 gap-px bg-gray-200">
            {[
              ["01", "Diagnostic", "A focused discovery sprint to assess readiness, opportunity and risk."],
              ["02", "Strategy", "A written strategic plan with markets, channels, pricing and sequencing."],
              ["03", "Activation", "Marketplace launches, fulfillment integration and partner onboarding."],
              ["04", "Operate & Scale", "Quarterly advisory and operating cadence to compound results."],
            ].map(([n, t, d]) => (
              <div key={n} className="bg-white p-8 md:p-10">
                <div className="font-serif text-4xl text-[#D4AF37]">{n}</div>
                <h3 className="mt-6 font-serif text-xl text-[#0A192F] tracking-tight">{t}</h3>
                <p className="mt-3 text-[#333333] text-[15px] leading-relaxed">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#0A192F] py-24 md:py-28 text-white">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-20 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <h2 className="font-serif text-3xl md:text-4xl tracking-tight max-w-2xl leading-tight">
            Tell us what you&apos;re trying to build internationally.
          </h2>
          <Link
            to="/contact"
            className="btn-shine inline-flex items-center gap-2 bg-[#D4AF37] text-[#0A192F] px-8 py-4 text-sm font-semibold tracking-wide hover:bg-[#E5C158] transition-colors"
          >
            Book a Consultation <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Services;
