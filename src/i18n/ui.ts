/**
 * LANGUAGES — English is the default (no prefix: /work/),
 * Spanish lives under /es/ and Catalan under /ca/.
 *
 * Interface texts (menus, labels, buttons) are translated here.
 * Page texts live in src/content/ (home.md, home.es.md, home.ca.md…).
 */

export const LANGS = ['en', 'es', 'ca'] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = 'en';

export const LANG_NAMES: Record<Lang, { short: string; long: string; locale: string }> = {
  en: { short: 'EN', long: 'English', locale: 'en-GB' },
  es: { short: 'ES', long: 'Español', locale: 'es-ES' },
  ca: { short: 'CA', long: 'Català', locale: 'ca-ES' },
};

/** "/es/work/" → "es"; "/work/" → "en" */
export function langFromPath(pathname: string): Lang {
  const first = pathname.split('/')[1];
  return (LANGS as readonly string[]).includes(first) && first !== DEFAULT_LANG ? (first as Lang) : DEFAULT_LANG;
}

/** "/es/work/" → "/work/" */
export function stripLang(pathname: string): string {
  const lang = langFromPath(pathname);
  return lang === DEFAULT_LANG ? pathname : pathname.replace(new RegExp(`^/${lang}(?=/)`), '') || '/';
}

/** ("/work/", "ca") → "/ca/work/" */
export function href(path: string, lang: Lang): string {
  return lang === DEFAULT_LANG ? path : `/${lang}${path}`;
}

/** For getStaticPaths: one entry per language. */
export function langParams() {
  return LANGS.map((lang) => ({ locale: lang === DEFAULT_LANG ? undefined : lang, lang }));
}

export function formatDate(d: Date, lang: Lang) {
  return d.toLocaleDateString(LANG_NAMES[lang].locale, { day: 'numeric', month: 'long', year: 'numeric' });
}

/** Pick the right word for 1 / many. */
export const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

