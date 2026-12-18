import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect, redirect } from "next/navigation";
import { PostCard } from "@/components/Cards";
import { CasinoRow } from "@/components/CasinoRow";
import { Meander } from "@/components/ui";
import { HREFLANG, lp, type Lang } from "@/lib/i18n";
import { localizePost, postSlugEn } from "@/lib/localize";
import { Markdown } from "@/lib/markdown";
import { JsonLd, abs, breadcrumbs, pageMeta, type Alternates } from "@/lib/seo";
import { getSite, getT } from "@/lib/store";
import type { Post } from "@/lib/types";
import { formatDate } from "@/lib/utils";

export type PostParams = { params: Promise<{ slug: string }> };

/** Адреса статьи на обоих языках (по немецкой версии статьи) */
function alternates(de: Post): Alternates {
  const en = localizePost(de);
  return { de: `/ratgeber/${de.slug}`, ...(en ? { en: lp("en", `/ratgeber/${en.slug}`) } : {}) };
}

/**
 * Статья по адресу. Если адрес от другого языка (переключатель языка) - куда перенаправить:
 * на эту же статью на текущем языке или, если перевода нет, на список статей.
 */
async function find(lang: Lang, slug: string) {
  const site = await getSite(lang);
  const post = site.posts.find((p) => p.slug === slug);
  const { posts: dePosts } = await getSite("de");
  const de = post ? dePosts.find((p) => p.id === post.id) : undefined;
  if (post && de) return { ...site, post, de, redirectTo: null };

  const other = dePosts.find((p) => p.slug === slug || postSlugEn(p) === slug);
  if (!other) return { ...site, post: undefined, de: undefined, redirectTo: null };
  if (lang === "de") return { ...site, post: undefined, de: undefined, redirectTo: `/ratgeber/${other.slug}` };
  const en = localizePost(other);
  return { ...site, post: undefined, de: undefined, redirectTo: lp("en", en ? `/ratgeber/${en.slug}` : "/ratgeber") };
}

export async function postMeta(lang: Lang, { params }: PostParams): Promise<Metadata> {
  const { post, de } = await find(lang, (await params).slug);
  if (!post || !de) return {};
  const meta = await pageMeta({
    lang,
    title: post.seoTitle || post.title,
    description: post.seoDescription || post.excerpt,
    alternates: alternates(de),
    type: "article",
    absoluteTitle: Boolean(post.seoTitle),
  });
  if (post.coverUrl) meta.openGraph = { ...meta.openGraph, images: [post.coverUrl] };
  return meta;
}

export async function PostView({ lang, params }: PostParams & { lang: Lang }) {
  const { post, posts, casinos, settings, redirectTo } = await find(lang, (await params).slug);
  if (redirectTo) {
    // Нет перевода - временно на список статей (перевод может появиться), иначе навсегда на верный адрес
    if (redirectTo.endsWith("/guides")) redirect(redirectTo);
    permanentRedirect(redirectTo);
  }
  if (!post) notFound();
  const t = await getT(lang);
  const url = lp(lang, `/ratgeber/${post.slug}`);
  const more = posts.filter((p) => p.id !== post.id).slice(0, 3);
  const top = casinos[0];

  return (
    <>
      <JsonLd
        data={[
          breadcrumbs(lang, [
            { name: t("header.nav3"), path: lp(lang, "/ratgeber") },
            { name: post.title, path: url },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: post.title,
            description: post.excerpt,
            inLanguage: HREFLANG[lang],
            datePublished: post.date,
            dateModified: post.date,
            mainEntityOfPage: abs(url),
            articleSection: post.category,
            ...(post.coverUrl ? { image: [post.coverUrl] } : {}),
            author: { "@type": "Organization", name: settings.siteName, url: abs("/") },
            publisher: { "@id": abs("/#organization") },
          },
        ]}
      />
      <article className="pt-36 md:pt-44">
        <header className="container-x max-w-4xl">
          <nav aria-label="Breadcrumb" className="appear text-[0.7rem] tracking-[0.18em] text-dust uppercase">
            <Link href={lp(lang, "/ratgeber")} className="hover:text-marble">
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
            <time dateTime={post.date}>{formatDate(post.date, lang)}</time> · {t("ratgeber.byline")}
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
