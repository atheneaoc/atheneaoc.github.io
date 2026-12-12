/**
 * AOC STUDIO — SITE SETTINGS
 * ---------------------------------------------------------------
 * The one file to edit for names, links and switches.
 * Interface texts in each language: src/i18n/ui.ts
 * After any change: run `npm run build` and upload /dist again.
 */
import { href, t, type Lang } from '../i18n/ui';

export const SITE = {
  name: 'AOC Studio',
  shortName: 'AOC Studio',
  /** Your domain, with https:// and no trailing slash. Used for SEO, sitemap and RSS. */
  url: 'https://atheneaoc.github.io',
  /** The brand slogan stays in English in every language. */
  tagline: 'Spaces in motion.',
  description: 'Interior design & spatial exploration',
  location: 'Barcelona',
  /** Professional email. Leave '' to hide it everywhere. */
  email: 'atheneacomerut@gmail.com',
  /** Instagram handle, without @. */
  instagram: 'aoc.studio',
  /** Full LinkedIn URL. Leave '' to hide it. */
  linkedin: '',
  author: 'Athenea',
};

/** Switches for sections prepared but not yet public. */
export const FEATURES = {
  /** Phase 3: set to true to publish /services/ and add it to the menu. */
  services: false,
  /** Topic pages for the Journal (/journal/topics/…). Only topics with articles are built. */
  journalTopics: true,
};

/* ---------------------------------------------------------------
 * Taxonomies. The `id` is what you write in Markdown files;
 * the labels are what visitors see in each language.
 * --------------------------------------------------------------- */
type Labels = Record<Lang, string>;
interface Term { id: string; label: Labels }

export const CATEGORIES = [
  { id: 'residential', label: { en: 'Residential', es: 'Residencial', ca: 'Residencial' } },
  { id: 'commercial', label: { en: 'Commercial', es: 'Comercial', ca: 'Comercial' } },
  { id: 'cultural', label: { en: 'Cultural', es: 'Cultural', ca: 'Cultural' } },
  { id: 'ephemeral', label: { en: 'Ephemeral', es: 'Efímero', ca: 'Efímer' } },
] as const satisfies readonly Term[];

export const CONTEXTS = [
  { id: 'academic', label: { en: 'Academic', es: 'Académico', ca: 'Acadèmic' } },
  { id: 'personal', label: { en: 'Personal', es: 'Personal', ca: 'Personal' } },
  { id: 'competition', label: { en: 'Competition', es: 'Concurso', ca: 'Concurs' } },
  { id: 'professional', label: { en: 'Professional', es: 'Profesional', ca: 'Professional' } },
] as const satisfies readonly Term[];

export const STATUSES = [
  { id: 'concept', label: { en: 'Concept', es: 'Concepto', ca: 'Concepte' } },
  { id: 'unbuilt', label: { en: 'Unbuilt', es: 'No construido', ca: 'No construït' } },
  { id: 'built', label: { en: 'Built', es: 'Construido', ca: 'Construït' } },
] as const satisfies readonly Term[];

export const TOPICS = [
  { id: 'architecture', label: { en: 'Architecture', es: 'Arquitectura', ca: 'Arquitectura' } },
  { id: 'interiors', label: { en: 'Interiors', es: 'Interiores', ca: 'Interiors' } },
  { id: 'materiality', label: { en: 'Materiality', es: 'Materialidad', ca: 'Materialitat' } },
  { id: 'culture', label: { en: 'Culture', es: 'Cultura', ca: 'Cultura' } },
  { id: 'spatial-exploration', label: { en: 'Spatial Exploration', es: 'Exploración espacial', ca: 'Exploració espacial' } },
] as const satisfies readonly Term[];

export const FORMATS = [
  { id: 'feature', label: { en: 'Feature', es: 'Reportaje', ca: 'Reportatge' } },
  { id: 'essay', label: { en: 'Essay', es: 'Ensayo', ca: 'Assaig' } },
  { id: 'space-file', label: { en: 'Space File', es: 'Ficha de espacio', ca: 'Fitxa d’espai' } },
  { id: 'visual-essay', label: { en: 'Visual Essay', es: 'Ensayo visual', ca: 'Assaig visual' } },
  { id: 'note', label: { en: 'Note', es: 'Nota', ca: 'Nota' } },
] as const satisfies readonly Term[];

/* ---------------------------------------------------------------
 * Navigation. Numbers are added automatically.
 * --------------------------------------------------------------- */
export function getNav(lang: Lang) {
  const n = t(lang).nav;
  const items = [
    { label: n.work, path: '/work/' },
    { label: n.journal, path: '/journal/' },
    ...(FEATURES.services ? [{ label: n.services, path: '/services/' }] : []),
    { label: n.about, path: '/about/' },
    { label: n.contact, path: '/contact/' },
  ];
  return items.map((item, i) => ({ ...item, href: href(item.path, lang), n: String(i + 1).padStart(2, '0') }));
}
