import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CalendarDays, Clock } from "lucide-react";
import { getPost, posts } from "@/data/blog";
import { siteConfig } from "@/lib/site";
import { Reveal } from "@/components/motion/reveal";
import { CTA } from "@/components/sections/cta";
import { Badge } from "@/components/ui/badge";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return { title: "Article Not Found" };
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [`${siteConfig.url}${post.image}`],
      type: "article",
      publishedTime: post.date,
      authors: [post.author],
    },
    alternates: { canonical: `${siteConfig.url}/blog/${post.slug}` },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const related = posts.filter((p) => p.slug !== slug).slice(0, 2);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    image: `${siteConfig.url}${post.image}`,
    datePublished: post.date,
    author: { "@type": "Person", name: post.author },
    publisher: { "@type": "Organization", name: `${siteConfig.name} Motors` },
    mainEntityOfPage: `${siteConfig.url}/blog/${post.slug}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <article className="relative pt-32">
        <div className="container-lux">
          <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-white/50">
            <Link href="/" className="transition-colors hover:text-gold">Home</Link>
            <span aria-hidden>·</span>
            <Link href="/blog" className="transition-colors hover:text-gold">Blog</Link>
            <span aria-hidden>·</span>
            <span className="text-white/80">{post.category}</span>
          </nav>

          <div className="max-w-4xl">
            <Reveal>
              <Badge variant="gold">{post.category}</Badge>
            </Reveal>
            <Reveal delay={0.1}>
              <h1 className="mt-6 font-display text-6xl uppercase leading-[0.9] text-white md:text-8xl">
                {post.title}
              </h1>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="mt-8 flex flex-wrap items-center gap-6 text-sm text-white/50">
                <span className="flex items-center gap-2">
                  <CalendarDays className="h-4 w-4 text-gold" aria-hidden />
                  {post.date}
                </span>
                <span className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-gold" aria-hidden />
                  {post.readTime}
                </span>
                <span className="text-white/35">By <strong className="text-white/70">{post.author}</strong> — {post.authorRole}</span>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.25}>
            <div className="relative mt-12 overflow-hidden border border-white/10">
              <Image src={post.image} alt={post.title} fill sizes="100vw" priority className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-carbon/70 to-transparent" />
            </div>
          </Reveal>

          <div className="mx-auto mt-14 max-w-3xl">
            {post.content.map((para, i) => (
              <Reveal key={i} delay={0.05}>
                <p
                  className={
                    i === 0
                      ? "mb-7 text-xl leading-relaxed text-white/85"
                      : "mb-7 text-base leading-loose text-white/60"
                  }
                >
                  {para}
                </p>
              </Reveal>
            ))}

            <div className="mt-12 border-y border-white/10 py-8">
              <p className="eyebrow">Written by</p>
              <div className="mt-4 flex items-center gap-4">
                <span className="flex h-14 w-14 items-center justify-center rounded-full border border-gold/50 bg-gold/10 font-heading text-sm font-semibold text-gold">
                  {post.author.split(" ").map((n) => n[0]).join("")}
                </span>
                <div>
                  <p className="font-heading text-lg font-semibold text-white">{post.author}</p>
                  <p className="text-sm text-white/45">{post.authorRole}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </article>

      <section className="relative py-20">
        <div className="container-lux">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-4xl uppercase text-white md:text-6xl">
              Continue <span className="text-gold-gradient">Reading</span>
            </h2>
            <Link
              href="/blog"
              className="group flex items-center gap-2 text-[11px] uppercase tracking-[0.26em] text-white/60 transition-colors hover:text-gold"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden />
              All articles
            </Link>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {related.map((p) => (
              <Link key={p.slug} href={`/blog/${p.slug}`} className="group flex gap-5 border border-white/10 p-5 transition-colors hover:border-gold/40">
                <Image src={p.image} alt="" width={128} height={96} className="h-24 w-32 shrink-0 object-cover" loading="lazy" />
                <div>
                  <p className="text-[10px] uppercase tracking-[0.26em] text-gold">{p.category}</p>
                  <h3 className="mt-2 font-heading text-lg font-semibold leading-snug text-white group-hover:text-gold">
                    {p.title}
                  </h3>
                  <span className="mt-3 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-white/45 group-hover:text-gold">
                    Read <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
