import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const product = z.object({
  name: z.string(),
  // Amazon product ID. Leave empty until you've checked the exact model on Amazon.
  asin: z.string().optional(),
  // Used for the link when there's no ASIN yet.
  search: z.string().optional(),
  bestFor: z.string().optional(),
  pros: z.array(z.string()).default([]),
  cons: z.array(z.string()).default([]),
  // Your own photo in public/images. Never copy Amazon's images.
  image: z.string().optional(),
  // true only if you used this exact item yourself.
  handsOn: z.boolean().default(false),
});

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    type: z.enum(['review', 'comparison', 'guide', 'setup']),
    category: z.enum(['keyboards', 'mice', 'hubs', 'chargers', 'desks', 'chairs', 'lighting', 'audio', 'books', 'setup']),
    published: z.coerce.date(),
    updated: z.coerce.date().optional(),
    // Drafts show in `npm run dev` only, never in the built site.
    draft: z.boolean().default(false),
    // true only when the post is based on your own use of the products.
    handsOn: z.boolean().default(false),
    // How you tested, in a sentence or two. Shown in the post when handsOn is true.
    testingNotes: z.string().optional(),
    // Your photo for the top of the post, in public/images.
    heroImage: z.string().optional(),
    // Review score out of 10, only for hands-on reviews.
    rating: z.number().min(0).max(10).optional(),
    verdict: z.string().optional(),
    products: z.array(product).default([]),
    // Comparison table: one row per product, one value per column, in the same order.
    compare: z
      .object({
        columns: z.array(z.string()),
        rows: z.array(z.object({ product: z.string(), values: z.array(z.string()) })),
      })
      .optional(),
  }),
});

export const collections = { posts };
