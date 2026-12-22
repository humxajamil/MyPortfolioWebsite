import { Project } from '../types/portfolio';

export const projectsData: Project[] = [
  {
    id: 'google-search-ads',
    index: '01',
    slug: 'google-search-ads-campaign-strategy',
    title: 'Google Search Ads Campaign Strategy',
    category: 'Paid Search',
    label: 'Practice Project',
    shortSummary:
      'Structured search campaign blueprint organizing high-intent keywords, ad groups, negative keyword layers, and message-matched landing page recommendations.',
    image: '/src/assets/images/case_google_ads_1797925182575.jpg',
    imageAlt:
      'Minimalist matte obsidian blocks aligned in perspective with a crisp shaft of light representing structured search intent pathways.',
    aspectTone: 'dark',
    year: 'Editable Entry',
    overview:
      'A practice campaign blueprint designed to demonstrate disciplined Google Search Ads architecture from keyword intent segmentation through responsive search ad copywriting and conversion tracking setup.',
    businessChallenge:
      'Service businesses frequently run broad search campaigns without clear intent separation, leading to irrelevant clicks, mismatched ad copy, and unclear reporting on which queries drive qualified inquiries.',
    marketingObjectives: [
      'Separate transactional, commercial, and informational search intent into structured campaigns.',
      'Build tightly themed ad groups so ad headlines reflect the exact problem a searcher is trying to solve.',
      'Establish a baseline negative keyword framework to reduce wasted impressions.',
      'Map clear conversion events before launching media spend.',
    ],
    targetAudience:
      'Decision-makers actively searching on Google for specialized services, comparing providers, and looking for trustworthy proof before requesting a consultation.',
    research:
      'Structured around simulated SERP reviews, search intent classification, keyword theme clustering, and competitor ad angle analysis using Google Keyword Planner and manual search observation.',
    strategicApproach:
      'Rather than chasing maximum traffic volume, the architecture prioritizes high-intent exact and phrase match themes grouped around core service pillars, paired with responsive search ads organized by value proposition, proof, and call-to-action.',
    execution: [
      'Campaign taxonomy separating brand, non-brand high-intent, and exploratory themes.',
      'Responsive Search Ad matrices with 15 varied headlines and 4 descriptions mapped to pin guidelines only where required.',
      'Ad asset plan covering sitelinks, callouts, structured snippets, and lead form extensions.',
      'Negative keyword starting list categorized by job-seekers, freebie intent, and unrelated industries.',
      'Recommended landing page checklist aligning headline, primary proof, and above-the-fold inquiry action.',
    ],
    toolsUsed: ['Google Ads', 'Keyword Planner', 'Google Tag Manager', 'GA4', 'Looker Studio'],
    outcomes:
      'Delivered as a complete, launch-ready strategic blueprint and campaign sheet. Because this is a Practice Project with no live ad spend, no monetary, CPC, ROAS, or conversion rate figures are claimed.',
    lessonsLearned: [
      'Clear intent grouping makes reporting immediately easier to read and act upon.',
      'Negative keyword hygiene is most valuable when built before launch and refined weekly from real search term reports.',
      'Ad copy cannot compensate for a slow or unclear landing page destination.',
    ],
    externalLinks: [],
  },
  {
    id: 'meta-ads-planning',
    index: '02',
    slug: 'meta-ads-campaign-planning',
    title: 'Meta Ads Campaign Planning',
    category: 'Paid Social',
    label: 'Demo Campaign',
    shortSummary:
      'Full-funnel Meta advertising plan connecting audience hypotheses, creative hook frameworks, testing cadence, and landing page continuity.',
    image: '/src/assets/images/case_meta_ads_1797925182414.jpg',
    imageAlt:
      'Smoked architectural glass panels layered beside warm off-white paper monoliths casting structured geometric shadows.',
    aspectTone: 'light',
    year: 'Editable Entry',
    overview:
      'A demo paid social planning framework demonstrating how prospecting, consideration, and retargeting campaigns work together through disciplined creative testing and audience messaging.',
    businessChallenge:
      'Paid social campaigns often stall when advertisers rely on a single creative format or push direct-sale offers immediately to cold audiences who have no context about the brand.',
    marketingObjectives: [
      'Design a clear funnel structure separating cold discovery from warm re-engagement.',
      'Create repeatable creative testing angles grounded in real customer objections.',
      'Align ad messaging and visual hierarchy with the post-click experience.',
      'Define diagnostic indicators beyond surface-level likes or impressions.',
    ],
    targetAudience:
      'Digitally active prospects segmented by problem awareness, interest relevance, and prior engagement depth (video viewers, site visitors, and lead starters).',
    research:
      'Focused on creative library reviews, audience pain-point mapping, message angle categorization (problem-solution, comparison, education, social proof), and mobile-first placement ergonomics.',
    strategicApproach:
      'Treat creative as the primary targeting lever. Pair broad and focused prospecting ad sets with distinct visual and copy concepts so learning stays clean and performance comparisons remain fair.',
    execution: [
      'Funnel map detailing objectives, optimization events, and exclusions across awareness and conversion stages.',
      'Creative brief matrix defining hook, core message, proof element, visual format (static, carousel, short-form vertical), and CTA.',
      'Naming convention taxonomy enabling fast filtering by angle, format, and audience segment inside Ads Manager.',
      'Measurement readiness checklist covering Meta Pixel, Conversions API concepts, and UTM parameter standardization.',
    ],
    toolsUsed: ['Meta Ads Manager', 'Meta Ad Library', 'Canva', 'GA4', 'Looker Studio'],
    outcomes:
      'Produced a reusable campaign planning document and creative briefing pack. As a Demo Campaign without live media execution, no revenue, ROAS, or lead volume figures are reported.',
    lessonsLearned: [
      'Disciplined naming conventions save significant analysis time once multiple creatives run in parallel.',
      'The first three seconds and visual contrast of an ad determine whether the rest of the message ever gets read.',
      'Exclusions between funnel layers prevent wasted frequency and keep warm messaging relevant.',
    ],
    externalLinks: [],
  },
  {
    id: 'eventify-seo',
    index: '03',
    slug: 'eventify-seo-optimization',
    title: 'Eventify SEO Optimization',
    category: 'SEO',
    label: 'Conceptual Strategy',
    shortSummary:
      'On-page, technical, and content visibility roadmap for an event-discovery and planning concept, built around crawl clarity and local search intent.',
    image: '/src/assets/images/case_eventify_seo_1797925183976.jpg',
    imageAlt:
      'Minimalist brutalist warm limestone staircases ascending in orderly geometric tiers under soft natural daylight.',
    aspectTone: 'light',
    year: 'Editable Entry',
    overview:
      'A conceptual SEO optimization roadmap built for Eventify, organizing site hierarchy, metadata standards, structured data, and editorial topic clusters to improve organic search discoverability.',
    businessChallenge:
      'Event platforms commonly struggle with duplicate pages, thin event listings, missing schema markup, and expired URLs that dilute crawl efficiency and confuse search engines.',
    marketingObjectives: [
      'Create a clean URL and internal linking hierarchy connecting category, location, and detail pages.',
      'Standardize title tags, meta descriptions, heading hierarchy, and canonical handling.',
      'Identify high-utility search topics around event planning, venues, and discovery.',
      'Outline technical hygiene practices for indexing, speed, and mobile usability.',
    ],
    targetAudience:
      'Event attendees looking for relevant local experiences alongside organizers searching for reliable tools, venues, and promotion guidance.',
    research:
      'Mapped search intent across informational, navigational, and local discovery queries, alongside technical audit checklists covering crawlability, Core Web Vitals, and structured data opportunities.',
    strategicApproach:
      'Balance short-term on-page foundations (clear metadata, clean H1–H3 outlines, semantic internal links) with evergreen category hubs that maintain organic equity even as individual event dates pass.',
    execution: [
      'Proposed site architecture with logical parent-child breadcrumb paths.',
      'Metadata template library for homepage, category hubs, city pages, and individual event listings.',
      'JSON-LD schema recommendations covering Event, BreadcrumbList, Organization, and WebSite markup.',
      'Content brief outline for pillar guides supporting organic internal link flow.',
      'Lifecycle handling plan for past or archived events to avoid broken links and soft 404 errors.',
    ],
    toolsUsed: ['Google Search Console', 'SEMrush', 'Ahrefs', 'Screaming Frog (concepts)', 'GA4'],
    outcomes:
      'Completed as a structured Conceptual Strategy roadmap ready for developer and content collaboration. No traffic rankings or organic growth percentages are claimed since it has not been deployed on a live commercial site.',
    lessonsLearned: [
      'Clean information architecture solves many SEO problems before a single article is written.',
      'Evergreen category pages preserve long-term authority when individual listings expire.',
      'Technical SEO works best when documented clearly for engineers alongside content teams.',
    ],
    externalLinks: [],
  },
  {
    id: 'marketing-analytics',
    index: '04',
    slug: 'marketing-analytics-and-reporting',
    title: 'Marketing Analytics & Reporting',
    category: 'Analytics',
    label: 'Simulated Campaign',
    shortSummary:
      'GA4 measurement plan, UTM governance sheet, and Looker Studio reporting architecture translating raw traffic into clear marketing decisions.',
    image: '/src/assets/images/case_analytics_reporting_1797925184737.jpg',
    imageAlt:
      'Translucent dark acrylic optical prisms, matte black precision blocks, and brushed steel compass on dark basalt stone.',
    aspectTone: 'dark',
    year: 'Editable Entry',
    overview:
      'A simulated measurement and reporting framework establishing how a growing digital business should define events, maintain clean campaign attribution, and present weekly performance insights.',
    businessChallenge:
      'Teams often accumulate dozens of charts without a shared measurement plan, mixing vanity engagement metrics with actual business actions and struggling to trust source/medium data.',
    marketingObjectives: [
      'Define a concise event taxonomy aligned with the customer journey.',
      'Standardize UTM naming rules across paid search, paid social, email, and organic social.',
      'Structure decision-oriented dashboards separating acquisition, engagement, and conversion views.',
      'Document data QA steps to verify tracking accuracy after site updates.',
    ],
    targetAudience:
      'Founders, marketing leads, and channel specialists who need trustworthy summaries to guide budget shifts, landing page edits, and content priorities.',
    research:
      'Reviewed common GA4 implementation pitfalls, Google Tag Manager container organization patterns, and executive reporting layouts designed to minimize cognitive clutter.',
    strategicApproach:
      'Start from business questions rather than available widgets. Every chart in the reporting layout maps directly to a concrete decision—what is bringing qualified visitors, where friction occurs, and which channels deserve further testing.',
    execution: [
      'Measurement Plan spreadsheet mapping business goals to KPIs, GA4 event names, and parameters.',
      'UTM governance guide eliminating capitalization splits and inconsistent source tags.',
      'GTM trigger and variable specification covering form submissions, key link clicks, and scroll depth milestones.',
      'Looker Studio wireframe outline grouped into Executive Overview, Channel Acquisition, and Landing Page Friction.',
    ],
    toolsUsed: ['Google Analytics 4', 'Google Tag Manager', 'Looker Studio', 'Google Search Console'],
    outcomes:
      'Delivered as a modular analytics architecture ready to connect to a live GA4 property. Because this is a Simulated Campaign framework, no live client traffic or revenue metrics are presented.',
    lessonsLearned: [
      'A small set of accurately tracked events is far more useful than fifty unmaintained tags.',
      'Consistent UTM discipline is the foundation of honest cross-channel comparisons.',
      'Reporting succeeds when it ends with clear next actions rather than raw tables alone.',
    ],
    externalLinks: [],
  },
  {
    id: 'social-media-strategy',
    index: '05',
    slug: 'social-media-marketing-strategy',
    title: 'Social Media Marketing Strategy',
    category: 'Strategy',
    label: 'Practice Project',
    shortSummary:
      'Editorial content pillar system, audience voice guidelines, and repeatable publishing cadence built for consistent brand authority across channels.',
    image: '/src/assets/images/case_social_strategy_1797925183569.jpg',
    imageAlt:
      'Sculpted matte ceramic vessels and folded archival cotton paper sheets on a smooth pale concrete plinth with soft side shadows.',
    aspectTone: 'light',
    year: 'Editable Entry',
    overview:
      'A structured social media strategy defining positioning, content pillars, visual direction, and weekly distribution workflows for building steady trust with an informed audience.',
    businessChallenge:
      'Inconsistent posting and ad-hoc promotional updates weaken brand recognition and make it difficult for audiences to understand what a professional or business actually stands for.',
    marketingObjectives: [
      'Establish 4 clear content pillars balancing education, proof of thinking, process transparency, and invitations to connect.',
      'Create a sustainable weekly publishing cadence that avoids burnout and keeps quality high.',
      'Develop reusable visual templates maintaining clean brand consistency.',
      'Define realistic engagement indicators tied to meaningful conversations rather than vanity spikes.',
    ],
    targetAudience:
      'Business owners, hiring managers, and peers seeking practical perspectives on digital marketing, analytics, and strategic execution.',
    research:
      'Analyzed audience questions, content format retention patterns across LinkedIn and Instagram carousels, and tone-of-voice benchmarks favoring clarity over hype.',
    strategicApproach:
      'Build one core long-form insight or documented case study per week, then adapt it thoughtfully into platform-native carousels, concise text posts, and discussion prompts without sounding repetitive.',
    execution: [
      'Positioning and tone guide outlining preferred vocabulary, formatting clarity, and topics to avoid.',
      'Monthly content calendar matrix balancing pillars, formats, and intended reader actions.',
      'Creative direction guidelines covering typography contrast, mobile legibility, and whitespace.',
      'Repurposing workflow mapping one research piece into multiple distinct micro-assets.',
    ],
    toolsUsed: ['Canva', 'ChatGPT', 'GA4', 'AI Automation Tools'],
    outcomes:
      'Created a practical, repeatable social editorial playbook. Marked as a Practice Project; no follower growth counts or engagement percentages are fabricated.',
    lessonsLearned: [
      'Clarity and point of view outperform trend-chasing in B2B and professional audiences.',
      'Reusable systems free creative energy for stronger ideas instead of formatting friction.',
      'A smaller, relevant audience engaging thoughtfully matters more than broad passive reach.',
    ],
    externalLinks: [],
  },
  {
    id: 'email-marketing-automation',
    index: '06',
    slug: 'email-marketing-and-automation',
    title: 'Email Marketing & Automation',
    category: 'Lifecycle',
    label: 'Conceptual Strategy',
    shortSummary:
      'Lifecycle automation flow covering welcome onboarding, educational nurture sequences, segmentation logic, and deliverability hygiene.',
    image: '/src/assets/images/case_email_automation_1797925183452.jpg',
    imageAlt:
      'Sequenced archival heavy cotton envelopes in warm off-white and charcoal laid in a geometric progression on dark slate.',
    aspectTone: 'dark',
    year: 'Editable Entry',
    overview:
      'A conceptual lifecycle email architecture designed to turn initial sign-ups into informed prospects through helpful, well-timed communication and respectful frequency controls.',
    businessChallenge:
      'Many brands collect email addresses only to send sporadic promotional blasts, causing low engagement, rising unsubscribes, and missed opportunities to build trust after first contact.',
    marketingObjectives: [
      'Design a structured welcome sequence introducing value clearly across the first two weeks.',
      'Segment subscribers based on signup source, stated interest, and recent engagement.',
      'Establish practical copy structures focused on single-goal clarity per email.',
      'Protect sender reputation with authentication and list-hygiene practices.',
    ],
    targetAudience:
      'New newsletter readers, lead-magnet downloaders, and prospective clients evaluating whether to start a conversation.',
    research:
      'Reviewed lifecycle trigger design, mobile scannability patterns, subject-line clarity principles, and modern inbox authentication requirements (SPF, DKIM, DMARC basics).',
    strategicApproach:
      'Prioritize relevance over volume. Map each automated touchpoint to a concrete reader question so emails feel useful, concise, and genuinely worth opening.',
    execution: [
      'Visual sequence flowchart spanning Welcome, Educational Nurture, Case Study Spotlight, and Soft Check-in.',
      'Branching rules for active readers versus unengaged subscribers (re-engagement and sunset hygiene).',
      'Copy wireframes defining purpose, concise body structure, and a single clear CTA per message.',
      'Deliverability checklist documenting domain authentication, clean unsubscribe access, and plain-text balance.',
    ],
    toolsUsed: ['ChatGPT', 'AI Automation Tools', 'Canva', 'GA4'],
    outcomes:
      'Delivered as a complete lifecycle automation concept and copy wireframe deck. Because this is a Conceptual Strategy with no live subscriber list, no open rates or click-through rates are fabricated.',
    lessonsLearned: [
      'One focused message per email produces far clearer reader intent than crowded newsletters.',
      'List hygiene and sunset flows protect long-term inbox placement.',
      'Welcome emails carry the highest reader curiosity and deserve thoughtful writing.',
    ],
    externalLinks: [],
  },
];
