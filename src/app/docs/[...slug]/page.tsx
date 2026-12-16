import { notFound } from "next/navigation";
import Article from "@/documentation/Article";
import { docsArticles, docHref, getDocArticle } from "@/documentation/content";
import { pageMetadata } from "@/lib/seo";

type DocPageProps = { params: Promise<{ slug: string[] }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return docsArticles.map((article) => ({ slug: article.slug.split("/") }));
}

export async function generateMetadata({ params }: DocPageProps) {
  const { slug } = await params;
  const article = getDocArticle(slug.join("/"));
  if (!article) notFound();
  return pageMetadata({ title: article.title, description: article.summary, path: docHref(article) });
}

export default async function DocPage({ params }: DocPageProps) {
  const { slug } = await params;
  const article = getDocArticle(slug.join("/"));
  if (!article) notFound();
  return <Article article={article} />;
}
