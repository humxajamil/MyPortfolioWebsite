import { useEffect } from 'react';
import { siteConfig } from '../config/siteConfig';

interface BreadcrumbItem {
  name: string;
  url: string;
}

interface ArticleSchemaInput {
  headline: string;
  description: string;
  url: string;
  datePublished?: string;
  category: string;
}

interface SeoHeadProps {
  title: string;
  description: string;
  path?: string;
  type?: 'website' | 'article';
  breadcrumbs?: BreadcrumbItem[];
  article?: ArticleSchemaInput;
  includeProfessionalService?: boolean;
}

function upsertMeta(selector: string, attrName: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector(selector) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href: string) {
  let link = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export function SeoHead({
  title,
  description,
  path = '/',
  type = 'website',
  breadcrumbs,
  article,
  includeProfessionalService = false,
}: SeoHeadProps) {
  const breadcrumbsKey = breadcrumbs ? JSON.stringify(breadcrumbs) : '';
  const articleKey = article ? JSON.stringify(article) : '';

  useEffect(() => {
    document.title = title;

    const normalizedPath = path.startsWith('/') ? path : `/${path}`;
    const canonicalUrl = `${siteConfig.websiteUrl.replace(/\/$/, '')}${normalizedPath}`;

    upsertMeta('meta[name="description"]', 'name', 'description', description);
    upsertMeta('meta[property="og:type"]', 'property', 'og:type', type);
    upsertMeta('meta[property="og:title"]', 'property', 'og:title', title);
    upsertMeta('meta[property="og:description"]', 'property', 'og:description', description);
    upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    upsertMeta('meta[property="og:site_name"]', 'property', 'og:site_name', siteConfig.brandName);
    upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);
    upsertCanonical(canonicalUrl);

    // Optional Google Search Console verification tag from central config
    if (siteConfig.integrations.googleSearchConsoleToken) {
      upsertMeta(
        'meta[name="google-site-verification"]',
        'name',
        'google-site-verification',
        siteConfig.integrations.googleSearchConsoleToken
      );
    }

    // Build dynamic JSON-LD graph
    const graph: Record<string, unknown>[] = [
      {
        '@type': 'Person',
        '@id': `${siteConfig.websiteUrl}/#person`,
        name: siteConfig.fullName,
        alternateName: siteConfig.brandName,
        jobTitle: siteConfig.role,
        url: `${siteConfig.websiteUrl}/`,
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Lahore',
          addressCountry: 'PK',
        },
        sameAs: siteConfig.socials.map((s) => s.url).filter(Boolean),
      },
      {
        '@type': 'WebSite',
        '@id': `${siteConfig.websiteUrl}/#website`,
        url: `${siteConfig.websiteUrl}/`,
        name: siteConfig.brandName,
        description: siteConfig.seo.defaultDescription,
        publisher: { '@id': `${siteConfig.websiteUrl}/#person` },
      },
    ];

    if (includeProfessionalService) {
      graph.push({
        '@type': 'ProfessionalService',
        '@id': `${siteConfig.websiteUrl}/#service`,
        name: `${siteConfig.fullName} — Growth & Performance Marketing`,
        url: `${siteConfig.websiteUrl}/`,
        areaServed: 'Worldwide',
        serviceType: [
          'Growth Marketing',
          'Google Ads Strategy',
          'Meta Ads Planning',
          'Search Engine Optimization',
          'Marketing Analytics',
          'Conversion Optimization',
          'AI Marketing Automation',
        ],
        provider: { '@id': `${siteConfig.websiteUrl}/#person` },
      });
    }

    if (breadcrumbs && breadcrumbs.length > 0) {
      graph.push({
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbs.map((crumb, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: crumb.name,
          item: crumb.url,
        })),
      });
    }

    if (article && article.datePublished) {
      graph.push({
        '@type': 'Article',
        headline: article.headline,
        description: article.description,
        mainEntityOfPage: article.url,
        articleSection: article.category,
        datePublished: article.datePublished,
        author: { '@id': `${siteConfig.websiteUrl}/#person` },
        publisher: { '@id': `${siteConfig.websiteUrl}/#person` },
      });
    }

    let scriptEl = document.head.querySelector('#ld-json-dynamic') as HTMLScriptElement | null;
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = 'ld-json-dynamic';
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }
    scriptEl.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': graph,
    });
  }, [title, description, path, type, breadcrumbsKey, articleKey, includeProfessionalService]);

  return null;
}
