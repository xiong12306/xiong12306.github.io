import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { SECTIONS } from "./sections";

// One Markdown file per post in src/content/posts. The file name is the post's address.
const posts = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/posts" }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    summary: z.string(),
    section: z.enum(SECTIONS.map((s) => s.id) as [string, ...string[]]),
  }),
});

export const collections = { posts };
