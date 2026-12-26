'use client';

import * as Dialog from '@radix-ui/react-dialog';
import { useEffect, useRef, useState } from 'react';
import { useHighlightQuery, useStaticSearch } from 'fumadocs-core/search/client';
import { ArrowUpRight, ChevronDown, Copy, FileText, Search as Magnifier, X } from 'lucide-react';

function SearchResults({ close }: { close: () => void }) {
  const { search, onSearchChange, data, isLoading, error } = useStaticSearch({ from: '/docs/search.json' });
  const highlight = useHighlightQuery(data?.query ?? '');
  const results = data?.items.flatMap((item) => item.type === 'table' ? item.rows : [item]) ?? [];
  const list = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  return (
    <Dialog.Content className="guide-dialog" aria-describedby={undefined} onKeyDown={(event) => {
      const items = [input.current!, ...list.current!.querySelectorAll('a')];
      const active = items.indexOf(document.activeElement as HTMLInputElement);
      if (active < 0) return;
      if (event.key === 'Enter' && active === 0) items[1]?.click();
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault();
        items[(active + (event.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length].focus();
      }
    }}>
      <Dialog.Title className="sr-only">Search documentation</Dialog.Title>
      <div>
        <Magnifier />
        <input
          ref={input}
          aria-label="Search documentation"
          placeholder="Search documentation…"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
        />
        <Dialog.Close className="icon" aria-label="Close search"><X /></Dialog.Close>
      </div>
      <div ref={list} className="guide-results">
        {error || !search.trim() || isLoading || !results.length ? (
          <p role="status">{error ? 'Search unavailable. Browse the guide list instead.'
            : !search.trim() ? 'Search by task or topic, such as recovery or PostgreSQL.'
            : isLoading ? 'Searching…' : 'No matches. Try a shorter search.'}</p>
        ) : (
          <div key={data?.query} ref={highlight}>
            {results.map((item) => (
              <a key={item.id} href={item.url} data-type={item.type} onClick={close}>{item.content}</a>
            ))}
          </div>
        )}
      </div>
    </Dialog.Content>
  );
}

export function Search() {
  const [open, setOpen] = useState(false);
  const [modifier, setModifier] = useState('Ctrl');
  useEffect(() => {
    if (/Mac|iPad|iPhone/.test(navigator.platform)) setModifier('Cmd');
    const shortcut = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k'
        && !document.querySelector('[role="dialog"]')) {
        event.preventDefault();
        setOpen(true);
      }
    };
    document.addEventListener('keydown', shortcut);
    return () => document.removeEventListener('keydown', shortcut);
  }, []);
  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger className="guide-search" aria-keyshortcuts="Meta+k Control+k">
        <Magnifier /> Search docs <kbd aria-hidden="true">{modifier} K</kbd>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="shade" />
        <SearchResults close={() => setOpen(false)} />
      </Dialog.Portal>
    </Dialog.Root>
  );
}

export function Dropdown({ children, className }: { children: React.ReactNode; className?: string }) {
  const menu = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    function dismiss(event: Event) {
      if (menu.current?.open && !menu.current.contains(event.target as Node)) menu.current.open = false;
    }
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('focusin', dismiss);
    return () => {
      document.removeEventListener('pointerdown', dismiss);
      document.removeEventListener('focusin', dismiss);
    };
  }, []);
  return (
    <details ref={menu} className={className} onKeyDown={(event) => {
      if (event.key === 'Escape') {
        event.currentTarget.open = false;
        event.currentTarget.querySelector('summary')?.focus();
      }
    }}>
      {children}
    </details>
  );
}

export function PageActions({ href, canonical }: { href: string; canonical: string }) {
  const [label, setLabel] = useState('Copy page');
  const prompt = encodeURIComponent(`Read ${canonical} and help me understand this Sentrune guide.`);
  async function copy() {
    try {
      const response = await fetch(href);
      if (!response.ok || response.headers.get('content-type')?.includes('html')) throw new Error();
      await navigator.clipboard.writeText(await response.text());
      setLabel('Copied');
    } catch {
      setLabel('Open Markdown');
      return;
    }
    setTimeout(() => setLabel('Copy page'), 2200);
  }
  return (
    <div className="guide-actions">
      {label === 'Open Markdown' ? <a href={href}>{label}</a> : (
        <button onClick={copy} aria-live="polite" title="Copy page as Markdown"><Copy />{label}</button>
      )}
      <Dropdown>
        <summary aria-label="Markdown and AI options"><ChevronDown /></summary>
        <div>
          <a href={href}><FileText /> View Markdown</a>
          <a href={`https://chatgpt.com/?q=${prompt}`} target="_blank" rel="noreferrer">Open in ChatGPT <ArrowUpRight /></a>
          <a href={`https://claude.ai/new?q=${prompt}`} target="_blank" rel="noreferrer">Open in Claude <ArrowUpRight /></a>
        </div>
      </Dropdown>
    </div>
  );
}
