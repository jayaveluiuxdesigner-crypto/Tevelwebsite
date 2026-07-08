import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Reveal } from "@/components/shared/Reveal";
import { CTASection } from "@/components/shared/CTASection";
import api from "@/lib/api";

export default function BlogPost() {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    api.get(`/blog/${slug}`).then((res) => setPost(res.data)).catch(() => setNotFound(true));
  }, [slug]);

  if (notFound) {
    return (
      <div className="mx-auto max-w-3xl px-6 pt-40 pb-24 text-center">
        <h1 className="font-heading text-3xl font-bold text-white">Post not found</h1>
        <Link to="/blog" className="mt-6 inline-block text-cyan">← Back to Blog</Link>
      </div>
    );
  }

  if (!post) return <div className="pt-40 pb-24 text-center text-gray-400">Loading…</div>;

  return (
    <>
      <article className="relative">
        <div className="absolute inset-0 h-[420px]">
          {post.cover_image && <img src={post.cover_image} alt="" className="h-full w-full object-cover opacity-25" />}
          <div className="absolute inset-0 bg-gradient-to-b from-navy/60 to-navy" />
        </div>
        <div className="relative mx-auto max-w-3xl px-6 pt-36 pb-16">
          <Link to="/blog" data-testid="blog-back-link" className="inline-flex items-center text-sm text-cyan hover:text-white">
            <ArrowLeft className="mr-1.5 h-4 w-4" /> Back to Blog
          </Link>
          <Reveal>
            <div className="mt-6 font-mono text-xs uppercase tracking-[0.2em] text-cyan">{post.category}</div>
            <h1 className="mt-3 font-heading text-4xl font-bold leading-tight text-white sm:text-5xl">{post.title}</h1>
            <p className="mt-4 text-sm text-gray-400">By {post.author}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-10 space-y-5 text-base leading-relaxed text-gray-300">
              {post.content.split("\n").filter(Boolean).map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </Reveal>
        </div>
      </article>

      <CTASection
        title="Have a question for our practitioners?"
        subtitle="Whether it's about this topic or your own environment — we're happy to talk."
        primaryLabel="Talk to a Practitioner"
        testid="blogpost-cta"
      />
    </>
  );
}
