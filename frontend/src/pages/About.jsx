import { Link } from "react-router-dom";
import { ArrowUpRight, Quote, Award, Globe, Compass, TrendingUp } from "lucide-react";
import SectionHeading from "@/components/site/SectionHeading";

const principles = [
  { icon: Compass, title: "Strategic Clarity", desc: "Every engagement starts with a sharp diagnostic — what to enter, how to enter, in what order." },
  { icon: Globe, title: "International Perspective", desc: "We think in corridors, not single countries. UK ↔ Asia ↔ Emerging is our default lens." },
  { icon: TrendingUp, title: "Operational Execution", desc: "Strategy without execution is theatre. We build, ship and run alongside our clients." },
  { icon: Award, title: "Disciplined Standards", desc: "McKinsey-style structure with founder-grade urgency." },
];

const About = () => {
  return (
    <div className="bg-white">
      {/* Page hero */}
      <section className="relative bg-[#0A192F] text-white pt-32 pb-24 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1562504208-03d85cc8c23e?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjY2NzN8MHwxfHNlYXJjaHwyfHx3b3JsZCUyMG1hcCUyMGFic3RyYWN0JTIwbGluZXN8ZW58MHx8fHwxNzgwMzkwMjYwfDA&ixlib=rb-4.1.0&q=85"
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-15"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#0A192F]/95 to-[#112240]/90" />
        <div className="relative mx-auto max-w-[1440px] px-6 md:px-12 lg:px-20">
          <div className="overline mb-6 !text-[#D4AF37]">About GlobiSync</div>
          <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl tracking-tight max-w-4xl leading-[1.02]">
            We build the bridges that brands walk across.
          </h1>
          <p className="mt-8 text-white/75 text-lg max-w-2xl leading-relaxed">
            GlobiSync is a UK-based international commerce consultancy. We help brands, manufacturers,
            exporters and SMEs expand confidently between the United Kingdom, Asia and emerging markets.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-20 grid grid-cols-1 lg:grid-cols-12 gap-16">
          <div className="lg:col-span-5">
            <SectionHeading overline="Our Mission" title="Make international expansion a discipline — not a guess." />
          </div>
          <div className="lg:col-span-7 space-y-6 text-[#333333] text-[17px] leading-relaxed">
            <p>
              Most brands attempt international expansion the way they once attempted their first domestic
              launch — through enthusiasm, trial and error, and partial information. The cost of that
              improvisation, at a cross-border scale, is usually severe.
            </p>
            <p>
              GlobiSync exists to bring rigour, structure and operating depth to international commerce.
              We help founders enter the right markets, in the right order, with the right channels and
              the right partners — and then we run alongside them.
            </p>
            <p>
              We are equally comfortable in a London boardroom and on a manufacturing floor in Tiruppur,
              Dhaka or Ho Chi Minh City. That dual fluency is the difference.
            </p>
          </div>
        </div>
      </section>

      {/* Founder */}
      <section className="bg-[#F8F9FA] py-24 md:py-32 border-y border-gray-200">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/20374423/pexels-photo-20374423.jpeg"
                alt="Sunny Chauhan, Founder of GlobiSync"
                className="w-full aspect-[4/5] object-cover grayscale-[15%]"
              />
              <div className="absolute -bottom-4 -right-4 bg-[#D4AF37] text-[#0A192F] px-6 py-3 text-xs uppercase tracking-[0.22em] font-bold">
                Founder & Principal Consultant
              </div>
            </div>
          </div>
          <div className="lg:col-span-7 lg:pl-8">
            <div className="overline mb-4">Founder</div>
            <h2 className="font-serif text-4xl md:text-6xl text-[#0A192F] tracking-tight leading-[1.05]">
              Sunny Chauhan
            </h2>
            <p className="mt-2 text-[#333333] text-sm uppercase tracking-[0.2em]">MBA · United Kingdom</p>

            <Quote className="h-7 w-7 text-[#D4AF37] mt-8" />
            <p className="mt-4 text-[#1A1A1A] text-xl md:text-2xl leading-relaxed font-serif italic max-w-2xl">
              “We don&apos;t sell hope. We sell a method, an operating cadence,
              and the discipline to compound results across markets.”
            </p>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-px bg-gray-200">
              {[
                ["Education", "MBA from a leading UK business school"],
                ["Tenure", "A decade in international e-commerce"],
                ["Markets", "UK, India, EU and Southeast Asia"],
                ["Specialisations", "Marketplace operations · Market entry · Fulfillment"],
              ].map(([k, v]) => (
                <div key={k} className="bg-[#F8F9FA] p-6">
                  <div className="overline mb-2 text-[10px]">{k}</div>
                  <p className="text-[#1A1A1A] text-sm leading-relaxed">{v}</p>
                </div>
              ))}
            </div>

            <p className="mt-10 text-[#333333] text-[15px] leading-relaxed max-w-2xl">
              Sunny has spent his career at the intersection of brand, marketplace and operations. He has
              led marketplace launches, scaled cross-border catalogues, designed warehousing operations
              and advised founders entering the UK and Asian markets for the first time. His background
              bridges Western governance with Asian operating reality.
            </p>
          </div>
        </div>
      </section>

      {/* Principles */}
      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-20">
          <SectionHeading
            overline="Operating Principles"
            title="How we work — and why brands keep us close."
            align="center"
          />
          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-gray-200">
            {principles.map((p) => {
              const Icon = p.icon;
              return (
                <div key={p.title} className="bg-white p-8 md:p-10 group hover:bg-[#0A192F] transition-colors">
                  <Icon className="h-8 w-8 text-[#D4AF37] mb-6" />
                  <h3 className="font-serif text-xl text-[#0A192F] group-hover:text-white tracking-tight">{p.title}</h3>
                  <p className="mt-3 text-[#333333] group-hover:text-white/70 text-[15px] leading-relaxed">{p.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative bg-[#0A192F] py-24 md:py-28 text-white">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-20 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <h2 className="font-serif text-3xl md:text-4xl tracking-tight max-w-2xl leading-tight">
            Speak with our team about your expansion plan.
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

export default About;
