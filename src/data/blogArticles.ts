import { BlogPost, BLOG_CATEGORIES } from './blogTypes';
import { BLOG_POSTS_PART_1 } from './blogArticlesPart1';
import { BLOG_POSTS_PART_2 } from './blogArticlesPart2';
import { BLOG_POSTS_PART_3 } from './blogArticlesPart3';
import { BLOG_TOPIC_ENRICHMENTS } from './blogEnrichments';
import { BLOG_TOPIC_EXTRA_DEPTH } from './blogEnrichmentsExtra';
import { BLOG_TOPIC_PHASE3_DEPTH } from './blogEnrichmentsExtra2';

export type {
  BlogCategory,
  BlogImageAsset,
  BlogComparisonTable,
  BlogCalloutBox,
  BlogSection,
  BlogPost,
} from './blogTypes';

export { BLOG_CATEGORIES };

function enrichPost(post: BlogPost): BlogPost {
  const extra1 = BLOG_TOPIC_ENRICHMENTS[post.seriesNumber] || [];
  const extra2 = BLOG_TOPIC_EXTRA_DEPTH[post.seriesNumber] || [];
  const extra3 = BLOG_TOPIC_PHASE3_DEPTH[post.seriesNumber] || [];
  if (extra1.length === 0 && extra2.length === 0 && extra3.length === 0) {
    return post;
  }
  return {
    ...post,
    sections: [...post.sections, ...extra1, ...extra2, ...extra3],
  };
}

export const BLOG_POSTS: BlogPost[] = [
  ...BLOG_POSTS_PART_1,
  ...BLOG_POSTS_PART_2,
  ...BLOG_POSTS_PART_3,
]
  .map(enrichPost)
  .sort((a, b) => a.seriesNumber - b.seriesNumber);

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}

export function getFeaturedTopThreePosts(): BlogPost[] {
  const marked = BLOG_POSTS.filter((p) => p.featuredOnHome);
  if (marked.length >= 3) {
    return marked.slice(0, 3);
  }
  return BLOG_POSTS.slice(0, 3);
}

export function getRelatedBlogPosts(currentSlug: string, count = 3): BlogPost[] {
  const current = getBlogPostBySlug(currentSlug);
  if (!current) return BLOG_POSTS.slice(0, count);

  const sameCategory = BLOG_POSTS.filter(
    (p) => p.slug !== currentSlug && p.category === current.category
  );
  const others = BLOG_POSTS.filter(
    (p) => p.slug !== currentSlug && p.category !== current.category
  );
  return [...sameCategory, ...others].slice(0, count);
}

export function getAdjacentBlogPosts(currentSlug: string): {
  prev: BlogPost | null;
  next: BlogPost | null;
} {
  const idx = BLOG_POSTS.findIndex((p) => p.slug === currentSlug);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx > 0 ? BLOG_POSTS[idx - 1] : null,
    next: idx < BLOG_POSTS.length - 1 ? BLOG_POSTS[idx + 1] : null,
  };
}

export function calculatePostWordCount(post: BlogPost): number {
  const parts: string[] = [post.title, post.excerpt, post.conclusion];
  for (const sec of post.sections) {
    parts.push(sec.heading);
    if (sec.paragraphs) parts.push(...sec.paragraphs);
    if (sec.bullets) parts.push(...sec.bullets);
    if (sec.subSections) {
      for (const sub of sec.subSections) {
        parts.push(sub.heading, sub.body);
      }
    }
    if (sec.callout) parts.push(sec.callout.title, sec.callout.text);
    if (sec.table) {
      parts.push(sec.table.caption, ...sec.table.headers);
      for (const row of sec.table.rows) parts.push(...row);
    }
  }
  for (const faq of post.faqs) {
    parts.push(faq.q, faq.a);
  }
  return parts.join(' ').trim().split(/\s+/).length;
}
