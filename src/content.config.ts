import { defineCollection } from "astro:content"
import { glob } from "astro/loaders"
import { z } from "astro/zod"

// Each collection reads Markdown/MDX from src/content/<name>/.
// Entries in their own folder (src/content/blog/my-post/index.md) get the
// folder name as their id, which is also their URL slug.
const files = (dir: string) =>
  glob({ pattern: "**/*.{md,mdx}", base: `./src/content/${dir}` })

const work = defineCollection({
  loader: files("work"),
  schema: z.object({
    company: z.string(),
    role: z.string(),
    dateStart: z.coerce.date(),
    dateEnd: z.union([z.coerce.date(), z.string()]),
  }),
})

const blog = defineCollection({
  loader: files("blog"),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()),
    draft: z.boolean().optional(),
  }),
})

const projects = defineCollection({
  loader: files("projects"),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()),
    draft: z.boolean().optional(),
    demoUrl: z.string().optional(),
    /** Button text for demoUrl; defaults to "See Demo". */
    demoLabel: z.string().optional(),
    repoUrl: z.string().optional(),
  }),
})

export const collections = { work, blog, projects }
