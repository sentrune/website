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

// Only published pages have two representations. Generic browser Accept
// headers, legal drafts, API routes and asset requests keep their normal URLs.
export function representation(request: Request) {
  const { pathname } = new URL(request.url);
  const page = pathname.endsWith('/') ? pathname : pathname + '/';
  const vary = publicRoutes.some((route) => route === page) || /^\/docs\/(?:[a-z0-9-]+\/)?$/.test(page);
  if (pathname === '/.md') return { path: '/home.md', vary: false };
  const markdown = vary && isMarkdownPreferred(request, { markdownMediaTypes: ['text/markdown'] });
  return { path: markdown ? markdownPath(page) : pathname, vary };
}
