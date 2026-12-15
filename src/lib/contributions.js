const files = import.meta.glob('../content/aportes/*.md', { eager: true });
export const contributions = Object.entries(files).map(([path, entry]) => ({
  id: path.split('/').pop().replace('.md', ''),
  ...entry.frontmatter,
  Content: entry.Content,
})).sort((a, b) => a.id.localeCompare(b.id));
