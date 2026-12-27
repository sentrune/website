import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, BookOpen, ChevronDown, List } from 'lucide-react';
import { findNeighbour } from 'fumadocs-core/page-tree';
import { AnchorProvider, TOCItem } from 'fumadocs-core/toc';
import { DocsBody, DocsDescription, DocsTitle } from 'fumadocs-ui/layouts/docs/page';
import { pageMetadata, origin } from '@/app/metadata';
import { publisher, software, StructuredData, website } from '@/app/structured-data';
import { markdownPath } from '@/public-routes';
import { source, tree } from '../source';
import { PageActions, Search, Dropdown } from '../tools';
import '../docs.css';

type Props = { params: Promise<{ slug?: string[] }> };

export const generateStaticParams = () => source.generateParams();

async function guide({ params }: Props) {
  const page = source.getPage((await params).slug ?? []);
  if (!page) notFound();
  return page;
}

export async function generateMetadata(props: Props) {
  const { url, data } = await guide(props);
  return pageMetadata(`${url}/` as `/docs/${string}`, `${data.title} | Sentrune Docs`, data.description);
}

export default async function GuidePage(props: Props) {
  const { url, data, slugs } = await guide(props);
  const { title, description, body: Body, toc } = data;
  const { previous, next } = findNeighbour(tree, url);
  const markdown = markdownPath(url + '/');
  const canonical = origin + url + '/';
  const docs = origin + '/docs/';
  const breadcrumbs = [
    { name: website.name, item: website.url },
    { name: 'Documentation', item: docs },
  ];
  if (canonical !== docs) breadcrumbs.push({ name: title, item: canonical });
  const navigation = (
    <nav aria-label="Documentation" className="guide-links">
      {tree.children.map((item, index) => item.type === 'separator'
        ? <strong key={index}>{item.name}</strong>
        : item.type === 'page' && (
          <a key={item.url} href={item.url + '/'} aria-current={url === item.url ? 'page' : undefined}>
            {item.name}
          </a>
        ))}
    </nav>
  );
  return (
    <div className="guides">
      <StructuredData data={{
        '@type': 'TechArticle', '@id': canonical + '#article',
        headline: title, description, url: canonical, mainEntityOfPage: canonical,
        isPartOf: { '@type': 'CollectionPage', '@id': docs + '#collection', name: 'Sentrune Docs', url: docs, isPartOf: website },
        publisher, about: software,
      }} />
      <StructuredData data={{
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbs.map((crumb, index) => ({
          '@type': 'ListItem', position: index + 1, ...crumb,
        })),
      }} />
      <div className="guide-rail">
        <Dropdown className="guide-mobile">
          <summary><BookOpen /> Guides <ChevronDown /></summary>
          {navigation}
        </Dropdown>
        <Search />
        <div className="guide-desktop">{navigation}</div>
      </div>
      <article className="guide-article">
        <div className="guide-tools">
          <a href="/docs/"><BookOpen /> Documentation</a>
          <PageActions
            href={process.env.NODE_ENV === 'development' ? `/llms.mdx/${slugs[0] ?? 'index'}.md` : markdown}
            canonical={origin + markdown}
          />
        </div>
        <DocsTitle>{title}</DocsTitle>
        <DocsDescription className="guide-summary">{description}</DocsDescription>
        {toc.length > 0 && (
          <details className="guide-outline">
            <summary><List /> On this page <ChevronDown /></summary>
            {toc.map((item) => <a key={item.url} href={item.url}>{item.title}</a>)}
          </details>
        )}
        <DocsBody className="guide-body"><Body /></DocsBody>
        <nav className="guide-pager" aria-label="Adjacent guides">
          {previous && <a rel="prev" href={previous.url + '/'}><small><ArrowLeft /> Previous</small>{previous.name}</a>}
          {next && <a rel="next" href={next.url + '/'}><small>Next <ArrowRight /></small>{next.name}</a>}
        </nav>
      </article>
      {toc.length > 0 && (
        <nav className="guide-toc" aria-label="On this page">
          <strong><List /> On this page</strong>
          <AnchorProvider toc={toc} single>
            {toc.map((item) => (
              <TOCItem href={item.url} key={item.url} data-depth={item.depth}>{item.title}</TOCItem>
            ))}
          </AnchorProvider>
        </nav>
      )}
    </div>
  );
}
