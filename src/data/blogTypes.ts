export type BlogCategory =
  | 'Market Basics'
  | 'Technical Analysis'
  | 'Options & Derivatives'
  | 'Risk Management'
  | 'Trading Psychology'
  | 'Fundamental Analysis'
  | 'Career & Learning'
  | 'Compliance & Scams';

export const BLOG_CATEGORIES: BlogCategory[] = [
  'Market Basics',
  'Technical Analysis',
  'Options & Derivatives',
  'Risk Management',
  'Trading Psychology',
  'Fundamental Analysis',
  'Career & Learning',
  'Compliance & Scams',
];

export interface BlogImageAsset {
  src: string;
  alt: string;
  caption?: string;
  width: number;
  height: number;
}

export interface BlogComparisonTable {
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface BlogCalloutBox {
  title: string;
  text: string;
  tone?: 'emerald' | 'navy' | 'amber';
}

export interface BlogSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  subSections?: Array<{
    heading: string;
    body: string;
  }>;
  table?: BlogComparisonTable;
  callout?: BlogCalloutBox;
}

export interface BlogPost {
  seriesNumber: number;
  slug: string;
  title: string;
  seoTitle: string;
  excerpt: string; // Concise 12-15 words for card display
  category: BlogCategory;
  readTime: string;
  publishedDate: string;
  lastUpdated: string;
  authorName: string;
  featuredOnHome?: boolean;
  featuredImage: BlogImageAsset;
  supportingImages: [BlogImageAsset, BlogImageAsset];
  relatedGuide: { title: string; href: string };
  relatedTool: { title: string; href: string };
  internalLinks: Array<{ title: string; href: string }>;
  sections: BlogSection[];
  conclusion: string;
  faqs: Array<{ q: string; a: string }>;
}
