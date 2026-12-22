import portraitImagePath from '../assets/images/muhammad-hamza-portrait.png';

/**
 * Central Portfolio Configuration
 * --------------------------------
 * Update personal contact details, social profile URLs, analytics IDs,
 * and form endpoint in this single file.
 *
 * NOTE: Empty strings ("") intentionally indicate details that have not
 * been publicly configured yet so the UI never displays fabricated data.
 */

export const siteConfig = {
  brandName: 'M HAMZA.',
  fullName: 'Muhammad Hamza',
  role: 'Growth & Performance Marketing Professional',
  location: 'Lahore, Pakistan',
  websiteUrl: 'https://humxajamil.me',
  expertiseLine: 'Google Ads / Meta Ads / SEO / Analytics / AI Automation',

  // SEO defaults
  seo: {
    defaultTitle: 'Muhammad Hamza – Growth & Performance Marketing Portfolio',
    defaultDescription:
      'Portfolio of Muhammad Hamza, a growth and performance marketing professional in Lahore, Pakistan focused on Google Ads, Meta Ads, SEO, analytics, CRO, and AI automation.',
    keywords: [
      'Muhammad Hamza Growth Marketing',
      'Growth Marketing Professional Pakistan',
      'Performance Marketer Lahore',
      'Google Ads Specialist Pakistan',
      'Meta Ads Specialist Pakistan',
      'Digital Marketing Portfolio',
      'SEO and Marketing Analytics',
    ],
  },

  // Analytics & Search Engine Verification Placeholders
  // Paste real tokens/IDs here when connecting external accounts.
  integrations: {
    googleSearchConsoleToken: '',
    ga4MeasurementId: '', // e.g. 'G-XXXXXXXXXX'
    gtmContainerId: '', // e.g. 'GTM-XXXXXXX'
    // Contact form endpoint (e.g. Formspree, Web3Forms, or custom Express /api/contact URL)
    contactFormEndpoint: '',
  },

  // Contact Information — replace empty strings with your real public details
  contact: {
    email: 'hamzaiworks289@gmail.com',
    whatsappNumber: '+923091947695',
    whatsappDisplay: '+923091947695',
    responseNote: 'Available for remote roles, freelance projects, and marketing strategy discussions.',
  },

  // Social & Freelance Profiles
  socials: [
    {
      id: 'linkedin',
      label: 'LinkedIn',
      role: 'Professional profile & career updates',
      url: 'https://www.linkedin.com/in/humxajamil/',
    },
    {
      id: 'behance',
      label: 'Behance',
      role: 'Marketing projects & creative work',
      url: 'https://www.behance.net/humxajamil',
    },
    {
      id: 'x',
      label: 'X',
      role: 'Marketing insights & industry updates',
      url: 'https://x.com/humxajamil',
    },
    {
      id: 'instagram',
      label: 'Instagram',
      role: 'Professional updates & visual content',
      url: 'https://www.instagram.com/humxajamil/',
    },
  ],

  portraitImagePath,

  // Authentic About copy provided directly by Muhammad Hamza
  aboutParagraphs: [
    "I'm Muhammad Hamza, a performance marketing professional focused on paid advertising and data-driven business growth.",
    'I am interested in building effective advertising campaigns that help businesses reach the right audiences, improve campaign performance and achieve measurable growth.',
    'My background in technical content engineering, computer operations and digital workflows has strengthened my analytical thinking, attention to detail and technology-driven problem-solving approach.',
    'My areas of focus include Google Ads, Meta Ads, TikTok Ads, PPC, audience research, keyword targeting, ad copywriting, conversion tracking and marketing analytics.',
    'I believe sustainable business growth comes from understanding customer behavior, making data-driven decisions and continuously optimizing advertising strategies.',
  ],
};
