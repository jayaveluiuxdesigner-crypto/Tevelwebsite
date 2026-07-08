import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Newspaper } from "lucide-react";
import { PageHero } from "@/components/shared/PageHero";
import { Reveal } from "@/components/shared/Reveal";
import { BLOG_CATEGORIES } from "@/data/content";
import api from "@/lib/api";

export default function Blog() {
  const [posts, setPosts] = useState([]);
  const [category, setCategory] = useState("All");

  useEffect(() => {
    const q = category === "All" ? "" : `?category=${encodeURIComponent(category)}`;
    api.get(`/blog${q}`).then((res) => setPosts(res.data)).catch(() => setPosts([]));
  }, [category]);

  return (
    <>
      <PageHero
        kicker="Blog"
        title="Security Insights. Threat Updates. Practitioner Perspectives."
        subtitle="Written by our practitioners — not content marketers. Every post reflects real engagement experience, current threat intelligence, or practical guidance."
        testid="blog-hero"
      />

      <section className="py-16">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-10 flex flex-wrap gap-2" data-testid="blog-categories">
            {BLOG_CATEGORIES.map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                data-testid={`blog-category-${c.toLowerCase().replace(/[^a-z]+/g, "-")}`}
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all ${
                  category === c ? "bg-electric text-white" : "border border-white/10 text-gray-400 hover:text-cyan"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          {posts.length === 0 ? (
            <p className="text-gray-400">No posts in this category yet.</p>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {posts.map((p, i) => (
                <Reveal key={p.id} delay={(i % 3) * 0.06}>
                  <Link
                    to={`/blog/${p.slug}`}
                    data-testid={`blog-post-${i}`}
                    className="hover-lift group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-charcoal/60 backdrop-blur-xl"
                  >
                    <div className="relative h-44 overflow-hidden">
                      {p.cover_image ? (
                        <img src={p.cover_image} alt={p.title} className="h-full w-full object-cover opacity-60 transition-transform duration-500 group-hover:scale-105" />
                      ) : (
                        <div className="flex h-full items-center justify-center bg-navy"><Newspaper className="h-8 w-8 text-electric" /></div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-charcoal to-transparent" />
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <div className="font-mono text-[11px] uppercase tracking-[0.15em] text-cyan">{p.category}</div>
                      <h3 className="mt-2 font-heading text-lg font-semibold text-white">{p.title}</h3>
                      <p className="mt-3 flex-1 text-sm leading-relaxed text-gray-400 line-clamp-3">{p.excerpt}</p>
                      <span className="mt-5 inline-flex items-center text-sm font-medium text-electric group-hover:text-cyan">
                        Read article <ArrowRight className="ml-1.5 h-4 w-4" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
