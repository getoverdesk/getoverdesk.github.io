// Guides: long-form pages written in Markdown, in src/content/guides/en/ and fr/.
// The file name is the address: src/content/guides/en/offline-latex-editor.md
// becomes /guides/offline-latex-editor.html. Guides marked "draft: true" are not built
// (the _template.md files are drafts, kept as examples to copy).
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const guides = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
  schema: z.object({
    lang: z.enum(['en', 'fr']),
    /** Browser tab and search result title: 60 characters at most. */
    title: z.string().max(60),
    /** Search result text: 140 to 160 characters. */
    description: z.string().min(140).max(160),
    /** The page's big heading and the paragraph under it. */
    headline: z.string(),
    lead: z.string(),
    /** File name (without .md) of the same guide in the other language, if there is one. */
    translation: z.string().optional(),
    /** The search the guide answers. Not shown; keeps the page focused. */
    query: z.string(),
    updated: z.coerce.date(),
    /** Drafts are not built. */
    draft: z.boolean().default(false),
  }),
});

export const collections = { guides };
