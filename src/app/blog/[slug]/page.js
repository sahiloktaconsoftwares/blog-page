
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Clock3,
  UserRound,
  Sparkles,
  BookOpen,
  Share2,
  MoveUpRight,
  ChevronRight,
  Layers3,
  Bookmark,
} from "lucide-react";

import Logo from "@/components/Logo";
import BackToTop from "@/components/BackToTop";
import ReadingProgress from "@/components/ReadingProgress";
import CopyArticleLink from "@/components/CopyArticleLink";
import { articles } from "@/data/articles";

export function generateStaticParams() {
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

function createHeadingId(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export async function generateMetadata({ params }) {
  const { slug } = await params;

  const article = articles.find((item) => item.slug === slug);

  if (!article) {
    return {
      title: "Article Not Found | Oktacon Insights",
    };
  }

  const seoTitle = article.seoTitle || article.title;
  const seoDescription =
    article.metaDescription || article.excerpt;

  return {
    title: seoTitle,
    description: seoDescription,
    keywords: article.seoKeywords || [],

    alternates: {
      canonical: `/blog/${article.slug}`,
    },

    openGraph: {
      title: seoTitle,
      description: seoDescription,
      siteName: "Oktacon Insights",
      type: "article",
      url: `https://oktacon.com/blog/${article.slug}`,
      publishedTime: article.dateISO,
      authors: [article.author],
      images: [
        {
          url: article.image,
          width: article.imageWidth || 1200,
          height: article.imageHeight || 800,
          alt: article.imageAlt || article.title,
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title: seoTitle,
      description: seoDescription,
      images: [article.image],
    },
  };
}

export default async function BlogArticlePage({ params }) {
  const { slug } = await params;

  const article = articles.find((item) => item.slug === slug);

  if (!article) {
    notFound();
  }

  const seoDescription =
    article.metaDescription || article.excerpt;

  const contentBlocks = (article.content || "")
    .split(/\n\s*\n/)
    .map((block) => block.trim())
    .filter(Boolean);

  const tableOfContents = contentBlocks
    .filter((_, index) => index % 2 === 1)
    .map((heading) => ({
      title: heading,
      id: createHeadingId(heading),
    }));

  const relatedArticles = articles
    .filter(
      (item) =>
        item.slug !== article.slug &&
        item.category === article.category
    )
    .concat(
      articles.filter(
        (item) =>
          item.slug !== article.slug &&
          item.category !== article.category
      )
    )
    .slice(0, 3);

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: seoDescription,
    image: [article.image],
    datePublished: article.dateISO,
    dateModified: article.dateISO,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://oktacon.com/blog/${article.slug}`,
    },
    author: {
      "@type": "Organization",
      name: article.author,
    },
    publisher: {
      "@type": "Organization",
      name: "Oktacon",
      url: "https://oktacon.com",
    },
  };

  const breadcrumbData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://oktacon.com",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Insights",
        item: "https://oktacon.com",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: article.title,
        item: `https://oktacon.com/blog/${article.slug}`,
      },
    ],
  };

  return (
    <main className="min-h-screen overflow-hidden bg-[#f5f9fd] text-[#14283d]">

      <ReadingProgress />

      {/* SEO STRUCTURED DATA */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbData),
        }}
      />

      {/* NAVIGATION */}
      <header className="sticky top-0 z-50 border-b border-[#3197ce]/10 bg-white/90 shadow-sm shadow-slate-200/30 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3 sm:px-8">

          <Link
            href="/"
            className="shrink-0 transition duration-300 hover:scale-[1.03]"
          >
            <Logo />
          </Link>

          <div className="hidden items-center gap-3 md:flex">
            <span className="h-px w-8 bg-[#3197ce]/40" />

            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-slate-500">
              Technology · Ideas · Innovation
            </span>

            <span className="h-px w-8 bg-[#ce31a4]/40" />
          </div>

          <Link
            href="/"
            className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-[#3197ce]/20 bg-[#f5f9fd] px-4 py-2.5 text-xs font-semibold text-[#14283d] transition-all duration-300 hover:border-[#ce31a4]/40 hover:bg-[#ce31a4]/5 hover:text-[#ce31a4] sm:text-sm"
          >
            <ArrowLeft
              size={16}
              className="transition-transform duration-300 group-hover:-translate-x-1"
            />
            All Insights
          </Link>
        </div>
      </header>

      {/* CREATIVE EDITORIAL HERO */}
      <section className="relative px-5 pb-10 pt-10 sm:px-8 sm:pb-14 sm:pt-16">

        {/* Background decoration */}
        <div className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-[#3197ce]/10 blur-[100px]" />

        <div className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-[#ce31a4]/10 blur-[100px]" />

        <div className="relative mx-auto max-w-7xl">

          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-10 flex flex-wrap items-center gap-2 text-xs font-medium text-slate-400"
          >
            <Link href="/" className="transition hover:text-[#3197ce]">
              Home
            </Link>

            <ChevronRight size={13} />

            <Link href="/" className="transition hover:text-[#3197ce]">
              Insights
            </Link>

            <ChevronRight size={13} />

            <span className="max-w-[200px] truncate text-[#3197ce]">
              {article.category}
            </span>
          </nav>

          {/* Hero grid */}
          <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">

            {/* Left content */}
            <div className="relative z-10 animate-[fadeUp_0.8s_ease-out_both]">

              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#3197ce]/20 bg-white px-4 py-2 shadow-sm">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#ce31a4] opacity-40" />
                  <span className="relative h-2 w-2 rounded-full bg-[#ce31a4]" />
                </span>

                <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#3197ce]">
                  {article.category}
                </span>
              </div>

              <div className="mb-5 flex items-center gap-3">
                <span className="h-[2px] w-10 bg-gradient-to-r from-[#3197ce] to-[#ce31a4]" />

                <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-slate-400">
                  Oktacon Insights / Featured Story
                </span>
              </div>

              <h1 className="max-w-3xl text-4xl font-semibold leading-[1.12] tracking-[-0.045em] text-[#14283d] sm:text-5xl md:text-6xl lg:text-[66px]">
                {article.title}
                <span className="ml-1 text-[#3197ce]">.</span>
              </h1>

              <div className="mt-7 h-1 w-24 rounded-full bg-gradient-to-r from-[#3197ce] via-[#557bd0] to-[#ce31a4]" />

              <p className="mt-7 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
                {article.excerpt}
              </p>

              {/* Article metadata */}
              <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4 border-y border-slate-200 py-5">

                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#3197ce]/15 to-[#ce31a4]/15 text-[#3197ce]">
                    <UserRound size={18} />
                  </div>

                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                      Written by
                    </p>

                    <p className="mt-1 text-xs font-semibold text-[#14283d]">
                      {article.author}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <CalendarDays size={16} className="text-[#3197ce]" />
                  {article.date}
                </div>

                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <Clock3 size={16} className="text-[#ce31a4]" />
                  {article.read}
                </div>
              </div>

              {/* Editorial label */}
              <div className="mt-7 flex items-center gap-2 text-xs font-semibold text-[#3197ce]">
                <BookOpen size={15} />
                <span>Explore the complete story</span>
                <ArrowRight size={15} />
              </div>
            </div>

            {/* Right image */}
            <div className="relative animate-[fadeUp_1s_ease-out_0.15s_both]">

              <div className="absolute -right-3 -top-3 z-10 h-24 w-24 rounded-tr-[35px] border-r-2 border-t-2 border-[#ce31a4]/50 sm:-right-5 sm:-top-5 sm:h-32 sm:w-32" />

              <div className="absolute -bottom-3 -left-3 z-10 h-24 w-24 rounded-bl-[35px] border-b-2 border-l-2 border-[#3197ce]/50 sm:-bottom-5 sm:-left-5 sm:h-32 sm:w-32" />

              <div className="relative overflow-hidden rounded-[28px] border-[6px] border-white bg-white shadow-2xl shadow-[#14283d]/10 sm:rounded-[36px]">

                <img
                  src={article.image}
                  alt={article.imageAlt || article.title}
                  width={article.imageWidth || 1200}
                  height={article.imageHeight || 800}
                  fetchPriority="high"
                  decoding="async"
                  className="aspect-[5/4] w-full object-cover transition duration-700 hover:scale-105 sm:aspect-[4/3]"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#14283d]/30 via-transparent to-transparent" />

                <div className="absolute bottom-5 left-5 rounded-full border border-white/30 bg-white/90 px-4 py-2 backdrop-blur-md">
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#14283d]">
                    Oktacon Editorial
                  </span>
                </div>
              </div>

              {/* Floating decorative card */}
              <div className="absolute -bottom-7 right-4 z-20 hidden rounded-2xl border border-white bg-white/95 p-4 shadow-xl shadow-slate-300/30 backdrop-blur-md sm:block">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#3197ce] to-[#ce31a4] text-white">
                    <Sparkles size={19} />
                  </div>

                  <div>
                    <p className="text-[9px] font-bold uppercase tracking-wider text-slate-400">
                      Discover
                    </p>

                    <p className="mt-1 text-xs font-bold text-[#14283d]">
                      Ideas that matter
                    </p>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* EDITORIAL DIVIDER */}
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="h-px bg-gradient-to-r from-transparent via-[#3197ce]/30 to-transparent" />
      </div>

      {/* ARTICLE BODY */}
      <section className="px-5 py-14 sm:px-8 sm:py-20">

        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[230px_minmax(0,1fr)] lg:gap-16">

          {/* TABLE OF CONTENTS */}
          <aside className="relative">

            <div className="top-28 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm lg:sticky">

              <div className="mb-5 flex items-center gap-2">
                <Layers3 size={17} className="text-[#3197ce]" />

                <h2 className="text-xs font-bold uppercase tracking-[0.15em] text-[#14283d]">
                  In this article
                </h2>
              </div>

              <div className="mb-5 h-[2px] w-12 rounded-full bg-gradient-to-r from-[#3197ce] to-[#ce31a4]" />

              <nav aria-label="Article table of contents">
                <ul className="space-y-3">
                  {tableOfContents.length > 0 ? (
                    tableOfContents.map((item, index) => (
                      <li key={item.id}>
                        <a
                          href={`#${item.id}`}
                          className="group flex items-start gap-3 text-xs leading-6 text-slate-500 transition hover:text-[#3197ce]"
                        >
                          <span className="mt-1 font-bold text-[#ce31a4]">
                            {String(index + 1).padStart(2, "0")}
                          </span>

                          <span className="transition group-hover:translate-x-1">
                            {item.title}
                          </span>
                        </a>
                      </li>
                    ))
                  ) : (
                    <li className="text-xs text-slate-400">
                      Article sections
                    </li>
                  )}
                </ul>
              </nav>

              <div className="mt-7 border-t border-slate-100 pt-5">
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Published by
                </p>

                <p className="mt-2 text-sm font-semibold text-[#14283d]">
                  Oktacon Insights
                </p>
              </div>
            </div>
          </aside>

          {/* MAIN ARTICLE CONTENT */}
          <article className="min-w-0">

            <div className="mb-9 flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#3197ce]">
                  The Editorial
                </span>

                <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#14283d] sm:text-3xl">
                  Inside the story
                </h2>
              </div>

              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-[#3197ce]/10 to-[#ce31a4]/10 text-[#3197ce]">
                <Bookmark size={19} />
              </div>
            </div>

            <div className="relative">

              <div className="absolute -left-5 top-0 hidden h-full w-[2px] bg-gradient-to-b from-[#3197ce]/40 via-[#ce31a4]/30 to-transparent lg:block" />

              <div className="max-w-3xl text-base leading-[2] text-slate-600 sm:text-lg">

                {contentBlocks.map((block, index) => {
                  const isHeading = index % 2 === 1;

                  if (isHeading) {
                    const headingId = createHeadingId(block);

                    return (
                      <h2
                        key={index}
                        id={headingId}
                        className="scroll-mt-32 mb-5 mt-14 text-2xl font-semibold leading-snug tracking-tight text-[#14283d] sm:text-3xl"
                      >
                        <span className="mr-3 inline-block h-7 w-1 rounded-full bg-gradient-to-b from-[#3197ce] to-[#ce31a4] align-middle" />

                        {block}
                      </h2>
                    );
                  }

                  return (
                    <p
                      key={index}
                      className={`mb-8 whitespace-pre-line ${
                        index === 0
                          ? "first-letter:float-left first-letter:mr-3 first-letter:text-5xl first-letter:font-bold first-letter:leading-none first-letter:text-[#3197ce]"
                          : ""
                      }`}
                    >
                      {block}
                    </p>
                  );
                })}

              </div>
            </div>

            {/* END OF ARTICLE */}
            <div className="mt-14 rounded-2xl border border-[#3197ce]/15 bg-white p-6 shadow-sm sm:p-8">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#3197ce] to-[#ce31a4] text-white">
                  <Sparkles size={21} />
                </div>

                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#3197ce]">
                    End of this story
                  </p>

                  <h3 className="mt-1 text-lg font-semibold text-[#14283d]">
                    Keep exploring new possibilities.
                  </h3>
                </div>
              </div>
            </div>

          </article>
        </div>
      </section>

      {/* SOCIAL SHARING */}
      <section className="border-y border-slate-200 bg-white/70 px-5 py-10 sm:px-8">

        <div className="mx-auto flex max-w-7xl flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#3197ce]">
              Spread the knowledge
            </span>

            <h2 className="mt-2 text-2xl font-semibold text-[#14283d]">
              Enjoyed this article?
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Share these insights with your network.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">

            <a
              href={`https://api.whatsapp.com/send?text=${encodeURIComponent(
                article.title + " https://oktacon.com/blog/" + article.slug
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-slate-200 bg-white px-5 py-3 text-xs font-semibold text-[#14283d] transition duration-300 hover:-translate-y-1 hover:border-green-500 hover:text-green-600"
            >
              WhatsApp
            </a>

            <a
              href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
                "https://oktacon.com/blog/" + article.slug
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-slate-200 bg-white px-5 py-3 text-xs font-semibold text-[#14283d] transition duration-300 hover:-translate-y-1 hover:border-[#0A66C2] hover:text-[#0A66C2]"
            >
              LinkedIn
            </a>

            <a
              href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
                "https://oktacon.com/blog/" + article.slug
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-slate-200 bg-white px-5 py-3 text-xs font-semibold text-[#14283d] transition duration-300 hover:-translate-y-1 hover:border-blue-600 hover:text-blue-600"
            >
              Facebook
            </a>

            <CopyArticleLink slug={article.slug} />

          </div>
        </div>
      </section>

      {/* RELATED ARTICLES */}
      <section className="relative overflow-hidden px-5 py-16 sm:px-8 sm:py-20">

        <div className="pointer-events-none absolute -right-20 top-20 h-60 w-60 rounded-full bg-[#3197ce]/10 blur-[90px]" />

        <div className="relative mx-auto max-w-7xl">

          <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">

            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#3197ce]">
                Keep Exploring
              </span>

              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#14283d] sm:text-4xl">
                More stories.
                <span className="text-[#ce31a4]"> More ideas.</span>
              </h2>

              <p className="mt-3 text-sm text-slate-500">
                Discover more technology and innovation insights.
              </p>
            </div>

            <Link
              href="/"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-[#3197ce] transition hover:text-[#ce31a4]"
            >
              Explore all insights

              <ArrowRight
                size={17}
                className="transition group-hover:translate-x-1"
              />
            </Link>
          </div>

          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">

            {relatedArticles.map((relatedArticle, index) => (
              <Link
                key={relatedArticle.slug}
                href={`/blog/${relatedArticle.slug}`}
                className="group relative overflow-hidden rounded-[24px] border border-slate-200 bg-white shadow-sm transition duration-500 hover:-translate-y-2 hover:border-[#3197ce]/40 hover:shadow-xl hover:shadow-[#3197ce]/10"
              >

                <div className="relative overflow-hidden">
                  <img
                    src={relatedArticle.image}
                    alt={
                      relatedArticle.imageAlt ||
                      relatedArticle.title
                    }
                    width={relatedArticle.imageWidth || 1200}
                    height={relatedArticle.imageHeight || 800}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[16/10] w-full object-cover transition duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#14283d]/40 via-transparent to-transparent opacity-60" />

                  <span className="absolute left-4 top-4 rounded-full border border-white/40 bg-white/90 px-3 py-1.5 text-[9px] font-bold uppercase tracking-wider text-[#3197ce] backdrop-blur-md">
                    {relatedArticle.category}
                  </span>

                  <span className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#3197ce] shadow-lg transition duration-300 group-hover:rotate-45 group-hover:bg-[#ce31a4] group-hover:text-white">
                    <MoveUpRight size={19} />
                  </span>
                </div>

                <div className="p-6">

                  <div className="mb-3 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                    <Clock3 size={13} />
                    {relatedArticle.read}
                  </div>

                  <h3 className="line-clamp-2 text-xl font-semibold leading-snug text-[#14283d] transition group-hover:text-[#3197ce]">
                    {relatedArticle.title}
                  </h3>

                  <p className="mt-3 line-clamp-2 text-sm leading-7 text-slate-500">
                    {relatedArticle.excerpt}
                  </p>

                  <div className="mt-6 flex items-center gap-2 border-t border-slate-100 pt-4 text-xs font-bold text-[#3197ce]">
                    Read Article
                    <ArrowRight
                      size={15}
                      className="transition group-hover:translate-x-2"
                    />
                  </div>

                </div>
              </Link>
            ))}

          </div>
        </div>
      </section>

      {/* CREATIVE CTA */}
      <section className="px-5 pb-16 sm:px-8 sm:pb-20">

        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[30px] border border-[#3197ce]/15 bg-white shadow-xl shadow-[#3197ce]/10">

          {/* Background decorations */}
          <div className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full bg-[#3197ce]/15 blur-[90px]" />

          <div className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-[#ce31a4]/10 blur-[90px]" />

          <div className="relative grid items-center gap-8 px-7 py-12 sm:px-12 sm:py-16 lg:grid-cols-[1fr_auto] lg:px-16">

            <div>

              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#3197ce]/20 bg-[#3197ce]/5 px-4 py-2">
                <Sparkles size={14} className="text-[#ce31a4]" />

                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#3197ce]">
                  Let's create something extraordinary
                </span>
              </div>

              <h2 className="max-w-2xl text-3xl font-semibold leading-tight tracking-tight text-[#14283d] sm:text-4xl lg:text-5xl">
                Have an idea?
                <span className="block text-[#3197ce]">
                  Let's make it happen.
                </span>
              </h2>

              <p className="mt-5 max-w-xl text-sm leading-7 text-slate-500 sm:text-base">
                Discover how Oktacon can help turn your ideas into meaningful digital solutions through technology and innovation.
              </p>

            </div>

            <a
              href="https://oktacon.com"
              className="group inline-flex w-fit items-center gap-3 rounded-full bg-gradient-to-r from-[#3197ce] to-[#557bd0] px-7 py-4 text-sm font-bold text-white shadow-lg shadow-[#3197ce]/20 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#ce31a4]/20"
            >
              Let's Talk

              <ArrowRight
                size={18}
                className="transition group-hover:translate-x-1"
              />
            </a>

          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="relative overflow-hidden border-t border-[#3197ce]/10 bg-white px-5 py-8 sm:px-8">

        <div className="pointer-events-none absolute right-0 top-0 h-40 w-40 rounded-full bg-[#3197ce]/5 blur-3xl" />

        <div className="relative mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 sm:flex-row">

          <Link href="/" className="transition hover:opacity-75">
            <Logo />
          </Link>

          <p className="text-center text-xs text-slate-400">
            © {new Date().getFullYear()} Oktacon. All rights reserved.
          </p>

          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#3197ce] transition hover:text-[#ce31a4]"
          >
            Oktacon Insights
            <ArrowRight size={14} />
          </Link>

        </div>
      </footer>

      <BackToTop />

    </main>
  );
}
