import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const FAQS = [
  {
    q: "Which markets do you cover?",
    a: "We specialise in the UK, India, Southeast Asia, the Middle East and emerging markets. Our advisory team has on-the-ground experience across Asia, Africa and Europe, giving us genuine depth across multiple corridors.",
  },
  {
    q: "What types of brands do you work with?",
    a: "We work with brands, manufacturers, Amazon sellers and exporters — at any stage, from their first international move to scaling existing operations abroad.",
  },
  {
    q: "What does a typical engagement look like?",
    a: "We are not a traditional consultancy. GlobiSync operates as a full-service international commerce platform — combining senior advisory with hands-on execution across marketplace listings, fulfilment and cross-border operations. Our senior advisors work directly with you on strategy, while our team delivers on the ground. You get the thinking and the execution, under one roof. Engagements are available as monthly retainers, project-based or board-style advisory.",
  },
  {
    q: "Do you only work with UK-based brands?",
    a: "No. We work with brands based in the UK, India and beyond. Our advisory team is split across London and Mumbai, which means we are equally accessible and relevant to brands expanding in either direction.",
  },
  {
    q: "How quickly can we get started?",
    a: "We typically begin with an initial strategy consultation to understand your goals and current position. From there we can scope and begin an engagement within a matter of weeks.",
  },
  {
    q: "Why GlobiSync and not a traditional agency?",
    a: "Most agencies add a layer between you and the thinking. At GlobiSync you work directly with senior advisors who have built and scaled businesses across these markets themselves — not account managers reading from a brief. And unlike a typical consultancy, we don't stop at strategy. We execute alongside you across listings, fulfilment and cross-border operations. Beyond the engagements themselves, we are building a platform to make global commerce easy — a single place where brands can plan, launch and operate across markets without stitching together half a dozen partners.",
  },
];

export const FAQ = () => {
  const [open, setOpen] = useState(0);
  return (
    <section className="py-24 md:py-32 bg-white">
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-20 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-4">
          <div className="overline mb-4">Frequently Asked Questions</div>
          <h2 className="font-serif text-3xl md:text-5xl text-[#0A192F] tracking-tight leading-[1.08]">
            Questions <span className="italic text-[#D4AF37]">we&apos;re asked</span> most often.
          </h2>
          <p className="mt-6 text-[#333333] text-[15px] leading-relaxed max-w-md">
            Can&apos;t find what you&apos;re looking for? Email us at{" "}
            <a href="mailto:globisyncltd@gmail.com" className="text-[#0A192F] underline underline-offset-4">
              globisyncltd@gmail.com
            </a>
            .
          </p>
        </div>

        <div className="lg:col-span-8">
          <div className="border-t border-gray-200">
            {FAQS.map((item, i) => {
              const isOpen = open === i;
              return (
                <div key={item.q} className="border-b border-gray-200">
                  <button
                    type="button"
                    data-testid={`faq-item-${i}`}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className="w-full flex items-start justify-between gap-6 py-6 md:py-8 text-left group"
                    aria-expanded={isOpen}
                  >
                    <span className="font-serif text-xl md:text-2xl text-[#0A192F] tracking-tight leading-snug group-hover:text-[#D4AF37] transition-colors">
                      {item.q}
                    </span>
                    <span className="flex-shrink-0 mt-1">
                      {isOpen ? (
                        <Minus className="h-5 w-5 text-[#D4AF37]" />
                      ) : (
                        <Plus className="h-5 w-5 text-[#0A192F] group-hover:text-[#D4AF37] transition-colors" />
                      )}
                    </span>
                  </button>
                  <div
                    className={`overflow-hidden transition-all duration-500 ease-out ${
                      isOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
                    }`}
                  >
                    <p className="pb-8 pr-12 text-[#333333] text-[16px] leading-relaxed">{item.a}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
