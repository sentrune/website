import { parse } from 'parse5';

// Only read headings and paragraphs in the site's editorial components. Never
// flatten all of <main>: the interactive examples include synthetic findings.
const prose = new Set([
  'intro', 'source', 'extension-body', 'closing', 'pilot-strip',
  'platform-band', 'solutions', 'fleet-foot', 'host-control',
  'environments', 'signal-directory', 'signal-stops', 'shift-foot',
  'revision-foot', 'release-journey', 'context-inputs', 'extension-pilot',
  'trust-entry', 'trust-data', 'everyday-list', 'about-story', 'principles',
  'updates',
]);
const examples = new Set(['sample-panel', 'notice-wrap', 'repair-story', 'workspace-context']);
const prefixes = { h2: '## ', h3: '### ', p: '' };
const skip = new Set(['button', 'dialog', 'form', 'nav', 'script', 'style', 'svg', 'template']);
const attr = (node, name) => node.attrs?.find((item) => item.name === name)?.value;
const classes = (node) => attr(node, 'class')?.split(/\s+/) ?? [];

function hidden(node) {
  return skip.has(node.tagName) || attr(node, 'aria-hidden') === 'true'
    || attr(node, 'hidden') !== undefined || classes(node).includes('sr-only');
}

function find(node, tag) {
  if (node.tagName === tag) return node;
  for (const child of node.childNodes ?? []) {
    const match = find(child, tag);
    if (match) return match;
  }
}

function link(node, label, url) {
  const href = attr(node, 'href');
  if (!href || href.startsWith('#')) return label;
  const target = new URL(href, url);
  return target.origin === new URL(url).origin || target.protocol === 'mailto:'
    ? `[${label}](${target.href})` : label;
}

function inline(node, url) {
  if (node.nodeName === '#text') return node.value;
  if (node.tagName === 'br') return ' ';
  if (hidden(node)) return '';
  const text = node.childNodes?.map((child) => inline(child, url)).join('') ?? '';
  return node.tagName === 'a' ? link(node, text.trim(), url) : text;
}

export function commercialMarkdown(html, url, pageTitle) {
  const blocks = [];
  const clean = (node) => inline(node, url).replace(/\s+/g, ' ').trim();

  function visit(node, inProse = false) {
    const names = classes(node);
    if (names.some((name) => examples.has(name))) return;
    const children = node.childNodes ?? [];
    const editorial = inProse || names.some((name) => prose.has(name));
    const hasIntro = children.some((child) =>
      classes(child).some((name) => ['feature-lead', 'kicker', 'text-link'].includes(name)));
    for (const child of children) {
      if (!child.tagName || hidden(child)) continue;
      const tag = child.tagName;
      if (tag === 'h1') {
        // The document title names the product and topic even when the hero is a question.
        blocks.push(`# ${pageTitle}`, `Source: ${url}`);
      } else if (tag === 'a') {
        // Product cards wrap both the linked heading and its description.
        const title = find(child, 'h3');
        if (title) {
          const body = find(child, 'p');
          if (body) blocks.push('### ' + link(child, clean(title), url), clean(body));
        } else if (!attr(child, 'href')?.startsWith('#')) {
          blocks.push(clean(child));
        }
      } else if (Object.hasOwn(prefixes, tag)) {
        if (editorial || hasIntro) blocks.push(prefixes[tag] + clean(child));
      } else {
        visit(child, editorial);
      }
    }
  }

  const main = find(parse(html), 'main');
  if (main) visit(main);
  if (!blocks[0]?.startsWith('# ') || blocks.length < 3) {
    throw new Error(`Missing public page copy for ${url}`);
  }
  return blocks.join('\n\n') + '\n';
}
