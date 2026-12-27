import { source } from '@/app/docs/source';
import { origin } from '@/public-routes';

export const dynamic = 'force-static';

export function generateStaticParams() {
  return source.getPages().map(({ slugs }) => ({ file: `${slugs[0] ?? 'index'}.md` }));
}

// Static export cannot rewrite URLs. The build moves these to /docs.md and /docs/*.md.
export async function GET(_request: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  const page = source.getPage(file === 'index.md' ? [] : [file.slice(0, -3)]);
  if (!page || !file.endsWith('.md')) return new Response(null, { status: 404 });
  const url = origin + page.url + '/';
  const { title, description, getText } = page.data;
  const text = (await getText('processed')).replace(/\]\((\/(?!\/)|#)/g, (_, start) =>
    '](' + (start === '#' ? url : origin) + start);
  return new Response(`# ${title} | Sentrune Docs\n\nSource: ${url}\n\n${description}\n\n${text.trim()}\n`, {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
}
