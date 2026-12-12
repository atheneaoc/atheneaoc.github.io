/**
 * Content model. Each collection is a folder in src/content/.
 * The build stops with a clear message if a required field is missing
 * or a category/topic is misspelled.
 *
 * TRANSLATIONS
 * - Projects and articles: index.md is English. Add index.es.md and/or
 *   index.ca.md in the same folder with only the texts (title, summary,
 *   alt texts…) and the body. Everything else comes from index.md.
 *   Without a translation, the English text is shown.
 * - Issues: 01-seoul.md + 01-seoul.es.md / 01-seoul.ca.md, same idea.
 * - Pages: home.md + home.es.md + home.ca.md (full copies).
 */
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { CATEGORIES, CONTEXTS, STATUSES, TOPICS, FORMATS } from './config/site';

const ids = <T extends readonly { id: string }[]>(list: T) =>
  list.map((x) => x.id) as unknown as [T[number]['id'], ...T[number]['id'][]];

/** work/my-project/index.md → "my-project"; work/my-project/index.es.md → "my-project/es" */
const folderId = ({ entry }: { entry: string }) =>
  entry.replace(/\/index\.md$/, '').replace(/\/index\.(\w\w)\.md$/, '/$1').replace(/\.md$/, '');
/** home.md → "home"; home.es.md → "home.es" */
const fileId = ({ entry }: { entry: string }) => entry.replace(/\.md$/, '');

const TRANSLATIONS = ['es', 'ca'];

const work = defineCollection({
  loader: glob({ pattern: '**/index.md', base: './src/content/work', generateId: folderId }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      number: z.number().int().positive(),
      year: z.number().int(),
      categories: z.array(z.enum(ids(CATEGORIES))).min(1),
      context: z.enum(ids(CONTEXTS)),
      institution: z.string().optional(),
      location: z.string().optional(),
      area: z.string().optional(),
      status: z.enum(ids(STATUSES)).optional(),
      role: z.string().optional(),
      team: z.string().optional(),
      summary: z.string(),
      cover: image(),
      coverAlt: z.string().min(1, 'Every cover needs alt text'),
      featured: z.boolean().default(false),
      draft: z.boolean().default(false),
    }),
});

const workTranslations = defineCollection({
  loader: glob({ pattern: TRANSLATIONS.map((l) => `**/index.${l}.md`), base: './src/content/work', generateId: folderId }),
  schema: z.object({
    title: z.string().optional(),
    summary: z.string().optional(),
    coverAlt: z.string().optional(),
    institution: z.string().optional(),
    location: z.string().optional(),
    role: z.string().optional(),
    team: z.string().optional(),
  }),
});

const journal = defineCollection({
  loader: glob({ pattern: '**/index.md', base: './src/content/journal', generateId: folderId }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      dek: z.string(),
      date: z.coerce.date(),
      format: z.enum(ids(FORMATS)),
      issue: z.string().optional(),
      issueOrder: z.number().int().positive().optional(),
      topics: z.array(z.enum(ids(TOPICS))).min(1),
      place: z.string().optional(),
      cover: image(),
      coverAlt: z.string().min(1, 'Every cover needs alt text'),
      photoCredit: z.string().optional(),
      draft: z.boolean().default(false),
    }),
});

const journalTranslations = defineCollection({
  loader: glob({ pattern: TRANSLATIONS.map((l) => `**/index.${l}.md`), base: './src/content/journal', generateId: folderId }),
  schema: z.object({
    title: z.string().optional(),
    dek: z.string().optional(),
    coverAlt: z.string().optional(),
    place: z.string().optional(),
    photoCredit: z.string().optional(),
  }),
});

const issues = defineCollection({
  loader: glob({ pattern: ['*.md', '!*.*.md'], base: './src/content/issues', generateId: fileId }),
  schema: ({ image }) =>
    z.object({
      number: z.number().int().positive(),
      title: z.string(),
      nativeTitle: z.string().optional(),
      nativeLang: z.string().optional(),
      subtitle: z.string(),
      status: z.enum(['in-preparation', 'published']),
      date: z.coerce.date().optional(),
      coverImage: image().optional(),
      coverAlt: z.string().optional(),
      draft: z.boolean().default(false),
    }),
});

const issueTranslations = defineCollection({
  loader: glob({ pattern: TRANSLATIONS.map((l) => `*.${l}.md`), base: './src/content/issues', generateId: fileId }),
  schema: z.object({
    title: z.string().optional(),
    subtitle: z.string().optional(),
    coverAlt: z.string().optional(),
  }),
});

const pages = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/pages', generateId: fileId }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string().optional(),
      draft: z.boolean().default(false),
      // Home only
      heroLines: z.array(z.string()).optional(),
      heroImage: image().optional(),
      heroImageAlt: z.string().optional(),
      heroCaption: z.string().optional(),
      intro: z.string().optional(),
      process: z.array(z.object({ title: z.string(), text: z.string() })).optional(),
      contactLead: z.string().optional(),
      // About only
      portrait: image().optional(),
      portraitAlt: z.string().optional(),
      education: z.array(z.object({ title: z.string(), place: z.string().optional(), years: z.string().optional() })).optional(),
      interests: z.array(z.string()).optional(),
      // Services only
      services: z.array(z.object({ title: z.string(), text: z.string() })).optional(),
    }),
});

export const collections = { work, workTranslations, journal, journalTranslations, issues, issueTranslations, pages };
