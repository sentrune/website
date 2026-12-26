import { pageSchema } from 'fumadocs-core/source/schema';
import { loader } from 'fumadocs-core/source';
import { flattenTree } from 'fumadocs-core/page-tree';
import { defineDocs } from 'fumadocs-mdx/macro';

const guides = defineDocs({
  dir: 'content/docs',
  docs: {
    files: ['*.mdx'],
    async: false,
    // Reject draft flags and unrecognized frontmatter instead of silently dropping them.
    schema: pageSchema.required({ description: true }).strict(),
  },
});

export const source = loader(guides.toFumadocsSource(), {
  baseUrl: '/docs',
});

// The same public navigation drives pages, search and Markdown.
export const tree = source.getPageTree();
const listed = new Set(flattenTree(tree.children).map((item) => item.url));
for (const page of source.getPages()) {
  if (!listed.has(page.url) || !page.data.description || !/^\/docs(?:\/[a-z0-9-]+)?$/.test(page.url)) {
    throw new Error(`Check public guide slug, description and meta.json entry: ${page.path}`);
  }
}
