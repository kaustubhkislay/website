import { BASE_URL, projectUrls } from "../site";
import { articleHref, listedArticles, publications } from "../writing/articles";

export const dynamic = "force-static";

export function GET() {
  const lines = [
    "# Kaustubh Kislay",
    "",
    "> Kaustubh Kislay works on AI policy research, writing, and advocacy to reduce risks from transformative AI.",
    "",
    "## Site",
    "",
    `- [Homepage](${BASE_URL}/) — Biography and contact links.`,
    `- [Writing](${BASE_URL}/writing) — Articles and research publications.`,
    "",
    "## Articles",
    "",
    ...listedArticles.map((article) =>
      `- [${article.title}](${BASE_URL}${articleHref(article)})${"pdfPath" in article ? " (PDF)" : ""}`
    ),
    "",
    "## Publications",
    "",
    ...publications.map(({ title, href }) => `- [${title}](${href})`),
    "",
    "## Projects",
    "",
    ...Object.entries(projectUrls).map(([name, url]) => `- [${name}](${url})`),
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
