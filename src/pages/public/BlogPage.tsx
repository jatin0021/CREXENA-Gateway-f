import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { PageHeroBanner } from '../../components/public/PageHeroBanner';
import { PageSeo } from '../../components/public/PageSeo';
import { PublicCtaBand } from '../../components/public/PublicCtaBand';
import { Badge, Button, Card } from '../../components/ui';
import { blogArticles, BlogArticle } from '../../data/publicContent';

const blogCategories: Array<'All' | BlogArticle['category']> = [
  'All',
  'Architecture',
  'Security',
  'Developers',
  'Product',
];

export function BlogPage(): JSX.Element {
  const { slug } = useParams<{ slug?: string }>();
  const [category, setCategory] = useState<'All' | BlogArticle['category']>('All');

  if (slug) {
    const article = blogArticles.find((a) => a.slug === slug);
    if (!article) {
      return (
        <div className="mx-auto max-w-3xl px-4 pt-32 pb-20 text-center">
          <h1 className="text-2xl font-extrabold">Article Not Found</h1>
          <Link to="/blog" className="mt-4 inline-block">
            <Button variant="primary">Back to Engineering Blog</Button>
          </Link>
        </div>
      );
    }

    return (
      <div>
        <PageSeo
          title={`${article.title} — CREXENA Blog`}
          description={article.excerpt}
          path={`/blog/${article.slug}`}
        />
        <PageHeroBanner
          badge={`${article.category} · ${article.readTime}`}
          title={article.title}
          description={`Published ${article.publishedAt} · ${article.excerpt}`}
        />

        <article className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
          <Link
            to="/blog"
            className="mb-8 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--brand-text)] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to All Articles
          </Link>

          <div className="space-y-6">
            {article.sections.map((sec) => (
              <section
                key={sec.heading}
                className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-6 shadow-sm"
              >
                <h2 className="text-xl font-extrabold text-[var(--text-primary)]">{sec.heading}</h2>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {sec.body}
                </p>
              </section>
            ))}
          </div>
        </article>

        <PublicCtaBand />
      </div>
    );
  }

  const filtered =
    category === 'All'
      ? blogArticles
      : blogArticles.filter((a) => a.category === category);

  return (
    <div>
      <PageSeo
        title="Engineering & Product Blog — Crypto Gateway Architecture"
        description="Technical articles on double-entry crypto accounting, multi-network stablecoin isolation, maker-checker 2FA payouts, and idempotent APIs."
        path="/blog"
      />
      <PageHeroBanner
        badge="Engineering & Product Blog"
        title="Inside CREXENA Architecture"
        description="Technical deep dives on double-entry accounting, multi-chain token isolation, idempotent APIs, and payout governance."
      />

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap gap-2 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] px-5 py-4 shadow-[0_12px_30px_-20px_rgba(5,35,28,0.18)]">
          {blogCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all ${
                category === cat
                  ? 'bg-[#00674F] text-white shadow-sm'
                  : 'border border-[var(--border-color)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:border-[#00674F]/50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {filtered.map((article) => (
            <Card
              key={article.slug}
              title={article.title}
              subtitle={`${article.publishedAt} · ${article.readTime}`}
              action={<Badge variant="info">{article.category}</Badge>}
              className="transition-all duration-200 hover:-translate-y-0.5 hover:border-[#00674F]/45"
            >
              <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                {article.excerpt}
              </p>
              <div className="mt-5">
                <Link to={`/blog/${article.slug}`}>
                  <Button variant="outline" size="sm" rightIcon={<ArrowRight className="h-3.5 w-3.5" />}>
                    Read Article
                  </Button>
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <PublicCtaBand />
    </div>
  );
}
