import {
  CredentialItem,
  ExperienceItem,
  ExpertiseItem,
  PhilosophyStage,
  ServiceItem,
  ToolkitItem,
} from '../types/portfolio';

export const expertiseData: ExpertiseItem[] = [
  {
    index: '01',
    title: 'Growth Marketing',
    summary: 'Connecting audience research, acquisition, activation, and retention into one cohesive system.',
    detail:
      'Looking past isolated channel tactics to understand how awareness, messaging, landing experience, and follow-up work together to support steady business growth.',
    disciplines: ['Full-funnel mapping', 'Audience research', 'Experiment prioritization', 'Lifecycle thinking'],
  },
  {
    index: '02',
    title: 'Performance Marketing',
    summary: 'Accountable campaign planning built around measurable business actions rather than vanity noise.',
    detail:
      'Structuring paid acquisition with clear hypotheses, clean naming conventions, accurate conversion events, and disciplined post-launch review habits.',
    disciplines: ['Campaign architecture', 'Budget pacing concepts', 'Creative testing plans', 'Performance reviews'],
  },
  {
    index: '03',
    title: 'Google Ads',
    summary: 'Search-intent structure, keyword clustering, responsive ad copy, and wasted-spend controls.',
    detail:
      'Designing search campaigns that meet people at the moment of active need with relevant ad assets, thoughtful match-type strategy, and clean negative keyword layering.',
    disciplines: ['Search intent research', 'Ad group structure', 'Responsive Search Ads', 'Negative keywords'],
  },
  {
    index: '04',
    title: 'Meta Ads',
    summary: 'Paid social planning rooted in audience context, visual hierarchy, and structured creative iteration.',
    detail:
      'Pairing clear funnel segmentation with repeatable creative angles and mobile-first framing so ad tests produce understandable lessons.',
    disciplines: ['Audience hypotheses', 'Creative briefs', 'Funnel planning', 'Placement readiness'],
  },
  {
    index: '05',
    title: 'Search Engine Optimization',
    summary: 'Practical on-page, technical, and content foundations for sustainable organic discoverability.',
    detail:
      'Combining clear site hierarchy, semantic HTML, keyword intent mapping, structured data, and useful editorial content to help the right people find relevant pages.',
    disciplines: ['Keyword research', 'On-page SEO', 'Technical fundamentals', 'Content optimization'],
  },
  {
    index: '06',
    title: 'Marketing Analytics',
    summary: 'Turning GA4, Tag Manager, and Search Console data into calm, decision-ready reporting.',
    detail:
      'Building clean measurement plans, consistent UTM conventions, and uncluttered Looker Studio views focused on what helps teams act with confidence.',
    disciplines: ['GA4 fundamentals', 'UTM governance', 'Tag planning', 'Looker Studio reporting'],
  },
  {
    index: '07',
    title: 'Conversion Optimization',
    summary: 'Reducing friction across landing pages, copy clarity, and user conversion paths.',
    detail:
      'Examining message match, visual hierarchy, page readability, form friction, and trust cues to improve how visitors move from curiosity to inquiry.',
    disciplines: ['Message match', 'Landing page audits', 'UX friction review', 'Testing hypotheses'],
  },
  {
    index: '08',
    title: 'AI Marketing Automation',
    summary: 'Applying practical AI workflows to streamline research, drafting, documentation, and analysis.',
    detail:
      'Using generative AI and automation tools thoughtfully to speed up repetitive tasks while keeping strategic judgment and final quality firmly human-led.',
    disciplines: ['AI-assisted research', 'Prompt systems', 'Content workflows', 'Process automation'],
  },
];

