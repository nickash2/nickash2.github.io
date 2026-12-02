import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const blog = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/blog" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tags: z.array(z.string()).optional(),
    socialImage: z.object({
      src: z.string(),
      alt: z.string(),
    }).optional(),
    // Required on purpose: a post is only published when it explicitly says `draft: false`.
    draft: z.boolean(),
  }),
});

export const collections = { blog };
