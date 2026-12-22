export type ProjectLabel =
  | 'Practice Project'
  | 'Demo Campaign'
  | 'Conceptual Strategy'
  | 'Simulated Campaign';

export interface ProjectExternalLink {
  label: string;
  url: string;
}

export interface Project {
  id: string;
  index: string;
  slug: string;
  title: string;
  category: string;
  label: ProjectLabel;
  shortSummary: string;
  image: string;
  imageAlt: string;
  aspectTone: 'dark' | 'light';
  overview: string;
  businessChallenge: string;
  marketingObjectives: string[];
  targetAudience: string;
  research: string;
  strategicApproach: string;
  execution: string[];
  toolsUsed: string[];
  outcomes: string;
  lessonsLearned: string[];
  externalLinks: ProjectExternalLink[];
  year: string;
}

export type InsightCategory =
  | 'Google Ads'
  | 'Meta Advertising'
  | 'Growth Marketing'
  | 'SEO'
  | 'Marketing Analytics'
  | 'AI in Digital Marketing'
  | 'Conversion Optimization';

export interface InsightSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface InsightArticle {
  slug: string;
  title: string;
  category: InsightCategory;
  status: 'Editorial Draft' | 'Published' | 'Template Framework';
  publishDate: string; // Empty string when not yet published
  readingTime: string;
  excerpt: string;
  sections: InsightSection[];
  keyTakeaways: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  summary: string;
  transferableSkills: string[];
  responsibilities: string[];
}

export interface CredentialItem {
  id: string;
  title: string;
  issuer: string;
  type: 'Certification' | 'Professional Certificate' | 'Specialization' | 'Program Recognition';
  status: 'Completed' | 'Completed · Top Performer' | 'Verify Status';
  date: string; // Keep empty when not provided
  credentialUrl: string; // Keep empty when not provided
  imageUrl: string; // Optional certificate image path
  note: string;
}

export interface ToolkitItem {
  name: string;
  category:
    | 'Paid Acquisition'
    | 'Search & Visibility'
    | 'Analytics & Tagging'
    | 'Creative & Reporting'
    | 'AI & Workflow Automation';
  purpose: string;
  mark: string;
}

export interface ServiceItem {
  index: string;
  title: string;
  headline: string;
  description: string;
  focusAreas: string[];
}

export interface ExpertiseItem {
  index: string;
  title: string;
  summary: string;
  detail: string;
  disciplines: string[];
}

export interface PhilosophyStage {
  index: string;
  title: string;
  shortLabel: string;
  summary: string;
  description: string;
  questions: string[];
}
