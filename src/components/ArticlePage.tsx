import { ArrowLeft, ArrowUpRight, ChevronRight } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { insightsData } from '../data/insights';
import { InsightArticle } from '../types/portfolio';
import { SeoHead } from './SeoHead';

interface ArticlePageProps {
  article: InsightArticle;
  onBackHome: (sectionId?: string) => void;
  onOpenArticle: (slug: string) => void;
}

export function ArticlePage({
  article,
  onBackHome,
  onOpenArticle,
}: ArticlePageProps) {
  const related = insightsData.filter((a) => a.slug !== article.slug).slice(0, 3);
  const articleUrl = `${siteConfig.websiteUrl}/insights/${article.slug}`;

  return (
    <article className="surface-light min-h-screen bg-[#F5F4F0] pt-16 text-[#141413]">
      <SeoHead
        title={`${article.title} – ${siteConfig.brandName}`}
        description={article.excerpt}
        path={`/insights/${article.slug}`}
        type="article"
        breadcrumbs={[
          { name: 'Home', url: `${siteConfig.websiteUrl}/` },
          { name: 'Insights', url: `${siteConfig.websiteUrl}/#insights` },
          { name: article.title, url: articleUrl },
        ]}
        article={
          article.publishDate
            ? {
                headline: article.title,
                description: article.excerpt,
                url: articleUrl,
                datePublished: article.publishDate,
                category: article.category,
              }
            : undefined
        }
      />

      {/* Article Header */}
      <header className="border-b border-[#D6D4CC] bg-[#F5F4F0] py-14 md:py-20">
        <div className="mx-auto max-w-[920px] px-6 md:px-10">
          <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-xs text-[#575652]">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onBackHome('home');
              }}
              className="hover:text-[#141413]"
            >
              Home
            </a>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <a
              href="/#insights"
              onClick={(e) => {
                e.preventDefault();
                onBackHome('insights');
              }}
              className="hover:text-[#141413]"
            >
              Insights
            </a>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="truncate text-[#141413]">{article.title}</span>
          </nav>

          <button
            type="button"
            onClick={() => onBackHome('insights')}
            className="mb-8 inline-flex items-center gap-2 text-sm text-[#575652] transition-colors hover:text-[#141413]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to insights
          </button>

          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-[#575652]">
            <span className="text-[#641722]">{article.category}</span>
            <span aria-hidden="true">·</span>
            <span>{article.readingTime}</span>
            <span aria-hidden="true">·</span>
            <span>{article.publishDate ? article.publishDate : article.status}</span>
          </div>

          <h1 className="mt-5 font-display text-[clamp(2rem,4.2vw,3.3rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-[#141413]">
            {article.title}
          </h1>

          <p className="mt-6 text-lg leading-[1.65] text-[#575652]">
            {article.excerpt}
          </p>

          <div className="mt-8 border-t border-[#D6D4CC] pt-4 text-xs text-[#575652]">
            Written by <span className="font-semibold text-[#141413]">{siteConfig.fullName}</span>
            {!article.publishDate && (
              <>
                {' '}
                · Editable draft framework (not yet dated as published)
              </>
            )}
          </div>
        </div>
      </header>

      {/* Reading Body */}
      <div className="py-14 md:py-20">
        <div className="mx-auto max-w-[920px] px-6 md:px-10">
          <div className="max-w-[68ch] space-y-12">
            {article.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-display text-2xl font-semibold tracking-tight text-[#141413]">
                  {section.heading}
                </h2>
                <div className="mt-4 space-y-4 text-base leading-[1.82] text-[#2B2B28]">
                  {section.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>
                {section.bullets && (
                  <ul className="mt-5 space-y-2.5">
                    {section.bullets.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-base leading-[1.7] text-[#2B2B28]"
                      >
                        <span
                          className="mt-3 h-px w-3.5 shrink-0 bg-[#641722]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            <section className="border-y border-[#D6D4CC] py-8">
              <h2 className="font-mono text-xs text-[#641722]">Key Takeaways</h2>
              <ul className="mt-4 space-y-2.5">
                {article.keyTakeaways.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-base font-medium leading-[1.65] text-[#141413]"
                  >
                    <span
                      className="mt-3 h-px w-3.5 shrink-0 bg-[#141413]"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </div>

      {/* Related Articles */}
      <aside className="bg-[#080808] py-16 text-[#F4F3EF]">
        <div className="mx-auto max-w-[920px] px-6 md:px-10">
          <p className="font-mono text-xs text-[#8B1E2D]">Continue Reading</p>
          <div className="mt-6 divide-y divide-[#262624]">
            {related.map((item) => (
              <a
                key={item.slug}
                href={`/insights/${item.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onOpenArticle(item.slug);
                }}
                className="group flex items-baseline justify-between gap-6 py-5"
              >
                <div>
                  <span className="font-mono text-xs text-[#A3A39D]">{item.category}</span>
                  <h3 className="mt-1 font-display text-lg font-medium text-[#F4F3EF] transition-colors group-hover:text-[#8B1E2D] md:text-xl">
                    {item.title}
                  </h3>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#A3A39D] group-hover:text-[#8B1E2D]" />
              </a>
            ))}
          </div>
        </div>
      </aside>
    </article>
  );
}
