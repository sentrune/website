'use client';

import { createContext, useContext, useState, useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import {
  BookOpen,
  ArrowRight,
  ChevronDown,
  Activity,
  Database,
  ShieldCheck,
  Plug,
  Menu,
  Moon,
  Sun,
  X,
  MessageSquareCode,
  Server,
  GitBranch,
  Boxes,
  Compass,
} from 'lucide-react';
import { Brand, Reveal, WordmarkLetters } from './ui';
import { Modal } from './modal';
import Access from './access';
import Announcement from './announcement';
import { notice } from '../pilot';

const products = [
  ['Product overview', '/product/', Boxes, 'Explore the Sentrune Console'],
  [
    'AI Engineer',
    '/ai-engineer/',
    MessageSquareCode,
    'Ask questions and review findings',
  ],
  [
    'Infrastructure',
    '/infrastructure/',
    Server,
    'Connect Linux hosts and discover services',
  ],
  [
    'Applications & databases',
    '/applications/',
    Database,
    'Trace errors across your stack',
  ],
  [
    'Proactive operations',
    '/proactive-operations/',
    Activity,
    'Investigate failed health checks',
  ],
  [
    'Source & releases',
    '/source-releases/',
    GitBranch,
    'Trace changes and review repairs',
  ],
] as const;
const integrations = [
  'Integrations',
  '/integrations/',
  Plug,
  'Correlate metrics, logs and traces',
] as const;
const extensibility = [
  'Extensibility',
  '/extensibility/',
  Boxes,
  'Add tools, skills and runbooks',
] as const;
const solutions = ['Solutions', '/solutions/', Compass] as const;
const security = ['Security', '/security/', ShieldCheck] as const;
const platform = [
  solutions,
  integrations,
  extensibility,
  ['Notifications', '/proactive-operations/#notifications', Activity],
  security,
] as const;
const productMenu = [...products, integrations, extensibility];
const docs = ['Docs', '/docs/', BookOpen] as const;
const links = [products[1], solutions, integrations, security, docs];

function Header({ request }: { request: () => void }) {
  const [menu, setMenu] = useState('');
  const header = useRef<HTMLElement>(null);
  const path = usePathname().replace(/\/?$/, '/');
  const productActive =
    productMenu.some(([, href]) => href === path) &&
    !links.some(([, href]) => href === path);
  const current = (href: string) => (path === href ? 'page' : href === docs[1] && path.startsWith(href) ? 'location' : undefined);
  useEffect(() => {
    if (!menu) return;
    const outside = (e: Event) => {
      const area =
        menu === 'product'
          ? header.current?.querySelector('.product')
          : header.current;
      if (!area?.contains(e.target as Node)) setMenu('');
    };
    const breakpoint = window.matchMedia('(max-width: 900px)');
    const close = () => setMenu('');
    breakpoint.addEventListener('change', close);
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
    return () => {
      breakpoint.removeEventListener('change', close);
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('focusin', outside);
    };
  }, [menu]);
  return (
    <header
      ref={header}
      onKeyDown={(e) => {
        if (e.key === 'Escape') {
          header.current
            ?.querySelector<HTMLButtonElement>('[aria-expanded="true"]')
            ?.focus();
          setMenu('');
        }
      }}
      onClick={(e) => {
        if ((e.target as Element).closest('a')) setMenu('');
      }}
    >
      <div className="header-inner">
        <Brand />
        <nav className="desktop-nav" aria-label="Main">
          <div className="product">
            <button
              aria-expanded={menu === 'product'}
              aria-current={productActive ? 'true' : undefined}
              onClick={() => setMenu(menu ? '' : 'product')}
            >
              Product <ChevronDown />
            </button>
            {menu === 'product' && (
              <div className="dropdown">
                {productMenu.map(([label, href, Icon, description]) => (
                  <a key={href} href={href} aria-current={current(href)}>
                    <Icon />
                    <span>
                      {label}
                      <small>{description}</small>
                    </span>
                  </a>
                ))}
              </div>
            )}
          </div>
          {links.map(([label, href]) => (
            <a key={href} href={href} aria-current={current(href)}>
              {label}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <button
            className="icon theme"
            aria-label="Toggle color theme"
            onClick={() => {
              const root = document.documentElement;
              root.dataset.theme =
                root.dataset.theme === 'dark' ? 'light' : 'dark';
              try {
                localStorage.setItem('sentrune-theme', root.dataset.theme);
              } catch {}
            }}
          >
            <Moon />
            <Sun />
          </button>
          <button
            className="btn compact"
            onClick={() => {
              setMenu('');
              request();
            }}
          >
            Request early access
          </button>
          <button
            className="icon hamburger"
            aria-expanded={menu === 'mobile'}
            aria-label="Navigation menu"
            onClick={() => setMenu(menu ? '' : 'mobile')}
          >
            {menu === 'mobile' ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {menu === 'mobile' && (
        <nav className="mobile-nav" aria-label="Main">
          {[...products, ...platform, docs].map(([label, href, Icon]) => (
            <a href={href} key={href} aria-current={current(href)}>
              <Icon /> {label}
              <ArrowRight />
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}

const pilotQuestions = [
  [
    'Who can participate?',
    'Access is by invitation for teams running applications on their own Linux servers.',
  ],
  [
    'What can we explore?',
    'Choose a workload, connect Edge, then investigate a real question with the tools your team configures. Release workflows require separate qualification.',
  ],
];

function PilotFAQ() {
  const [active, setActive] = useState(0);
  return (
    <div className="pilot-faq">
      {pilotQuestions.map(([question, answer], i) => (
        <div key={question}>
          <h3>
            <button
              aria-expanded={active === i}
              aria-controls={`pilot-answer-${i}`}
              onClick={() => setActive(active === i ? -1 : i)}
            >
              {question}
              <ChevronDown aria-hidden="true" />
            </button>
          </h3>
          <Reveal id={`pilot-answer-${i}`} open={active === i}>
            <p>{answer}</p>
          </Reveal>
        </div>
      ))}
    </div>
  );
}

const RequestContext = createContext<() => void>(() => {});

export function AccessButton() {
  const request = useContext(RequestContext);
  return (
    <button className="btn primary" onClick={request}>
      Request early access <ArrowRight />
    </button>
  );
}

export default function Site({ children }: { children: React.ReactNode }) {
  const home = usePathname() === '/';
  const [modal, setModal] = useState<'access' | 'pilot' | ''>('');
  const previous = useRef<HTMLElement | null>(null);
  const open = (name: 'access' | 'pilot') => {
    previous.current = document.activeElement as HTMLElement;
    setModal(name);
  };
  const close = () => setModal('');
  useEffect(() => {
    // Wait for the dialog's focus trap to unmount before restoring focus.
    if (!modal) {
      previous.current?.focus({ preventScroll: true });
      previous.current = null;
    }
  }, [modal]);
  const request = () => open('access');
  return (
    <div id="home">
      <a href={home ? '#console' : '#main'} className="skip">
        {home ? 'Skip to interactive demo' : 'Skip to content'}
      </a>
      <Announcement />
      <Header request={request} />
      <RequestContext value={request}>
        <main id="main">{children}</main>
      </RequestContext>
      <footer>
        <div className="foot-grid">
          <div>
            <strong>Product</strong>
            {products.map(([label, href]) => (
              <a key={href} href={href}>
                {label}
              </a>
            ))}
          </div>
          <div>
            <strong>Platform</strong>
            <a href="/docs/">Documentation</a>
            {platform.map(([label, href]) => (
              <a key={href} href={href}>
                {label}
              </a>
            ))}
          </div>
          <div>
            <strong>Company</strong>
            <a href="/about/">About Sentrune</a>
            <a href="/changelog/">Changelog</a>
            <button onClick={request}>Request early access</button>
            <button onClick={() => open('pilot')}>Guided pilot FAQ</button>
            <a href={notice}>Privacy Notice</a>
            <a href="/terms/">Terms of Use</a>
          </div>
        </div>
        <div className="footer-wordmark" aria-hidden="true">
          <WordmarkLetters tight />
        </div>
        <div className="copyright">
          © 2026 Sentrune <a href="#home">Back to top ↑</a>
        </div>
      </footer>
      {modal === 'access' && <Access close={close} />}
      {modal === 'pilot' && (
        <Modal title="Guided pilot FAQ" close={close}>
          <PilotFAQ />
        </Modal>
      )}
    </div>
  );
}
