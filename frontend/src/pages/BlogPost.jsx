import { useEffect } from "react";
import { Link, useParams, Navigate } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, Calendar, Clock, Tag, Share2 } from "lucide-react";
import blogData from "@/data/blog.json";

const POSTS = blogData.posts;

const formatDate = (d) => {
  try {
    return new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
  } catch {
    return d;
  }
};

const BlogPost = () => {
  const { slug } = useParams();
  const post = POSTS.find((p) => p.slug === slug);

  useEffect(() => {
    if (post) {
      document.title = `${post.title} · GlobiSync`;
    }
    return () => {
      document.title = "GlobiSync — Helping Brands Expand Beyond Borders";
    };
  }, [post]);

  if (!post) return <Navigate to="/blog" replace />;

  const related = POSTS.filter((p) => p.slug !== slug).slice(0, 2);

  return (
    <div className="bg-white">
      {/* Article hero */}
      <section className="relative bg-[#0A192F] text-white pt-28 pb-20 overflow-hidden">
        <img src={post.image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-25" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A192F]/95 to-[#0A192F]/80" />
        <div className="relative mx-auto max-w-3xl px-6 md:px-12">
          <Link to="/blog" className="inline-flex items-center gap-2 text-white/70 hover:text-[#D4AF37] text-xs uppercase tracking-[0.22em] font-bold transition-colors">
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Insights
          </Link>
          <div className="overline mt-8 mb-4 !text-[#D4AF37]">{post.category}</div>
          <h1 className="font-serif text-3xl md:text-5xl lg:text-6xl tracking-tight leading-[1.06]">
            {post.title}
          </h1>
          <div className="mt-8 flex flex-wrap items-center gap-5 text-xs text-white/70 uppercase tracking-[0.18em]">
            <span className="inline-flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5 text-[#D4AF37]" /> {formatDate(post.date)}</span>
            <span className="inline-flex items-center gap-1.5"><Clock className="h-3.5 w-3.5 text-[#D4AF37]" /> {post.readTime}</span>
            <span className="inline-flex items-center gap-1.5"><Tag className="h-3.5 w-3.5 text-[#D4AF37]" /> {post.author}</span>
          </div>
        </div>
      </section>

      {/* Cover image */}
      <div className="mx-auto max-w-5xl px-6 md:px-12 -mt-12 mb-12 relative z-10">
        <img src={post.image} alt={post.title} className="w-full aspect-[16/8] object-cover" />
      </div>

      {/* Article body */}
      <article className="pb-20">
        <div
          data-testid="blog-post-body"
          className="mx-auto max-w-2xl px-6 md:px-12 prose-globisync"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />

        {/* Tags */}
        {post.tags && post.tags.length > 0 && (
          <div className="mx-auto max-w-2xl px-6 md:px-12 mt-12 flex flex-wrap gap-2">
            {post.tags.map((t) => (
              <span key={t} className="inline-block bg-[#F8F9FA] border border-gray-200 px-3 py-1 text-[11px] uppercase tracking-[0.18em] font-semibold text-[#0A192F]">
                {t}
              </span>
            ))}
          </div>
        )}
      </article>

      {/* Related */}
      {related.length > 0 && (
        <section className="bg-[#F8F9FA] py-20 md:py-24 border-t border-gray-200">
          <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-20">
            <div className="overline mb-6">Continue reading</div>
            <h2 className="font-serif text-2xl md:text-4xl text-[#0A192F] tracking-tight leading-tight mb-12 max-w-2xl">
              More from the journal.
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-gray-200">
              {related.map((p) => (
                <Link key={p.slug} to={`/blog/${p.slug}`} className="group bg-white p-8 md:p-10 flex flex-col">
                  <div className="overline mb-3 text-[10px]">{p.category}</div>
                  <h3 className="font-serif text-xl md:text-2xl text-[#0A192F] tracking-tight leading-tight group-hover:text-[#D4AF37] transition-colors">
                    {p.title}
                  </h3>
                  <p className="mt-3 text-[#333333] text-[14px] leading-relaxed flex-1">{p.excerpt}</p>
                  <div className="mt-6 inline-flex items-center gap-2 text-[#0A192F] text-sm font-semibold group-hover:gap-3 transition-all">
                    Read article <ArrowUpRight className="h-4 w-4" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="bg-[#0A192F] py-20 md:py-24 text-white">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-20 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <h2 className="font-serif text-2xl md:text-4xl tracking-tight max-w-2xl leading-tight">
            Planning an international move?
          </h2>
          <Link
            to="/contact"
            className="btn-shine inline-flex items-center gap-2 bg-[#D4AF37] text-[#0A192F] px-8 py-4 text-sm font-semibold tracking-wide hover:bg-[#E5C158] transition-colors"
          >
            Book a Consultation <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <style>{`
        .prose-globisync h2 {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 1.75rem;
          color: #0A192F;
          margin-top: 2.5rem;
          margin-bottom: 1rem;
          line-height: 1.2;
          letter-spacing: -0.01em;
        }
        @media (min-width: 768px) {
          .prose-globisync h2 { font-size: 2rem; }
        }
        .prose-globisync p {
          color: #1A1A1A;
          font-size: 1.0625rem;
          line-height: 1.75;
          margin-bottom: 1.25rem;
        }
        .prose-globisync ul {
          list-style: none;
          padding: 0;
          margin: 1.25rem 0;
        }
        .prose-globisync ul li {
          position: relative;
          padding-left: 1.5rem;
          margin-bottom: 0.75rem;
          color: #1A1A1A;
          font-size: 1.0625rem;
          line-height: 1.7;
        }
        .prose-globisync ul li::before {
          content: "";
          position: absolute;
          left: 0;
          top: 0.7rem;
          width: 0.5rem;
          height: 1px;
          background: #D4AF37;
        }
        .prose-globisync strong { color: #0A192F; font-weight: 700; }
        .prose-globisync a { color: #0A192F; text-decoration: underline; text-underline-offset: 4px; }
        .prose-globisync a:hover { color: #D4AF37; }
      `}</style>
    </div>
  );
};

export default BlogPost;