export const servicesData: ServiceItem[] = [
  {
    index: '01',
    title: 'Growth Marketing',
    headline: 'Connected strategy over scattered tactics.',
    description:
      'Research-driven planning that links audience insight, channel selection, messaging, and continuous review so every marketing effort moves toward a clear business objective.',
    focusAreas: ['Market & audience research', 'Channel prioritization', 'Growth roadmaps', 'Process improvement'],
  },
  {
    index: '02',
    title: 'Google Ads',
    headline: 'Capture existing demand with disciplined structure.',
    description:
      'Search campaign planning focused on keyword intent, clean ad group organization, relevant responsive search copy, negative keyword protection, and landing page alignment.',
    focusAreas: ['Keyword & intent research', 'Campaign structuring', 'Ad copywriting', 'Optimization checklists'],
  },
  {
    index: '03',
    title: 'Meta Ads',
    headline: 'Clear creative strategy for paid social discovery.',
    description:
      'Structured planning across audience segments, creative concepts, messaging angles, and mobile-first formats to support thoughtful testing inside Meta Ads Manager.',
    focusAreas: ['Audience research', 'Campaign planning', 'Creative brief systems', 'Testing frameworks'],
  },
  {
    index: '04',
    title: 'SEO',
    headline: 'Readable structure built for people and search engines.',
    description:
      'Foundational search optimization covering keyword intent, metadata, heading hierarchy, internal linking, technical SEO hygiene, and structured content planning.',
    focusAreas: ['Keyword research', 'On-page optimization', 'Technical SEO basics', 'Content briefs'],
  },
  {
    index: '05',
    title: 'Marketing Analytics',
    headline: 'Measurement that supports better decisions.',
    description:
      'Clear tracking plans, UTM discipline, GA4 setup guidance, and straightforward Looker Studio reporting structures that highlight real performance signals without clutter.',
    focusAreas: ['GA4 & GSC readiness', 'Measurement planning', 'KPI dashboards', 'Performance interpretation'],
  },
  {
    index: '06',
    title: 'Conversion Optimization',
    headline: 'Clearer user journeys and lower friction.',
    description:
      'Practical reviews of landing pages, headlines, trust placement, form usability, and call-to-action clarity grounded in sound user experience and structured testing principles.',
    focusAreas: ['Landing page reviews', 'Funnel friction checks', 'Copy clarity edits', 'A/B test concepts'],
  },
  {
    index: '07',
    title: 'AI Marketing Automation',
    headline: 'Faster workflows with human editorial judgment.',
    description:
      'Designing practical AI-assisted processes for competitive research summaries, structured content outlines, repetitive documentation, and routine marketing productivity.',
    focusAreas: ['Research workflows', 'Content systems', 'Prompt libraries', 'Productivity automation'],
  },
];

export const experienceData: ExperienceItem[] = [
  {
    id: 'intellectual-works',
    role: 'Technical Content Engineer',
    company: 'Intellectual Works',
    period: 'April 2024 – January 2026',
    location: 'Lahore, Pakistan',
    summary:
      'Worked on structured technical content and digital documentation, strengthening analytical clarity, information architecture, and precision communication across technical subjects.',
    transferableSkills: [
      'Technical documentation',
      'Content structure & clarity',
      'Analytical research',
      'Digital tools fluency',
    ],
    responsibilities: [
      'Produced and refined clear technical content designed to help readers understand complex topics without unnecessary friction.',
      'Organized structured information, workflows, and digital documentation with consistent accuracy and attention to detail.',
      'Applied technology-driven problem-solving to improve clarity, readability, and repeatable content workflows.',
    ],
  },
  {
    id: 'tech-solutions',
    role: 'Computer Operator & Record Assistant',
    company: 'Tech Solutions',
    period: '2021 – 2023',
    location: 'Lahore, Pakistan',
    summary:
      'Managed digital records, daily computer operations, and structured data organization—building disciplined habits around accuracy, documentation hygiene, and systematic workflow handling.',
    transferableSkills: [
      'Structured record management',
      'Data accuracy & QA',
      'Spreadsheet organization',
      'Operational reliability',
    ],
    responsibilities: [
      'Maintained organized digital records and documentation workflows with high consistency and attention to detail.',
      'Supported day-to-day computer operations, structured information entry, and timely record retrieval.',
      'Developed careful checking routines that translate directly to UTM discipline, campaign naming, and analytics QA.',
    ],
  },
];

