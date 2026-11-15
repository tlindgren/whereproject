import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const posts = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
	schema: z.object({
		title: z.string(),
		pubDate: z.coerce.date(),
		categories: z.array(z.string()).default([]),
		tags: z.array(z.string()).default([]),
		wpId: z.number().optional(),
		originalLink: z.string().optional(),
	}),
});

const pages = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
	schema: z.object({
		title: z.string(),
	}),
});

export const collections = { posts, pages };
