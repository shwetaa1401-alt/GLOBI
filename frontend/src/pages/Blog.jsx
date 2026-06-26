import { Link } from "react-router-dom";
import { ArrowUpRight, Calendar, Clock, Tag } from "lucide-react";
import blogData from "@/data/blog.json";
import SectionHeading from "@/components/site/SectionHeading";

const POSTS = [...blogData.posts].sort((a, b) => (a.date < b.date ? 1 : -1));

const formatDate = (d) => {
  try {
    return new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
  } catch {
    return d;
  }
};

const Blog = () => {
  const featured = POSTS[0];
  const rest = POSTS.slice(1);

  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="relative bg-[#0A192F] text-white pt-32 pb-24 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?q=80&w=1600&auto=format&fit=crop"
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#0A192F]/95 to-[#0A192F]/70" />
        <div className="relative mx-auto max-w-[1440px] px-6 md:px-12 lg:px-20">
          <div className="overline mb-6 !text-[#D4AF37]">Insights · The GlobiSync Journal</div>
          <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl tracking-tight max-w-4xl leading-[1.02]">
            Field notes on cross-border <span className="italic text-[#D4AF37]">commerce</span>.
          </h1>
          <p className="mt-8 text-white/75 text-lg max-w-2xl leading-relaxed">
            Practical perspective from our advisory team on marketplace entry, international expansion,
            fulfilment and the operating realities of selling across borders.
          </p>
        </div>
      </section>

      {/* Featured post */}
      {featured && (
        <section className="py-20 md:py-24">
          <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-20">
            <Link
              to={`/blog/${featured.slug}`}
              data-testid={`blog-featured-${featured.slug}`}
              className="group grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
            >
              <div className="lg:col-span-7 overflow-hidden">
                <img
                  src={featured.image}
                  alt={featured.title}
                  className="w-full aspect-[16/10] object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="lg:col-span-5">
                <div className="overline mb-4">Featured · {featured.category}</div>
                <h2 className="font-serif text-3xl md:text-5xl text-[#0A192F] tracking-tight leading-[1.08] group-hover:text-[#D4AF37] transition-colors">
                  {featured.title}
                </h2>
                <p className="mt-6 text-[#333333] text-[16px] leading-relaxed max-w-xl">
                  {featured.excerpt}
                </p>
                <div className="mt-6 flex items-center gap-4 text-xs text-[#6B7280] uppercase tracking-[0.18em]">
                  <span className="inline-flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5 text-[#D4AF37]" /> {formatDate(featured.date)}</span>
                  <span className="inline-flex items-center gap-1.5"><Clock className="h-3.5 w-3.5 text-[#D4AF37]" /> {featured.readTime}</span>
                </div>
                <div className="mt-8 inline-flex items-center gap-2 text-[#0A192F] text-sm font-semibold tracking-wide group-hover:gap-3 transition-all">
                  Read article <ArrowUpRight className="h-4 w-4" />
                </div>
              </div>
            </Link>
          </div>
        </section>
      )}

      {/* All posts */}
      <section className="bg-[#F8F9FA] py-24 md:py-32 border-y border-gray-200">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-20">
          <SectionHeading overline="All Insights" title="More from the journal." />
          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-gray-200">
            {rest.map((post) => (
              <Link
                key={post.slug}
                to={`/blog/${post.slug}`}
                data-testid={`blog-card-${post.slug}`}
                className="group bg-white overflow-hidden flex flex-col"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-7 flex flex-col flex-1">
                  <div className="overline mb-3 text-[10px]">{post.category}</div>
                  <h3 className="font-serif text-xl md:text-2xl text-[#0A192F] tracking-tight leading-tight group-hover:text-[#D4AF37] transition-colors">
                    {post.title}
                  </h3>
                  <p className="mt-3 text-[#333333] text-[14px] leading-relaxed flex-1">{post.excerpt}</p>
                  <div className="mt-5 flex items-center gap-4 text-[11px] text-[#6B7280] uppercase tracking-[0.18em]">
                    <span className="inline-flex items-center gap-1.5"><Calendar className="h-3 w-3 text-[#D4AF37]" /> {formatDate(post.date)}</span>
                    <span className="inline-flex items-center gap-1.5"><Clock className="h-3 w-3 text-[#D4AF37]" /> {post.readTime}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#0A192F] py-24 md:py-28 text-white">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-20 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <div className="overline mb-3 !text-[#D4AF37]">Working on an expansion?</div>
            <h2 className="font-serif text-3xl md:text-4xl tracking-tight max-w-2xl leading-tight">
              Get our perspective on your specific market.
            </h2>
          </div>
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

export default Blog;