export const credentialsData: CredentialItem[] = [
  {
    id: 'google-dm-ecommerce',
    title: 'Google Digital Marketing & E-commerce Professional Certificate',
    issuer: 'Google',
    type: 'Professional Certificate',
    status: 'Verify Status',
    date: '',
    credentialUrl: 'https://coursera.org/verify/professional-cert/TYDPV2VOA87X',
    imageUrl: '',
    note: 'Eight-course professional program covering digital marketing foundations, customer acquisition, social media, email marketing, analytics, e-commerce, and customer loyalty.',
  },
  {
    id: 'digital-marketing-and-ai',
    title: 'Digital Marketing and AI',
    issuer: 'IBM Skills Network / Gies College of Business, University of Illinois Urbana-Champaign',
    type: 'Specialization',
    status: 'Verify Status',
    date: '',
    credentialUrl: 'https://coursera.org/verify/specialization/AQH7R72OVWT3',
    imageUrl: '',
    note: 'Specialization covering digital marketing strategy, SEO, content marketing, generative AI applications, and marketing analytics.',
  },
  {
    id: 'generative-ai-automation',
    title: 'Generative AI Automation',
    issuer: 'Vanderbilt University',
    type: 'Specialization',
    status: 'Verify Status',
    date: '',
    credentialUrl: 'https://coursera.org/verify/specialization/B3F9KQU3VOAV',
    imageUrl: '',
    note: 'Specialization covering prompt engineering, ChatGPT, advanced data analysis, trustworthy generative AI, and practical AI applications.',
  },
  {
    id: 'multi-platform-digital-ads-mastery',
    title: 'Multi-Platform Digital Ads Mastery: 11 Platforms',
    issuer: 'LearnKartS',
    type: 'Specialization',
    status: 'Verify Status',
    date: '',
    credentialUrl: 'https://coursera.org/verify/specialization/P3SPPL9HCHFP',
    imageUrl: '',
    note: 'Specialization covering Google Ads, Facebook Ads, Microsoft Advertising, LinkedIn Ads, and other digital advertising platforms.',
  },
  {
    id: 'google-ads-search',
    title: 'Google Ads Search Certification',
    issuer: 'Google',
    type: 'Certification',
    status: 'Verify Status',
    date: '',
    credentialUrl: 'https://skillshop.credential.net/00ba1cb4-9879-429d-8249-5d55f10e6754#acc.DPizlnTj',
    imageUrl: '',
    note: 'Certification covering Google Search advertising, campaign structuring, keyword targeting, bidding, and optimization.',
  },
  {
    id: 'social-media-marketing',
    title: 'Social Media Marketing',
    issuer: 'Simplilearn',
    type: 'Certification',
    status: 'Verify Status',
    date: '',
    credentialUrl: 'https://coursera.org/verify/C30I5K6U82D6',
    imageUrl: '',
    note: 'Course covering social media strategy, audience engagement, content planning, and effective brand communication.',
  },
  {
    id: 'digiskills-digital-marketing',
    title: 'DigiSkills Digital Marketing',
    issuer: 'DigiSkills.pk',
    type: 'Certification',
    status: 'Verify Status',
    date: '',
    credentialUrl: 'https://digiskills.pk/verify',
    imageUrl: '',
    note: 'Practical digital marketing training covering SEO, social media marketing, search advertising, and online freelancing.',
  },
];

