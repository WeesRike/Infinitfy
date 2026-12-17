import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string().max(70),
    description: z.string().max(170),
    published: z.coerce.date(),
    updated: z.coerce.date().optional(),
    author: z.string().default('Equipe técnica Zéfiro'),
    service: z.string().optional(),
    readingMinutes: z.number().int().positive(),
  }),
});

export const collections = { blog };
