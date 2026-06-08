import { Link } from "react-router-dom";
import { ArrowUpRight, Shirt, Sparkles, Home as HomeIcon, ShoppingBag, Palette, Heart, Factory } from "lucide-react";
import SectionHeading from "@/components/site/SectionHeading";

const industries = [
  { icon: Shirt, name: "Fashion", desc: "Apparel, accessories and emerging-designer labels expanding into the UK and Asia.", img: "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1200&auto=format&fit=crop" },
  { icon: Sparkles, name: "Beauty", desc: "Skincare, haircare and prestige beauty brands navigating cross-border regulation.", img: "https://images.unsplash.com/photo-1522335789203-aaa3ff9ff15a?q=80&w=1200&auto=format&fit=crop" },
  { icon: HomeIcon, name: "Home & Living", desc: "Home goods, kitchenware and décor scaling across the UK, Europe and India.", img: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?q=80&w=1200&auto=format&fit=crop" },
  { icon: ShoppingBag, name: "Food & Specialty", desc: "Specialty food, gourmet and regional food brands seeking international shelf and marketplace presence.", img: "https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=1200&auto=format&fit=crop" },
  { icon: Palette, name: "Handmade & Artisan", desc: "Artisans and craft producers entering global marketplaces with provenance.", img: "https://images.unsplash.com/photo-1452860606245-08befc0ff44b?q=80&w=1200&auto=format&fit=crop" },
  { icon: Heart, name: "Lifestyle Brands", desc: "Premium lifestyle brands building international distribution and resonance.", img: "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1200&auto=format&fit=crop" },
  { icon: Factory, name: "Manufacturing", desc: "Factories and manufacturers building direct-to-market export programs.", img: "https://images.unsplash.com/photo-1565793298595-6a879b1d9492?q=80&w=1200&auto=format&fit=crop" },
];

const reasons = [
  ["Local market expertise", "We operate in the UK and India — and we understand the operating realities of each."],
  ["International experience", "A decade of cross-border commerce, marketplace and trade execution at our core."],
  ["Strategic consulting approach", "Diagnostics, written strategy and disciplined sequencing — not improvisation."],
  ["Operational execution", "We don&apos;t just advise. We launch, ship, operate and refine alongside our clients."],
  ["UK & India presence", "Fulfillment, partner networks and on-ground reach in both markets."],
  ["Two-way corridor model", "We move brands east-to-west and west-to-east with equal fluency."],
];

const Industries = () => {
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
          <div className="overline mb-6 !text-[#D4AF37]">Industries Served</div>
          <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl tracking-tight max-w-4xl leading-[1.02]">
            Categories where we have deep operating ground.
          </h1>
          <p className="mt-8 text-white/75 text-lg max-w-2xl leading-relaxed">
            We work across product-led consumer categories — with particular depth in brands that move
            between the UK and Asian markets.
          </p>
        </div>
      </section>

      {/* Industries grid */}
      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-gray-200">
            {industries.map((ind, i) => {
              const Icon = ind.icon;
              return (
                <article
                  key={ind.name}
                  data-testid={`industry-card-${i}`}
                  className="group bg-white relative overflow-hidden"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={ind.img}
                      alt={ind.name}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 grayscale-[15%]"
                    />
                  </div>
                  <div className="p-8">
                    <Icon className="h-6 w-6 text-[#D4AF37] mb-4" />
                    <h3 className="font-serif text-2xl text-[#0A192F] tracking-tight">{ind.name}</h3>
                    <p className="mt-3 text-[#333333] text-[15px] leading-relaxed">{ind.desc}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why GlobiSync */}
      <section className="bg-[#F8F9FA] py-24 md:py-32 border-y border-gray-200">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-20">
          <SectionHeading
            overline="Why GlobiSync"
            title="Strategic depth. Operational reach. Cross-border fluency."
          />
          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-gray-200">
            {reasons.map(([title, desc], i) => (
              <div key={title} className="bg-white p-8 md:p-10">
                <div className="overline mb-4">0{i + 1}</div>
                <h3 className="font-serif text-xl text-[#0A192F] tracking-tight">{title}</h3>
                <p
                  className="mt-3 text-[#333333] text-[15px] leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: desc }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#0A192F] py-24 md:py-28 text-white">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-20 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <h2 className="font-serif text-3xl md:text-4xl tracking-tight max-w-2xl leading-tight">
            See where your category fits in our corridor model.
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

export default Industries;