export const toolkitData: ToolkitItem[] = [
  {
    name: 'Google Ads',
    category: 'Paid Acquisition',
    purpose: 'Search intent targeting, campaign structure, responsive ad assets, and keyword planning.',
    mark: 'GA',
  },
  {
    name: 'Meta Ads Manager',
    category: 'Paid Acquisition',
    purpose: 'Paid social funnel planning, audience testing, creative setup, and placement management.',
    mark: 'MA',
  },
  {
    name: 'SEMrush',
    category: 'Search & Visibility',
    purpose: 'Keyword research, competitive domain comparison, and on-page audit workflows.',
    mark: 'SR',
  },
  {
    name: 'Ahrefs',
    category: 'Search & Visibility',
    purpose: 'Organic visibility research, content gap discovery, and backlink structure review.',
    mark: 'AH',
  },
  {
    name: 'Google Search Console',
    category: 'Search & Visibility',
    purpose: 'Index coverage checks, search query impressions, sitemap submission, and crawl health.',
    mark: 'SC',
  },
  {
    name: 'Google Analytics 4',
    category: 'Analytics & Tagging',
    purpose: 'Traffic analysis, event tracking design, engagement understanding, and conversion review.',
    mark: 'G4',
  },
  {
    name: 'Google Tag Manager',
    category: 'Analytics & Tagging',
    purpose: 'Organized tag deployment, trigger logic, and cleaner measurement governance.',
    mark: 'TM',
  },
  {
    name: 'Looker Studio',
    category: 'Creative & Reporting',
    purpose: 'Clean, decision-oriented dashboards uniting search, analytics, and campaign views.',
    mark: 'LS',
  },
  {
    name: 'Canva',
    category: 'Creative & Reporting',
    purpose: 'Ad mockups, social carousels, visual presentation decks, and editorial layouts.',
    mark: 'CV',
  },
  {
    name: 'ChatGPT',
    category: 'AI & Workflow Automation',
    purpose: 'Structured research synthesis, angle brainstorming, editing checks, and content outlining.',
    mark: 'GP',
  },
  {
    name: 'AI Automation Tools',
    category: 'AI & Workflow Automation',
    purpose: 'Connecting repeatable research, documentation, and marketing productivity workflows.',
    mark: 'AI',
  },
];

export const philosophyStages: PhilosophyStage[] = [
  {
    index: '01',
    title: 'Research',
    shortLabel: 'Research',
    summary: 'Understand the audience, market, competition and customer behavior.',
    description:
      'Strong marketing decisions start with careful listening. Before proposing channels or copy, understand what problems buyers actually describe, how competitors frame solutions, and what friction prevents trust.',
    questions: [
      'Who is the real decision-maker and what triggers their search?',
      'Which objections appear repeatedly before someone inquiries?',
      'How are alternatives currently positioning themselves?',
    ],
  },
  {
    index: '02',
    title: 'Strategy',
    shortLabel: 'Strategy',
    summary: 'Define business objectives, marketing direction and measurable goals.',
    description:
      'Translate observations into clear priorities. Choose where to focus limited time and attention first, define honest success indicators, and align messaging with the actual stage of buyer awareness.',
    questions: [
      'What single business outcome matters most right now?',
      'Which channel best matches current demand and resources?',
      'What indicator will tell us clearly if the hypothesis is working?',
    ],
  },
  {
    index: '03',
    title: 'Execution',
    shortLabel: 'Execution',
    summary: 'Develop focused campaigns and meaningful digital experiences.',
    description:
      'Launch thoughtfully structured campaigns, clear copy, and friction-free landing pages. Keep naming conventions clean, tracking checked before launch, and visual craft respectful of the reader.',
    questions: [
      'Does the destination page match the exact promise of the ad or link?',
      'Is the next step immediately clear on a mobile screen?',
      'Are tracking events tested before sending traffic?',
    ],
  },
  {
    index: '04',
    title: 'Measurement',
    shortLabel: 'Measurement',
    summary: 'Evaluate meaningful marketing indicators and understand performance.',
    description:
      'Separate noise from decision-grade signals. Look past surface impressions to examine qualified intent, user flow drop-offs, search terms, and patterns over reasonable sample windows.',
    questions: [
      'Which queries, creatives, or pages drove real engagement?',
      'Where are visitors hesitating or leaving the journey?',
      'Is the data trustworthy and cleanly attributed?',
    ],
  },
  {
    index: '05',
    title: 'Optimization',
    shortLabel: 'Optimization',
    summary: 'Identify opportunities, improve execution and refine the growth strategy.',
    description:
      'Sustainable growth compounds through small, disciplined improvements. Document what each test taught, trim wasted effort, strengthen winning angles, and feed new learnings back into research.',
    questions: [
      'What specific change can reduce friction or sharpen relevance next?',
      'What should be paused or simplified to focus resources?',
      'How can we preserve what we learned in future campaigns?',
    ],
  },
];
