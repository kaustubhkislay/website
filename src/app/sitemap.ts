import type { MetadataRoute } from "next";
import { BASE_URL } from "./site";
import { articleHref, listedArticles } from "./writing/articles";

export default function sitemap(): MetadataRoute.Sitemap {
  const dates: Record<string, string> = JSON.parse(process.env.SITEMAP_ARTICLE_DATES ?? "{}");
  return [
    {
      url: `${BASE_URL}/`,
      lastModified: process.env.SITEMAP_HOME_LASTMOD,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${BASE_URL}/writing`,
      lastModified: process.env.SITEMAP_WRITING_LASTMOD,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    ...listedArticles.map((article) => ({
      url: `${BASE_URL}${articleHref(article)}`,
      lastModified: dates[article.slug] || undefined,
    })),
  ];
}
