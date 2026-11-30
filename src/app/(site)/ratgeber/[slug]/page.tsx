import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PostCard } from "@/components/Cards";
import { CasinoRow } from "@/components/CasinoRow";
import { Meander } from "@/components/ui";
import { Markdown } from "@/lib/markdown";
import { JsonLd, abs, breadcrumbs, pageMeta } from "@/lib/seo";
import { getSite, getT } from "@/lib/store";
import { formatDate } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { posts } = await getSite();
  const post = posts.find((p) => p.slug === slug);
  if (!post) return {};
  const meta = await pageMeta({
    title: post.seoTitle || post.title,
    description: post.seoDescription || post.excerpt,
    path: `/ratgeber/${post.slug}`,
    type: "article",
    absoluteTitle: Boolean(post.seoTitle),
  });
  if (post.coverUrl) meta.openGraph = { ...meta.openGraph, images: [post.coverUrl] };
  return meta;
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const { posts, casinos, settings } = await getSite();
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();
  const t = await getT();
  const more = posts.filter((p) => p.id !== post.id).slice(0, 3);
  const top = casinos[0];

  return (
    <>
      <JsonLd
        data={[
          breadcrumbs([
            { name: t("header.nav3"), path: "/ratgeber" },
            { name: post.title, path: `/ratgeber/${post.slug}` },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: post.title,
            description: post.excerpt,
            inLanguage: "de-DE",
            datePublished: post.date,
            dateModified: post.date,
            mainEntityOfPage: abs(`/ratgeber/${post.slug}`),
            articleSection: post.category,
            ...(post.coverUrl ? { image: [post.coverUrl] } : {}),
            author: { "@type": "Organization", name: settings.siteName, url: abs("") },
            publisher: { "@id": abs("/#organization") },
          },
        ]}
      />
      <article className="pt-36 md:pt-44">
        <header className="container-x max-w-4xl">
          <nav aria-label="Breadcrumb" className="appear text-[0.7rem] tracking-[0.18em] text-dust uppercase">
            <Link href="/ratgeber" className="hover:text-marble">
              {t("header.nav3")}
            </Link>
            <span className="mx-2">/</span>
            <span className="text-aurum">{post.category}</span>
          </nav>
          <h1 className="appear mt-6 font-display text-[clamp(2.1rem,5vw,3.6rem)] leading-[1.1] tracking-[0.02em] text-marble" style={{ animationDelay: "0.08s" }}>
            {post.title}
          </h1>
          <p className="appear mt-6 text-[1.1rem] leading-relaxed text-ash" style={{ animationDelay: "0.16s" }}>
            {post.excerpt}
          </p>
          <p className="appear mt-6 text-[0.72rem] tracking-[0.18em] text-dust uppercase" style={{ animationDelay: "0.2s" }}>
            <time dateTime={post.date}>{formatDate(post.date)}</time> · {t("ratgeber.byline")}
          </p>
        </header>

        {post.coverUrl && (
          <div className="container-x mt-10 max-w-5xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={post.coverUrl} alt={post.title} className="aspect-[16/8] w-full border hairline object-cover" />
          </div>
        )}

        <div className="container-x mt-10 max-w-4xl">
          <Meander className="mb-10" />
          <Markdown source={post.content} className="max-w-[44rem]" />
        </div>
      </article>

      {top && (
        <section className="mt-16">
          <div className="container-x max-w-5xl">
            <p className="eyebrow mb-5">{t("ratgeber.winner")}</p>
            <CasinoRow casino={top} rank={1} />
          </div>
        </section>
      )}

      {more.length > 0 && (
        <section className="mt-20">
          <div className="container-x">
            <h2 className="inscription text-[1.6rem] text-marble md:text-[2rem]">{t("ratgeber.more")}</h2>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {more.map((p) => (
                <PostCard key={p.id} post={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
