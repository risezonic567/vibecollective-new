import Link from "next/link";
import { notFound } from "next/navigation";
import { blogs } from "../../../data/blogs";
import { destinations } from "../../../data/destinations";
import { BlogCard } from "../../../components/BlogCard";
import { ArticleShareLinks } from "../../../components/ArticleShareLinks";

function findArticle(slug) {
  return blogs.find(article => article.slug === slug) ?? null;
}

function formatDate(date) {
  return new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "long", year: "numeric" }).format(new Date(`${date}T00:00:00`));
}

export async function generateStaticParams() {
  return blogs.map(article => ({ slug: article.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = findArticle(slug);
  if (!article) return { title: "Article not found | [COMPANY NAME]", description: "We could not find that travel article.", robots: { index: false, follow: true } };
  const title = `${article.title} | [COMPANY NAME] Travel Blog`;
  return {
    title,
    description: article.excerpt,
    alternates: { canonical: `/blog/${article.slug}` },
    openGraph: { title, description: article.excerpt, type: "article", publishedTime: new Date(`${article.date}T00:00:00Z`).toISOString(), authors: [article.author] },
  };
}

export default async function BlogArticlePage({ params }) {
  const { slug } = await params;
  const article = findArticle(slug);
  if (!article) notFound();
  const destination = destinations.find(item => item.slug === article.relatedDestinationSlug);
  const related = blogs.filter(item => item.slug !== article.slug)
    .sort((a, b) => Number(b.relatedDestinationSlug === article.relatedDestinationSlug) - Number(a.relatedDestinationSlug === article.relatedDestinationSlug)
      || Number(b.category === article.category) - Number(a.category === article.category)
      || new Date(b.date) - new Date(a.date))
    .slice(0, 3);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    datePublished: new Date(`${article.date}T00:00:00Z`).toISOString(),
    author: { "@type": "Person", name: article.author },
    articleSection: article.category,
    timeRequired: `PT${Number.parseInt(article.readTime, 10)}M`,
  };

  return <><div>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    <article>
      <header className="border-b border-lightblue bg-bgsoft py-10 md:py-14"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><nav className="mb-5 flex flex-wrap items-center gap-2 text-sm text-sky" aria-label="Breadcrumb"><Link className="min-h-11 py-2 text-navy hover:text-sky" href="/">Home</Link><span aria-hidden="true">/</span><Link className="min-h-11 py-2 text-navy hover:text-sky" href="/blog">Blog</Link><span aria-hidden="true">/</span><span aria-current="page" className="text-navy">{article.title}</span></nav><p className="text-sm font-semibold text-sky">{article.category} <span aria-hidden="true">·</span> {formatDate(article.date)} <span aria-hidden="true">·</span> {article.readTime}</p><h1 className="mt-3 max-w-4xl font-heading text-4xl font-semibold leading-tight text-navy md:text-5xl lg:text-6xl">{article.title}</h1><p className="mt-4 text-base text-sky">By <span className="font-semibold text-navy">{article.author}</span></p></div></header>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 md:py-12 lg:px-8"><div className="flex min-h-64 items-end rounded-2xl border border-lightblue bg-lightblue p-5 text-sm text-sky md:min-h-[28rem]">{article.title} cover photo</div></div>

      <div className="mx-auto grid max-w-7xl gap-10 px-4 pb-12 sm:px-6 md:grid-cols-[minmax(0,3fr)_minmax(16rem,1fr)] lg:gap-16 lg:px-8"><div className="max-w-3xl"><div className="space-y-6 text-lg leading-relaxed text-navy">{article.content.map((block, index) => {
        if (block.type === "h2") return <h2 key={`${block.type}-${index}`} className="pt-4 font-heading text-2xl font-semibold leading-tight text-navy md:text-3xl">{block.text}</h2>;
        if (block.type === "ul") return <ul key={`${block.type}-${index}`} className="list-disc space-y-2 pl-6 marker:text-sky">{block.items.map(item => <li key={item}>{item}</li>)}</ul>;
        return <p key={`${block.type}-${index}`}>{block.text}</p>;
      })}</div><div className="mt-8 border-t border-lightblue pt-6"><ArticleShareLinks title={article.title} slug={article.slug} /></div></div>

      <aside className="self-start rounded-2xl border border-lightblue bg-bgsoft p-5 shadow-sm md:sticky md:top-6"><p className="text-sm font-semibold uppercase tracking-wide text-sky">Plan this trip</p><h2 className="mt-2 font-heading text-2xl font-semibold text-navy">{destination?.name ?? "Explore India"}</h2><p className="mt-2 text-base leading-relaxed text-sky">Turn this guide into a holiday with a route and stay that fit your plans.</p><Link href={destination ? `/holidays/${destination.slug}-holiday-packages` : "/destinations"} className="mt-4 inline-flex min-h-12 w-full items-center justify-center rounded-lg bg-sky px-5 py-3 text-base font-semibold text-white transition duration-300 hover:bg-skyDark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky">View holiday packages</Link></aside></div>
    </article>

    <section className="bg-bgsoft py-12 md:py-16"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><div className="mb-8"><h2 className="font-heading text-3xl font-semibold text-navy md:text-4xl">Related articles</h2><p className="mt-2 text-lg text-sky">More ideas for your next India trip.</p></div><div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">{related.map(item => <BlogCard key={item.slug} article={item} />)}</div></div></section>
  </div></>;
}
