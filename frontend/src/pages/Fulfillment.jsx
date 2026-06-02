import { Link } from "react-router-dom";
import { ArrowUpRight, Package, Truck, Boxes, ClipboardCheck, Recycle, MapPin } from "lucide-react";
import SectionHeading from "@/components/site/SectionHeading";

const ukCapabilities = [
  { icon: Boxes, title: "Inventory Storage", desc: "Bonded and standard storage with marketplace-grade inventory management." },
  { icon: Truck, title: "Order Dispatch", desc: "Domestic UK fulfillment to consumers and B2B accounts." },
  { icon: ClipboardCheck, title: "Marketplace Prep", desc: "FBA prep, labelling, kitting and listing compliance for UK marketplaces." },
];

const indiaCapabilities = [
  { icon: Package, title: "Local Inventory Holding", desc: "Inventory placement to enable fast last-mile delivery across India." },
  { icon: Truck, title: "Order Processing", desc: "Order processing and dispatch to Indian consumers and partner channels." },
  { icon: Recycle, title: "Reverse Logistics", desc: "Returns handling, quality checks and re-circulation back into channel." },
];

const Fulfillment = () => {
  return (
    <div className="bg-white">
      {/* Page hero */}
      <section className="relative bg-[#0A192F] text-white pt-32 pb-24 overflow-hidden">
        <img
          src="https://images.pexels.com/photos/262353/pexels-photo-262353.jpeg"
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#0A192F]/95 via-[#0A192F]/80 to-[#0A192F]/50" />
        <div className="relative mx-auto max-w-[1440px] px-6 md:px-12 lg:px-20">
          <div className="overline mb-6 !text-[#D4AF37]">Fulfillment & Infrastructure</div>
          <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl tracking-tight max-w-4xl leading-[1.02]">
            Enter new markets — without building them yourself.
          </h1>
          <p className="mt-8 text-white/75 text-lg max-w-2xl leading-relaxed">
            Through our fulfillment partners in the United Kingdom and India, brands can hold inventory,
            ship orders and operate locally with zero overhead.
          </p>
        </div>
      </section>

      {/* Intro */}
      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-20 grid grid-cols-1 lg:grid-cols-12 gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              overline="The Infrastructure Question"
              title="Local presence — without local company set-up."
            />
          </div>
          <div className="lg:col-span-7 space-y-6 text-[#333333] text-[17px] leading-relaxed">
            <p>
              The conventional path to international expansion involves opening entities, leasing
              warehouses, recruiting staff and underwriting fixed costs before any revenue arrives. For
              most growing brands, that is the wrong shape of risk.
            </p>
            <p>
              Our model is different. Through trusted partners and capability arrangements, GlobiSync
              clients can hold inventory in the UK and India, fulfill marketplace orders and serve
              local customers — under a single operating relationship.
            </p>
          </div>
        </div>
      </section>

      {/* UK */}
      <section className="bg-[#F8F9FA] py-24 md:py-32 border-y border-gray-200">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-20">
          <div className="flex items-center gap-4 mb-6">
            <MapPin className="h-6 w-6 text-[#D4AF37]" />
            <div className="overline">United Kingdom</div>
          </div>
          <h2 className="font-serif text-3xl md:text-5xl text-[#0A192F] tracking-tight leading-[1.05] max-w-3xl">
            UK fulfillment support for international brands entering Britain.
          </h2>
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-px bg-gray-200">
            {ukCapabilities.map((c) => {
              const Icon = c.icon;
              return (
                <div key={c.title} className="bg-white p-8 md:p-10 group hover:bg-[#0A192F] transition-colors">
                  <Icon className="h-7 w-7 text-[#D4AF37] mb-6" />
                  <h3 className="font-serif text-xl text-[#0A192F] group-hover:text-white tracking-tight">
                    {c.title}
                  </h3>
                  <p className="mt-3 text-[#333333] group-hover:text-white/70 text-[15px] leading-relaxed">
                    {c.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* India */}
      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-20">
          <div className="flex items-center gap-4 mb-6">
            <MapPin className="h-6 w-6 text-[#D4AF37]" />
            <div className="overline">India</div>
          </div>
          <h2 className="font-serif text-3xl md:text-5xl text-[#0A192F] tracking-tight leading-[1.05] max-w-3xl">
            India fulfillment support for UK and global brands entering South Asia.
          </h2>
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-px bg-gray-200">
            {indiaCapabilities.map((c) => {
              const Icon = c.icon;
              return (
                <div key={c.title} className="bg-white p-8 md:p-10 group hover:bg-[#0A192F] transition-colors">
                  <Icon className="h-7 w-7 text-[#D4AF37] mb-6" />
                  <h3 className="font-serif text-xl text-[#0A192F] group-hover:text-white tracking-tight">
                    {c.title}
                  </h3>
                  <p className="mt-3 text-[#333333] group-hover:text-white/70 text-[15px] leading-relaxed">
                    {c.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-[#0A192F] py-24 md:py-32 text-white">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-20">
          <SectionHeading
            invert
            overline="How It Works"
            title="A single operating relationship across markets."
            description="One conversation, one team and one set of standards — coordinating fulfillment, marketplace operations and growth strategy across the UK and India."
          />
          <div className="mt-16 grid grid-cols-1 md:grid-cols-4 gap-px bg-white/10">
            {[
              ["01", "Plan", "We map your channels, SKUs and demand expectations."],
              ["02", "Place", "We allocate inventory to UK and India locations based on demand."],
              ["03", "Operate", "Daily fulfillment, marketplace handling and customer support."],
              ["04", "Optimise", "Quarterly reviews to rebalance markets, SKUs and channels."],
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
            <div className="overline mb-3">Talk to us</div>
            <h2 className="font-serif text-3xl md:text-4xl text-[#0A192F] tracking-tight max-w-2xl leading-tight">
              Want fulfillment in the UK or India? Let&apos;s scope it.
            </h2>
          </div>
          <Link
            to="/contact"
            className="btn-shine inline-flex items-center gap-2 bg-[#0A192F] text-white px-8 py-4 text-sm font-semibold tracking-wide hover:bg-[#112240] transition-colors"
          >
            Book a Consultation <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Fulfillment;
