import { defineCollection, z } from 'astro:content';

const caseStudies = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    client: z.string(),
    year: z.string(),
    role: z.string(),
    duration: z.string(),
    tags: z.array(z.string()),
    heroImage: z.string(),
    heroImageAlt: z.string(),
    summary: z.string(),
    order: z.number().default(99),
    featured: z.boolean().default(false),
  }),
});

export const collections = { 'case-studies': caseStudies };
