import { InsightArticle } from '../types/portfolio';

/**
 * Editable Insights & Articles Repository
 * ---------------------------------------
 * NOTE: Entries below are structured editorial frameworks / drafts rather than
 * fabricated research reports or backdated published posts. Replace text, set
 * status: 'Published', and add a real publishDate (YYYY-MM-DD) when publishing.
 */
export const insightsData: InsightArticle[] = [
  {
    slug: 'structuring-google-search-campaigns-by-intent',
    title: 'Structuring Google Search Campaigns Around Search Intent',
    category: 'Google Ads',
    status: 'Editorial Draft',
    publishDate: '',
    readingTime: '5 min read',
    excerpt:
      'A practical guide to grouping keywords by buyer intent so ad copy, bidding logic, and landing pages stay closely aligned.',
    sections: [
      {
        heading: 'Why Intent Matters More Than Keyword Volume',
        paragraphs: [
          'Two keywords can share similar words while representing very different moments in a buyer’s thinking. Someone searching for "digital marketing definition" is exploring a concept, whereas someone searching for "hire Google Ads consultant Lahore" is actively comparing providers.',
          'When both queries sit in the same ad group, messaging turns vague and budget spreads unevenly across very different levels of commercial readiness.',
        ],
      },
      {
        heading: 'A Clean Three-Tier Grouping Framework',
        paragraphs: [
          'Keeping structure simple prevents over-segmentation while still preserving clarity in reporting:',
        ],
        bullets: [
          'High-intent commercial queries focused directly on your service or product category.',
          'Comparison and evaluation queries where proof, process transparency, and clarity help prospects decide.',
          'Brand queries separated cleanly so reporting never mixes existing recognition with new discovery.',
        ],
      },
      {
        heading: 'Protecting Relevance After Launch',
        paragraphs: [
          'Structure sets the foundation, but search term reviews keep it healthy. Reviewing actual triggered queries regularly lets you promote helpful themes and exclude mismatched intent before small leaks compound.',
        ],
      },
    ],
    keyTakeaways: [
      'Group ad sets around shared user intent, not just shared root words.',
      'Align landing page headlines directly with the promise inside the ad.',
      'Maintain negative keyword lists as an ongoing editorial habit.',
    ],
  },
  {
    slug: 'creative-testing-principles-for-meta-ads',
    title: 'Creative Testing Principles for Clearer Meta Ads Learning',
    category: 'Meta Advertising',
    status: 'Editorial Draft',
    publishDate: '',
    readingTime: '4 min read',
    excerpt:
      'How testing distinct message angles and visual hooks systematically produces more useful insights than tweaking button colors.',
    sections: [
      {
        heading: 'Start With the Message Angle, Not Micro-Tweaks',
        paragraphs: [
          'Small visual changes rarely answer big strategic questions. When testing paid social creatives on realistic budgets, meaningful differences in problem framing, proof, or opening hook teach far more than changing a border shade.',
        ],
      },
      {
        heading: 'Four Reusable Creative Angles',
        paragraphs: [
          'A balanced testing slate pulls from distinct reasons a reader might pause and care:',
        ],
        bullets: [
          'Problem clarity: naming a specific frustration the audience immediately recognizes.',
          'Process transparency: showing how the service or approach actually works step by step.',
          'Myth versus reality: calmly correcting a common misconception in plain language.',
          'Direct comparison: contrasting an unstructured approach against a thoughtful alternative.',
        ],
      },
      {
        heading: 'Documenting What You Learn',
        paragraphs: [
          'Consistent naming conventions turn Ads Manager into a clean notebook. Recording angle, format, and hook style lets you review patterns across months rather than guessing why an ad stopped resonating.',
        ],
      },
    ],
    keyTakeaways: [
      'Test genuinely distinct concepts before refining small design details.',
      'Design for mobile feeds where clarity and contrast matter within seconds.',
      'Keep naming consistent so results remain easy to interpret later.',
    ],
  },
  {
    slug: 'technical-seo-fundamentals-for-service-sites',
    title: 'Technical SEO Fundamentals Every Service Website Should Check',
    category: 'SEO',
    status: 'Editorial Draft',
    publishDate: '',
    readingTime: '5 min read',
    excerpt:
      'A calm checklist covering crawlability, metadata hygiene, semantic headings, internal linking, and structured data essentials.',
    sections: [
      {
        heading: 'Make Structure Effortless to Understand',
        paragraphs: [
          'Technical SEO is less about hidden tricks and more about removing avoidable confusion. When a site has clean URLs, one descriptive H1 per page, logical H2–H3 subheadings, and accurate canonical tags, both visitors and search engines read it faster.',
        ],
      },
      {
        heading: 'Core Baseline Checks',
        paragraphs: [
          'Before investing heavily in new articles, verify that the foundation is healthy:',
        ],
        bullets: [
          'Robots.txt permits crawling of public pages and points clearly to your XML sitemap.',
          'Every important page carries a unique title tag and plain-language meta description.',
          'Images use descriptive ALT text, sensible dimensions, and clean loading behavior.',
          'Structured data accurately reflects real content (Person, WebSite, BreadcrumbList, Article).',
        ],
      },
      {
        heading: 'Verify Inside Google Search Console',
        paragraphs: [
          'Once connected, Search Console turns guesswork into concrete diagnostics—highlighting indexing gaps, mobile usability issues, and the actual search phrases bringing impressions.',
        ],
      },
    ],
    keyTakeaways: [
      'Fix crawl, metadata, and hierarchy basics before scaling content production.',
      'Never use duplicate generic titles across distinct service or case study pages.',
      'Keep schema markup honest and synchronized with visible page content.',
    ],
  },
  {
    slug: 'measuring-meaningful-metrics-in-ga4',
    title: 'Measuring Meaningful Marketing Signals Instead of Vanity Metrics',
    category: 'Marketing Analytics',
    status: 'Editorial Draft',
    publishDate: '',
    readingTime: '4 min read',
    excerpt:
      'How a short measurement plan and strict UTM naming habits make Google Analytics 4 reporting far easier to trust and act on.',
    sections: [
      {
        heading: 'Start With Decisions, Not Dashboards',
        paragraphs: [
          'A dashboard packed with twenty charts often creates hesitation instead of clarity. Before configuring events inside GA4 or building a Looker Studio report, write down the three to five questions the business actually needs answered each week.',
        ],
      },
      {
        heading: 'Clean Attribution Begins With UTM Discipline',
        paragraphs: [
          'Inconsistent campaign links fragment reporting instantly. Agree on lowercase naming across source, medium, and campaign parameters and store them in one shared sheet so paid social, newsletters, and partner links stay cleanly grouped.',
        ],
      },
      {
        heading: 'Pair Numbers With Context',
        paragraphs: [
          'Analytics explains what happened and where visitors left—it does not always explain why. Combining quantitative trends with honest landing page reviews produces stronger hypotheses than looking at tables in isolation.',
        ],
      },
    ],
    keyTakeaways: [
      'Track a focused set of meaningful conversion actions accurately.',
      'Standardize lowercase UTM parameters across every non-organic channel.',
      'Design reports around next decisions rather than displaying raw exports.',
    ],
  },
  {
    slug: 'practical-ai-workflows-for-marketing-teams',
    title: 'Practical AI Workflows That Support Marketing Judgment',
    category: 'AI in Digital Marketing',
    status: 'Editorial Draft',
    publishDate: '',
    readingTime: '4 min read',
    excerpt:
      'Where generative AI genuinely saves time in research, outlining, and documentation—and where human thinking must remain in charge.',
    sections: [
      {
        heading: 'Use AI to Reduce Blank-Page Friction',
        paragraphs: [
          'AI tools are strongest when accelerating structured work: grouping raw research notes, stress-testing content outlines, summarizing recurring customer questions, and turning messy campaign notes into clean briefs.',
        ],
      },
      {
        heading: 'Keep Strategy and Fact-Checking Human',
        paragraphs: [
          'Blindly publishing generated drafts leads to generic, repetitive messaging and occasional factual errors. Authentic brand voice, real customer insight, ethical claims, and final verification always require human review.',
        ],
        bullets: [
          'Good fit: clustering keyword themes, preparing draft SOP checklists, organizing meeting summaries.',
          'Needs close review: positioning statements, ad copy nuances, technical SEO guidance.',
          'Never delegate blindly: verifying metrics, citing claims, or making final strategic trade-offs.',
        ],
      },
    ],
    keyTakeaways: [
      'Treat AI as a structured assistant for synthesis and speed, not a substitute for thinking.',
      'Document repeatable prompts with clear constraints and tone guidelines.',
      'Verify every claim and edit for natural human clarity before publishing.',
    ],
  },
  {
    slug: 'landing-page-clarity-and-conversion-friction',
    title: 'Landing Page Clarity: Removing Small Sources of Conversion Friction',
    category: 'Conversion Optimization',
    status: 'Template Framework',
    publishDate: '',
    readingTime: '5 min read',
    excerpt:
      'A straightforward framework for reviewing above-the-fold clarity, message match, visual hierarchy, and inquiry form usability.',
    sections: [
      {
        heading: 'Answer Three Questions Immediately',
        paragraphs: [
          'When someone lands from a search ad, social post, or referral link, they want fast orientation: What is this? Who is it for? What should I do next? If those answers require heavy scrolling or decoding jargon, attention fades quickly.',
        ],
      },
      {
        heading: 'Practical Friction Audit Points',
        paragraphs: [
          'Before redesigning an entire page, look closely at simpler high-leverage fixes:',
        ],
        bullets: [
          'Match the headline closely to the wording and expectation of the referring link.',
          'Reduce form fields to only what is genuinely needed to start a useful conversation.',
          'Keep contrast high, font sizes comfortable on mobile, and navigation distractions minimal.',
          'Place credible proof—real work examples, clear process, transparent credentials—close to the call to action.',
        ],
      },
    ],
    keyTakeaways: [
      'Clarity beats clever slogans on high-intent landing pages.',
      'Ask only for essential details inside initial contact forms.',
      'Audit mobile ergonomics first before assuming traffic quality is the problem.',
    ],
  },
];
