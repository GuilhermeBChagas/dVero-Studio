import { defineCollection, z } from 'astro:content';

const blog = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.union([z.string(), z.date()]).transform((val) => {
      if (val instanceof Date) return val;
      return new Date(val);
    }),
    author: z.string().default('Verônica Liriel'),
    tags: z.array(z.string()).default([]),
    image: z.string().optional(),
  }),
});

export const collections = {
  blog,
};
