// Content collections. To add a project or a note, add one Markdown file to the
// matching folder. The fields below are what each file's front matter can hold.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(), // full title, used on the project page
    short: z.string(), // short title for cards and rows
    summary: z.string(), // one or two sentences shown when the card expands
    status: z.string(), // e.g. "Ongoing", "Complete", "Presented Dec 2026"
    period: z.coerce.string(), // e.g. "Nov 2026 to now"
    context: z.string().optional(), // course, supervisor, venue
    group: z.enum(['current', 'earlier']).default('current'),
    featured: z.boolean().default(false), // show on Home
    order: z.number().default(100), // lower comes first
    figure: z.enum(['gate', 'rag', 'loops', 'none']).default('none'),
    highlights: z.array(z.string()).default([]),
    repo: z.string().optional(),
    note: z.string().optional(), // link to a related note, e.g. /notes/literature-discovery
    page: z.boolean().default(true), // false = no full write-up page yet
    image: z.string().optional(), // link preview image, e.g. /og/regression-gate.png
  }),
});

const notes = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/notes' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    summary: z.string(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    image: z.string().optional(), // link preview image, e.g. /og/literature-discovery.png
  }),
});

export const collections = { projects, notes };
