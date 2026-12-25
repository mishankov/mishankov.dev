import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { notes } from '../data/notes';

export function GET({ site }: APIContext) {
  return rss({
    title: 'Denis Mishankov',
    description: 'Notes on software architecture, case management and AI.',
    site: site!,
    items: notes.map(({ title, description, date, url }) => ({
      title, description, link: url, pubDate: new Date(date),
    })),
  });
}
