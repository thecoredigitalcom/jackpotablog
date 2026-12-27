import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    modified: z.coerce.date().optional(),
    author: z.string(),
    categories: z.array(z.string()).default([]),
    excerpt: z.string().default(''),
    image: z
      .object({ src: z.string(), alt: z.string().default(''), width: z.number().optional(), height: z.number().optional() })
      .nullable()
      .optional(),
    seo: z.object({ title: z.string().optional(), description: z.string().optional() }).default({}),
    draft: z.boolean().default(false),
    featured: z.boolean().default(false),
    // Guide template (all optional). Text may contain inline HTML such as links.
    takeaways: z.array(z.string()).default([]),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    next: z.object({ text: z.string(), label: z.string(), href: z.string() }).optional(),
    toc: z.boolean().default(true),
    wpId: z.number().optional(),
    schema: z
      .object({
        about: z.object({ name: z.string(), description: z.string(), sameAs: z.string().optional() }).optional(),
        citations: z.array(z.object({ name: z.string(), url: z.string() })).default([]),
      })
      .default({ citations: [] }),
  }),
});

export const collections = { posts };
