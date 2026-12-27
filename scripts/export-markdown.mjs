// Run after Next's static export. Only published commercial routes and explicitly
// listed guides are eligible. Never walk the repository or export all HTML files.
import { readFileSync, writeFileSync, readdirSync, unlinkSync, rmdirSync } from 'node:fs';
import { parse } from 'parse5';
import { markdownPath, origin, publicRoutes } from '../public-routes.ts';
import { commercialMarkdown } from './commercial-markdown.mjs';

const read = (file) => readFileSync(file, 'utf8');
const write = (path, text) => writeFileSync('out' + path, text);
const sitemap = read('out/sitemap.xml');
const guides = JSON.parse(read('content/docs/meta.json')).pages.filter((slug) => !slug.startsWith('---'));
const staged = readdirSync('out/llms.mdx');
if (staged.length !== guides.length || guides.some((slug) => !staged.includes(slug + '.md'))) {
  throw new Error('The generated guides must match content/docs/meta.json.');
}

function metadata(html, url) {
  const doc = parse(html.slice(0, html.indexOf('</head>') + 7));
  const head = doc.childNodes.find((node) => node.tagName === 'html')
    .childNodes.find((node) => node.tagName === 'head');
  const attr = (node, key) => node.attrs?.find((item) => item.name === key)?.value;
  const meta = (key) => attr(head.childNodes.find((node) => attr(node, 'name') === key) ?? {}, 'content');
  const title = head.childNodes.find((node) => node.tagName === 'title')?.childNodes[0]?.value;
  const description = meta('description');
  if (!title || !description || /noindex/i.test(meta('robots')) || !sitemap.includes(`<loc>${url}</loc>`)) {
    throw new Error(`Missing or unlisted page: ${url}`);
  }
  return { title, description };
}

function publish(path, file) {
  const html = read(`out${path}index.html`);
  const url = origin + path;
  const { title, description } = metadata(html, url);
  const text = file ? read('out/llms.mdx/' + file) : commercialMarkdown(html, url, title);
  if (!text.startsWith('# ') || !text.includes('Source: ' + url + '\n') || /<\/?[A-Za-z][^>]*>/.test(text))
    throw new Error(`Check Markdown source and formatting for ${path}`);
  write(markdownPath(path), text);
  const label = title.split(' | ')[0];
  return { text, link: `- [${label}](${origin}${markdownPath(path)}): ${description}` };
}

const pages = publicRoutes.map((path) => publish(path));
const docs = guides.map((slug) => publish(slug === 'index' ? '/docs/' : `/docs/${slug}/`, slug + '.md'));
const intro = '> Sentrune is an autonomous AI infrastructure engineer for applications and services running on customer-owned Linux infrastructure. Access is by invitation through guided pilots. Capabilities depend on configuration and permissions.';
const links = (items) => items.map(({ link }) => link).join('\n');
const full = (items) => intro + '\n\n' + items.map(({ text }) => text.trim()).join('\n\n---\n\n') + '\n';
const directory = '## Documentation\n\n' + links(docs);

write('/.md', pages[0].text);
write('/llms.txt', `# Sentrune\n\n${intro}\n\n## Website\n\n${links(pages)}\n\n${directory}\n\n## Optional\n\n- [Full website and guides](${origin}/llms-full.txt)\n- [Documentation only](${origin}/docs/llms-full.txt)\n`);
write('/llms-full.txt', full([...pages, ...docs]));
write('/docs/llms.txt', `# Sentrune Docs\n\n${intro}\n\n${directory}\n\n## Optional\n\n- [All guides](${origin}/docs/llms-full.txt)\n`);
write('/docs/llms-full.txt', full(docs));
for (const file of staged) unlinkSync('out/llms.mdx/' + file);
rmdirSync('out/llms.mdx');
console.log(`Generated Markdown for ${pages.length} commercial pages and ${docs.length} guides.`);
