import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { articles, bySlug } from "@/components/sites/arol/content";
import { ArticlePage } from "@/components/sites/arol/ArticlePage";

export const dynamicParams = false;

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const a = bySlug((await params).slug);
  if (!a) return {};
  const image = "img" in a.cover ? `sites/arol/img/${a.cover.img}` : "sites/arol/img/arol-hero.jpg";
  return {
    title: `${a.title} · Blog d'Arol Djoutsop`,
    description: a.excerpt.replace(/…$/, "."),
    openGraph: { title: a.title, description: a.excerpt, images: [image], type: "article", locale: "fr_FR" },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const a = bySlug((await params).slug);
  if (!a) notFound();
  return <ArticlePage a={a} />;
}
