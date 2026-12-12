// RSS feed of the Journal: /rss.xml
import rss from '@astrojs/rss';
import { SITE } from '../config/site';
import { getArticles } from '../lib/content';

export async function GET(context) {
  const articles = await getArticles();
  return rss({
    title: `${SITE.name} — Journal`,
    description: 'Architecture, interiors, materiality, culture and spatial exploration.',
    site: context.site,
    items: articles.map((a) => ({
      title: a.data.title,
      description: a.data.dek,
      pubDate: a.data.date,
      link: `/journal/${a.id}/`,
    })),
    customData: `<language>en</language>`,
  });
}
