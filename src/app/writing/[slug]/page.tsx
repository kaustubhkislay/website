import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Fragment } from "react";
import { articles } from "../articles";
import "./article.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }));
}

type ArticlePageProps = { params: Promise<{ slug: string }> };

async function getArticle(params: ArticlePageProps["params"]) {
  const { slug } = await params;
  return articles.find((article) => article.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const article = await getArticle(params);
  const path = `/writing/${article.slug}`;
  const authors = "authors" in article ? article.authors : undefined;
  const names = Array.isArray(authors) ? authors.map(({ name }) => name).join(" and ") : authors;
  return {
    title: article.title,
    description: names ? `${article.title} by ${names}.` : article.title,
    ...(Array.isArray(authors) && { authors }),
    alternates: { canonical: path },
    openGraph: {
      type: "article", title: article.title, url: path,
      publishedTime: article.published.length === 10 ? article.published : undefined,
    },
  };
}

function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: date.length === 10 ? "numeric" : undefined,
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(date));
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const article = await getArticle(params);
  const Content = article.default;
  return (
    <main className="mx-auto max-w-[720px] px-6 pt-12 pb-20 sm:pt-16">
      <Link href="/writing" className="text-sm text-accent underline underline-offset-2 hover:text-accent-hover">&lt;back</Link>
      <article>
        <header className="mt-8 mb-9">
          <h1 className="text-3xl font-bold tracking-tight text-text leading-tight sm:text-4xl">{article.title}</h1>
          {"authors" in article && (
            <p className="mt-4 text-base text-text">
              {typeof article.authors === "string" ? article.authors : article.authors.map(({ name, url }, index) => (
                <Fragment key={name}>
                  {index > 0 && " and "}
                  {url ? <a href={url} className="text-accent underline underline-offset-2 hover:text-accent-hover">{name}</a> : name}
                </Fragment>
              ))}
            </p>
          )}
          <p className="mt-1 text-sm text-text-muted">
            <time dateTime={article.published}>{formatDate(article.published)}</time>
            {"publication" in article && (
              <>
                {" · "}
                <a href={article.originalUrl} className="text-accent underline underline-offset-2 hover:text-accent-hover">{article.publication}</a>
              </>
            )}
          </p>
        </header>
        <div className="article-body"><Content /></div>
      </article>
    </main>
  );
}
