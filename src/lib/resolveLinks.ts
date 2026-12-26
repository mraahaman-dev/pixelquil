import tools from "../data/tools.json";

const bySlug = new Map(tools.map((t: any) => [t.slug, t.category]));

export function resolveLinks(html: string): string {
  return html
    .replace(/href="slug:([a-z0-9-]+)"/g, (m, slug) => {
      const cat = bySlug.get(slug);
      if (!cat) {
        console.warn(`[resolveLinks] unknown slug: ${slug}`);
        return 'href="#"';
      }
      return `href="/${cat}/${slug}/"`;
    })
    .replace(/href="cat:([a-z0-9-]+)"/g, 'href="/$1/"');
}
