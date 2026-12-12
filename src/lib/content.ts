/**
 * Helpers to read, translate and sort content.
 *
 * Every getter takes a language. Projects, articles and issues come back
 * with their texts in that language when a translation exists, and in
 * English otherwise (`contentLang` says which one you got; `source` is
 * the entry to render the body from).
 *
 * Drafts are visible in `npm run dev` (marked "Draft") and hidden in
 * `npm run build`, unless the build runs with SHOW_DRAFTS=true.
 */
import { getCollection, getEntry, type CollectionEntry } from 'astro:content';
import { CATEGORIES, CONTEXTS, STATUSES, TOPICS, FORMATS } from '../config/site';
import { DEFAULT_LANG, t, type Lang } from '../i18n/ui';

export const SHOW_DRAFTS = import.meta.env.DEV || process.env.SHOW_DRAFTS === 'true';
const visible = (e: { data: { draft?: boolean } }) => SHOW_DRAFTS || !e.data.draft;

type Localized<C extends 'work' | 'journal' | 'issues'> = CollectionEntry<C> & {
  contentLang: Lang;
  source: CollectionEntry<any>;
};
export type Project = Localized<'work'>;
export type Article = Localized<'journal'>;
export type Issue = Localized<'issues'>;

const TRANSLATION_OF = { work: 'workTranslations', journal: 'journalTranslations', issues: 'issueTranslations' } as const;

async function localize<C extends 'work' | 'journal' | 'issues'>(collection: C, entries: CollectionEntry<C>[], lang: Lang) {
  const sep = collection === 'issues' ? '.' : '/';
  const translations = lang === DEFAULT_LANG ? [] : await getCollection(TRANSLATION_OF[collection] as any);
  return entries.map((entry) => {
    const tr = (translations as any[]).find((x) => x.id === `${entry.id}${sep}${lang}`);
    if (!tr) return { ...entry, contentLang: DEFAULT_LANG, source: entry } as Localized<C>;
    const overrides = Object.fromEntries(Object.entries(tr.data).filter(([, v]) => v !== undefined && v !== ''));
    const hasBody = Boolean(tr.body?.trim());
    return {
      ...entry,
      body: hasBody ? tr.body : entry.body,
      data: { ...entry.data, ...overrides },
      contentLang: hasBody ? lang : DEFAULT_LANG,
      source: hasBody ? tr : entry,
    } as Localized<C>;
  });
}

const label = (list: readonly { id: string; label: Record<Lang, string> }[], id: string | undefined, lang: Lang) =>
  list.find((x) => x.id === id)?.label[lang] ?? id ?? '';

export const categoryLabel = (id: string, lang: Lang) => label(CATEGORIES, id, lang);
export const contextLabel = (id: string, lang: Lang) => label(CONTEXTS, id, lang);
export const statusLabel = (id: string | undefined, lang: Lang) => label(STATUSES, id, lang);
export const topicLabel = (id: string, lang: Lang) => label(TOPICS, id, lang);
export const formatLabel = (id: string, lang: Lang) => label(FORMATS, id, lang);

export const pad2 = (n: number) => String(n).padStart(2, '0');
export const projectNumber = (p: { data: { number: number } }) => `P–${pad2(p.data.number)}`;

/** Projects, highest number first. */
export async function getProjects(lang: Lang = DEFAULT_LANG) {
  const all = await getCollection('work', visible);
  return localize('work', all.sort((a, b) => b.data.number - a.data.number), lang);
}

/** Articles, newest first. */
export async function getArticles(lang: Lang = DEFAULT_LANG) {
  const all = await getCollection('journal', visible);
  return localize('journal', all.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf()), lang);
}

/** Issues, highest number first. */
export async function getIssues(lang: Lang = DEFAULT_LANG) {
  const all = await getCollection('issues', visible);
  return localize('issues', all.sort((a, b) => b.data.number - a.data.number), lang);
}

/** A page in the requested language, or in English if there is no translation. */
export async function getPage(id: string, lang: Lang = DEFAULT_LANG) {
  if (lang !== DEFAULT_LANG) {
    const tr = await getEntry('pages', `${id}.${lang}`);
    if (tr) return tr;
  }
  return getEntry('pages', id);
}

/** "01.03" for articles in an issue, "J–04" for the rest (numbered by date). */
export function articleNumber(a: Article, articles: Article[], issues: Issue[]) {
  if (a.data.issue) {
    const issue = issues.find((i) => i.id === a.data.issue);
    if (issue && a.data.issueOrder) return `${pad2(issue.data.number)}.${pad2(a.data.issueOrder)}`;
  }
  const loose = articles.filter((x) => !x.data.issue).sort((x, y) => x.data.date.valueOf() - y.data.date.valueOf());
  const i = loose.findIndex((x) => x.id === a.id);
  return `J–${pad2(i + 1)}`;
}

export const issueLabel = (i: { data: { number: number } }, lang: Lang = DEFAULT_LANG) => `${t(lang).issueLabel} ${pad2(i.data.number)}`;

/** Articles of one issue, in issue order. */
export function issueArticles(issue: Issue, articles: Article[]) {
  return articles
    .filter((a) => a.data.issue === issue.id)
    .sort((a, b) => (a.data.issueOrder ?? 99) - (b.data.issueOrder ?? 99));
}

/** Split a text with blank lines into paragraphs (for intros written in YAML or Markdown bodies). */
export const paragraphs = (text?: string) =>
  (text ?? '').trim().split(/\n\s*\n/).map((p) => p.replace(/\s*\n\s*/g, ' ').trim()).filter(Boolean);
