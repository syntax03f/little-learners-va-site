import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Images are uploaded to src/assets/uploads by the CMS and referenced with a
// relative path. src/lib/images.ts turns that path into an optimized image
// at build time, and skips it if the file is missing.

const news = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
	schema: z.object({
		title: z.string(),
		date: z.coerce.date(),
		summary: z.string(),
		image: z.string().optional(),
		imageAlt: z.string().optional(),
	}),
});

export const collections = { news };
