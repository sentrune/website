import { isMarkdownPreferred } from 'fumadocs-core/negotiation';

export const origin = 'https://sentrune.com';
export const publicRoutes = [
  '/',
  '/product/',
  '/ai-engineer/',
  '/infrastructure/',
  '/applications/',
  '/proactive-operations/',
  '/integrations/',
  '/source-releases/',
  '/extensibility/',
  '/security/',
  '/solutions/',
  '/about/',
  '/changelog/',
] as const;

export function markdownPath(path: string) {
  return path === '/' ? '/home.md' : path.replace(/\/$/, '.md');
}

function hasMarkdown(page: string) {
  return publicRoutes.some((route) => route === page) || /^\/docs\/(?:[a-z0-9-]+\/)?$/.test(page);
}

// Use the resolved asset path so direct URLs, /.md and negotiated requests agree.
export function markdownCanonicalLink(path: string) {
  if (!path.endsWith('.md')) return;
  const page = path === '/home.md' ? '/' : path.slice(0, -3) + '/';
  if (hasMarkdown(page)) return `<${origin}${page}>; rel="canonical"`;
}

// Only published pages have two representations. Generic browser Accept
// headers, legal drafts, API routes and asset requests keep their normal URLs.
export function representation(request: Request) {
  const { pathname } = new URL(request.url);
  const page = pathname.endsWith('/') ? pathname : pathname + '/';
  const vary = hasMarkdown(page);
  if (pathname === '/.md') return { path: '/home.md', vary: false };
  const markdown = vary && isMarkdownPreferred(request, { markdownMediaTypes: ['text/markdown'] });
  return { path: markdown ? markdownPath(page) : pathname, vary };
}
