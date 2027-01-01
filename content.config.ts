import { fileURLToPath } from 'node:url';
import { defineCollection, z } from '@nuxt/content';

export const collections = {
  updates: defineCollection({
    type: 'page',
    source: [
      { include: 'updates/*.md' },
      ...process.env.NODE_ENV === 'development'
        ? [{ cwd: fileURLToPath(new URL('./plans/updates/', import.meta.url)), include: 'articles/*.md', prefix: '/updates' }]
        : [],
    ],
    schema: z.object({
      version: z.string(),
      author: z.string(),
      publishedAt: z.string().optional(),
      image: z.string(),
      imageAlt: z.string(),
    }),
  }),
  docs: defineCollection({
    source: 'docs/**/*',
    type: 'page',
  }),
  credits: defineCollection({
    source: 'credits/**/*',
    type: 'page',
  }),
  donate: defineCollection({
    source: 'donate/**/*',
    type: 'page',
  }),
};