const dict = {
  en: {
    skip: 'Skip to content', menu: 'Menu', close: 'Close', mainNav: 'Main', language: 'Language', home: 'home',
    nav: { work: 'Work', journal: 'Journal', services: 'Services', about: 'About', contact: 'Contact' },
    description: 'Interior design & spatial exploration',
    index: 'Index', portfolioJournal: 'Portfolio & Journal', studio: 'Studio',
    selectedWork: 'Selected Work', viewAllWork: 'View all work →', aboutLink: 'About me →',
    inPreparation: 'In preparation',
    workEmpty: 'I’m preparing my first projects. Follow the process on Instagram,',
    categoryEmpty: 'I’m preparing the projects for this section. Follow the process on Instagram,',
    categories: 'Categories', all: 'All', allWork: '← All work', images: 'Images', indexView: 'Index', view: 'View',
    project: 'project', projects: 'projects', article: 'article', articles: 'articles', issue: 'issue', issues: 'issues',
    workTitle: 'Work.', journalTitle: 'Journal.', processTitle: 'Process.', aboutTitle: 'Athenea.', contactTitle: 'Contact.', servicesTitle: 'Services.',
    process: 'Process', processRight: 'How a space is worked',
    readIssue: 'Read', openIssue: 'Open', firstArticles: 'I’m preparing the first articles.',
    issueLabel: 'Issue', journalName: 'AOC Studio Journal',
    journalIntro: 'A digital magazine on architecture, interiors, materiality, culture and spatial exploration — one city at a time.',
    currentIssue: 'Current issue', allArticles: 'All articles', newestFirst: 'Newest first', pastIssues: 'Past issues', topics: 'Topics', topic: 'Topic',
    contents: 'Contents', issueEmpty: 'I’m preparing the articles for this issue.',
    published: 'Published', place: 'Place', photographs: 'Photographs',
    meta: { year: 'Year', category: 'Category', context: 'Context', institution: 'Institution', location: 'Location', area: 'Area', status: 'Status', role: 'Role', team: 'Team' },
    moreProjects: 'More projects', moreArticles: 'More articles',
    imageToCome: 'Image to come', portraitToCome: 'Portrait or working image to come',
    education: 'Education', interests: 'Interests', basedIn: 'Based in', email: 'Email',
    contact: 'Contact', writeStudio: 'Write to me.', legal: 'Legal & privacy', legalShort: 'Legal',
    startProject: 'Start a project →', onlineBarcelona: 'Online & in Barcelona',
    notTranslated: 'This text is only available in English.',
    notFoundTitle: 'Page not found',
    workMeta: 'Selected interior design and spatial projects by AOC Studio.',
    journalMeta: 'A digital magazine on architecture, interiors, materiality, culture and spatial exploration.',
  },
  es: {
    skip: 'Saltar al contenido', menu: 'Menú', close: 'Cerrar', mainNav: 'Principal', language: 'Idioma', home: 'inicio',
    nav: { work: 'Proyectos', journal: 'Journal', services: 'Servicios', about: 'Sobre mí', contact: 'Contacto' },
    description: 'Interiorismo y exploración espacial',
    index: 'Índice', portfolioJournal: 'Portfolio y Journal', studio: 'Estudio',
    selectedWork: 'Proyectos seleccionados', viewAllWork: 'Ver todos los proyectos →', aboutLink: 'Sobre mí →',
    inPreparation: 'En preparación',
    workEmpty: 'Estoy preparando mis primeros proyectos. Puedes seguir el proceso en Instagram,',
    categoryEmpty: 'Estoy preparando los proyectos de esta sección. Puedes seguir el proceso en Instagram,',
    categories: 'Categorías', all: 'Todos', allWork: '← Todos los proyectos', images: 'Imágenes', indexView: 'Índice', view: 'Vista',
    project: 'proyecto', projects: 'proyectos', article: 'artículo', articles: 'artículos', issue: 'edición', issues: 'ediciones',
    workTitle: 'Proyectos.', journalTitle: 'Journal.', processTitle: 'Proceso.', aboutTitle: 'Athenea.', contactTitle: 'Contacto.', servicesTitle: 'Servicios.',
    process: 'Proceso', processRight: 'Cómo se trabaja un espacio',
    readIssue: 'Leer', openIssue: 'Abrir', firstArticles: 'Estoy preparando los primeros artículos.',
    issueLabel: 'Issue', journalName: 'AOC Studio Journal',
    journalIntro: 'Una revista digital sobre arquitectura, interiores, materialidad, cultura y exploración espacial, ciudad a ciudad.',
    currentIssue: 'Edición actual', allArticles: 'Todos los artículos', newestFirst: 'Más recientes primero', pastIssues: 'Ediciones anteriores', topics: 'Temas', topic: 'Tema',
    contents: 'Sumario', issueEmpty: 'Estoy preparando los artículos de esta edición.',
    published: 'Publicado', place: 'Lugar', photographs: 'Fotografías',
    meta: { year: 'Año', category: 'Categoría', context: 'Contexto', institution: 'Institución', location: 'Ubicación', area: 'Superficie', status: 'Estado', role: 'Rol', team: 'Equipo' },
    moreProjects: 'Más proyectos', moreArticles: 'Más artículos',
    imageToCome: 'Imagen próximamente', portraitToCome: 'Retrato o imagen de trabajo próximamente',
    education: 'Formación', interests: 'Intereses', basedIn: 'Desde', email: 'Correo',
    contact: 'Contacto', writeStudio: 'Escríbeme.', legal: 'Aviso legal y privacidad', legalShort: 'Legal',
    startProject: 'Empezar un proyecto →', onlineBarcelona: 'Online y en Barcelona',
    notTranslated: 'Este texto solo está disponible en inglés.',
    notFoundTitle: 'Página no encontrada',
    workMeta: 'Proyectos seleccionados de interiorismo y diseño espacial de AOC Studio.',
    journalMeta: 'Una revista digital sobre arquitectura, interiores, materialidad, cultura y exploración espacial.',
  },
  ca: {
    skip: 'Salta al contingut', menu: 'Menú', close: 'Tanca', mainNav: 'Principal', language: 'Idioma', home: 'inici',
    nav: { work: 'Projectes', journal: 'Journal', services: 'Serveis', about: 'Sobre mi', contact: 'Contacte' },
    description: 'Interiorisme i exploració espacial',
    index: 'Índex', portfolioJournal: 'Portfolio i Journal', studio: 'Estudi',
    selectedWork: 'Projectes seleccionats', viewAllWork: 'Veure tots els projectes →', aboutLink: 'Sobre mi →',
    inPreparation: 'En preparació',
    workEmpty: 'Estic preparant els meus primers projectes. Pots seguir el procés a Instagram,',
    categoryEmpty: 'Estic preparant els projectes d’aquesta secció. Pots seguir el procés a Instagram,',
    categories: 'Categories', all: 'Tots', allWork: '← Tots els projectes', images: 'Imatges', indexView: 'Índex', view: 'Vista',
    project: 'projecte', projects: 'projectes', article: 'article', articles: 'articles', issue: 'edició', issues: 'edicions',
    workTitle: 'Projectes.', journalTitle: 'Journal.', processTitle: 'Procés.', aboutTitle: 'Athenea.', contactTitle: 'Contacte.', servicesTitle: 'Serveis.',
    process: 'Procés', processRight: 'Com es treballa un espai',
    readIssue: 'Llegir', openIssue: 'Obrir', firstArticles: 'Estic preparant els primers articles.',
    issueLabel: 'Issue', journalName: 'AOC Studio Journal',
    journalIntro: 'Una revista digital sobre arquitectura, interiors, materialitat, cultura i exploració espacial, ciutat a ciutat.',
    currentIssue: 'Edició actual', allArticles: 'Tots els articles', newestFirst: 'Més recents primer', pastIssues: 'Edicions anteriors', topics: 'Temes', topic: 'Tema',
    contents: 'Sumari', issueEmpty: 'Estic preparant els articles d’aquesta edició.',
    published: 'Publicat', place: 'Lloc', photographs: 'Fotografies',
    meta: { year: 'Any', category: 'Categoria', context: 'Context', institution: 'Institució', location: 'Ubicació', area: 'Superfície', status: 'Estat', role: 'Rol', team: 'Equip' },
    moreProjects: 'Més projectes', moreArticles: 'Més articles',
    imageToCome: 'Imatge properament', portraitToCome: 'Retrat o imatge de treball properament',
    education: 'Formació', interests: 'Interessos', basedIn: 'Des de', email: 'Correu',
    contact: 'Contacte', writeStudio: 'Escriu-me.', legal: 'Avís legal i privacitat', legalShort: 'Legal',
    startProject: 'Començar un projecte →', onlineBarcelona: 'Online i a Barcelona',
    notTranslated: 'Aquest text només està disponible en anglès.',
    notFoundTitle: 'Pàgina no trobada',
    workMeta: 'Projectes seleccionats d’interiorisme i disseny espacial d’AOC Studio.',
    journalMeta: 'Una revista digital sobre arquitectura, interiors, materialitat, cultura i exploració espacial.',
  },
} as const;

export type Dict = (typeof dict)['en'];
export const t = (lang: Lang): Dict => dict[lang] as unknown as Dict;
