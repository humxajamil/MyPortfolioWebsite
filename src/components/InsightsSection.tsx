import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { insightsData } from '../data/insights';
import { InsightCategory } from '../types/portfolio';
import { useReveal } from '../hooks/useReveal';

interface InsightsSectionProps {
  onOpenArticle: (slug: string) => void;
}

const categories: ('All' | InsightCategory)[] = [
  'All',
  'Google Ads',
  'Meta Advertising',
  'Growth Marketing',
  'SEO',
  'Marketing Analytics',
  'AI in Digital Marketing',
  'Conversion Optimization',
];

export function InsightsSection({ onOpenArticle }: InsightsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | InsightCategory>('All');
  const { ref, visible } = useReveal<HTMLElement>();

  const filtered =
    selectedCategory === 'All'
      ? insightsData
      : insightsData.filter((a) => a.category === selectedCategory);

  return (
    <section
      id="insights"
      ref={ref}
      aria-labelledby="insights-heading"
      className="surface-light bg-[#F5F4F0] py-24 text-[#141413] md:py-32"
    >
      <div className="mx-auto max-w-[1800px] px-6 md:px-10 lg:px-12">
        <div
          className={`flex flex-col justify-between gap-6 border-b border-[#D6D4CC] pb-10 lg:flex-row lg:items-end reveal-up ${
            visible ? 'is-visible' : ''
          }`}
        >
          <div>
            <p className="font-mono text-xs text-[#641722]">09. Insights &amp; Notes</p>
            <h2
              id="insights-heading"
              className="mt-4 max-w-2xl font-display text-[clamp(2rem,3.6vw,3.15rem)] font-semibold leading-[1.08] tracking-[-0.025em]"
            >
              Clear writing on marketing systems, ads, SEO, and analytics.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#575652]">
            Thoughts, strategies, and practical insights on performance marketing, digital
            advertising, analytics, and emerging technologies.
          </p>
        </div>

        {/* Filter Bar */}
        <div
          className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 border-b border-[#D6D4CC] pb-5"
          role="tablist"
          aria-label="Filter insights by topic"
        >
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className={`relative pb-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'text-[#141413] after:absolute after:inset-x-0 after:-bottom-1 after:h-[1.5px] after:bg-[#141413]'
                    : 'text-[#575652] hover:text-[#141413]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Editorial Article List */}
        {filtered.length === 0 ? (
          <div className="py-16 text-center">
            <p className="text-base text-[#575652]">
              No draft articles added yet under <span className="font-medium text-[#141413]">{selectedCategory}</span>.
            </p>
            <button
              type="button"
              onClick={() => setSelectedCategory('All')}
              className="mt-4 text-sm font-semibold text-[#141413] underline underline-offset-4 hover:text-[#641722]"
            >
              Show all insights
            </button>
          </div>
        ) : (
          <div className="divide-y divide-[#D6D4CC]">
            {filtered.map((article) => (
              <article
                key={article.slug}
                className="group grid grid-cols-1 gap-6 py-9 md:grid-cols-12 md:items-baseline md:gap-8"
              >
                <div className="md:col-span-3">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-[#575652]">
                    <span className="text-[#641722]">{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readingTime}</span>
                  </div>
                  <p className="mt-1.5 font-mono text-[11px] text-[#575652]">
                    {article.publishDate ? article.publishDate : article.status}
                  </p>
                </div>

                <div className="md:col-span-7">
                  <h3 className="font-display text-xl font-semibold tracking-tight text-[#141413] transition-colors group-hover:text-[#641722] md:text-2xl">
                    <a
                      href={`/insights/${article.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onOpenArticle(article.slug);
                      }}
                    >
                      {article.title}
                    </a>
                  </h3>
                  <p className="mt-2.5 max-w-2xl text-sm leading-[1.7] text-[#575652] md:text-[0.95rem]">
                    {article.excerpt}
                  </p>
                </div>

                <div className="md:col-span-2 md:text-right">
                  <a
                    href={`/insights/${article.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onOpenArticle(article.slug);
                    }}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#141413] transition-colors hover:text-[#641722] whitespace-nowrap shrink-0"
                  >
                    Read note
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
