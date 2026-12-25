type Note = { title: string; description: string; date: string };
const pages = import.meta.glob<{ frontmatter: Note; url: string }>(
  '../pages/writing/*.md',
  { eager: true },
);
export const notes = Object.values(pages)
  .map(({ frontmatter, url }) => ({ ...frontmatter, url }))
  .sort((a, b) => b.date.localeCompare(a.date));
