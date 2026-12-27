import { getCollection, type CollectionEntry } from 'astro:content';
import categories from '../data/categories.json';
import authors from '../data/authors.json';

export type Post = CollectionEntry<'posts'>;
export type Category = (typeof categories)[number];
export type Author = (typeof authors)[number];

export async function getPosts(): Promise<Post[]> {
  // SHOW_DRAFTS=true previews drafts locally. Never set it on the live build.
  const all = await getCollection('posts', (p) => !p.data.draft || process.env.SHOW_DRAFTS === 'true');
  return all.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

/**
 * Homepage carousel: always `count` posts (if that many exist).
 * Featured posts first (newest first), then the newest non-featured posts fill the rest.
 */
export function carouselPosts(posts: Post[], count = 5): Post[] {
  const featured = posts.filter((p) => p.data.featured);
  const rest = posts.filter((p) => !p.data.featured);
  return [...featured, ...rest].slice(0, count);
}

/**
 * Homepage: one featured post on top (newest `featured: true` post, else the newest post),
 * and every other post in the grid below, so the featured post is not repeated.
 */
export function homeFeed(posts: Post[]): { hero: Post | undefined; rest: Post[] } {
  const hero = carouselPosts(posts, 1)[0];
  return { hero, rest: posts.filter((p) => p !== hero) };
}

export const postUrl = (p: Post) => `/${p.id}/`;
export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);
export const getAuthor = (slug: string) => authors.find((a) => a.slug === slug);
export const categoryUrl = (slug: string) => `/category/${slug}/`;
export const authorUrl = (slug: string) => `/author/${slug}/`;

export const allCategories = categories;
export const allAuthors = authors;

export function readingMinutes(body = '') {
  return Math.max(1, Math.round(body.split(/\s+/).filter(Boolean).length / 220));
}

export function paginate<T>(items: T[], perPage: number) {
  const pages = Math.max(1, Math.ceil(items.length / perPage));
  return Array.from({ length: pages }, (_, i) => ({ page: i + 1, pages, items: items.slice(i * perPage, (i + 1) * perPage) }));
}

export const fmtShort = (d: Date) => d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' });
/** Card line: "Nov 16, 2026 · 6 min read", or "Updated …" when the post was revised later. */
export const cardMeta = (p: Post) => {
  const { date, modified } = p.data;
  const when = modified && fmtShort(modified) !== fmtShort(date) ? `Updated ${fmtShort(modified)}` : fmtShort(date);
  return `${when} · ${readingMinutes(p.body)} min read`;
};
export const fmtDate = (d: Date) => d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
