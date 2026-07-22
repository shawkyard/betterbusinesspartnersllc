import { article as icp } from './icp-ideal-customer-profile';
import { article as tam } from './tam-total-addressable-market';
import { article as crm } from './crm-small-business';
import { article as salesCycle } from './sales-cycle-stages';
import { article as trackCustomers } from './track-customers-never-lose-lead';
import { article as reviews } from './online-reviews-sales-tool';
import { article as loyalty } from './loyalty-programs';
import { article as digitalMarketing } from './digital-marketing-101';
import { article as aiAgents } from './ai-agents-small-business';
import { article as websiteSalesperson } from './website-best-salesperson';
import { article as roiCalculators } from './roi-calculators-sales-tool';
import { article as solopreneurBillion } from './solopreneur-billion-dollar-ai-agents';
import { article as agentsBuiltThis } from './ai-agents-built-this-website';
import { article as seoAgents } from './seo-with-ai-agents';
import { article as outboundProspecting } from './ai-outbound-prospecting-agents';

export type BlogArticle = {
  slug: string;
  title: string;
  subtitle: string;
  author: string;
  date: string;
  readTime: string;
  category: string;
  coverImage: string;
  excerpt: string;
  content: string;
  featured?: boolean;
};

export const ALL_ARTICLES: BlogArticle[] = [
  { ...icp, featured: true },
  { ...roiCalculators, featured: true },
  { ...aiAgents, featured: true },
  { ...solopreneurBillion, featured: true },
  { ...agentsBuiltThis, featured: false },
  { ...seoAgents, featured: false },
  { ...outboundProspecting, featured: false },
  { ...tam },
  { ...crm },
  { ...salesCycle },
  { ...trackCustomers },
  { ...reviews },
  { ...loyalty },
  { ...digitalMarketing },
  { ...websiteSalesperson },
];

export const CATEGORIES = ALL_ARTICLES.map((a) => a.category).filter((v, i, arr) => arr.indexOf(v) === i);

export function getArticleBySlug(slug: string): BlogArticle | undefined {
  return ALL_ARTICLES.find((a) => a.slug === slug);
}

export function getArticlesByCategory(category: string): BlogArticle[] {
  return ALL_ARTICLES.filter((a) => a.category === category);
}

export function getFeaturedArticles(): BlogArticle[] {
  return ALL_ARTICLES.filter((a) => a.featured);
}
