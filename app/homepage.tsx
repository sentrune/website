'use client';

import { useState, useEffect, useRef } from 'react';
import {
  ArrowRight,
  ChevronDown,
  CirclePlay,
  Menu,
  Moon,
  Sun,
  X,
  Sparkles,
  Server,
  GitBranch,
  Boxes,
} from 'lucide-react';
import { Brand, Access, Modal } from './ui';
import { Field } from './art';
import Console from './console';
import Experiences from './experiences';

const products = [
  ['Console', 'console', Boxes],
  ['AI SRE team', 'team', Sparkles],
  ['Infrastructure', 'infrastructure', Server],
  ['Source & releases', 'source', GitBranch],
] as const;
const links = [
  ['AI Engineer', 'team'],
  ['Integrations', 'integrations'],
  ['Security', 'authority'],
];

function Header({ request }: { request: () => void }) {
  const [menu, setMenu] = useState('');
  const header = useRef<HTMLElement>(null);
  useEffect(() => {
    const outside = (e: Event) => {
      if (!header.current?.contains(e.target as Node)) setMenu('');
    };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('focusin', outside);
    };
  }, []);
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
              onClick={() => setMenu(menu ? '' : 'product')}
            >
              Product <ChevronDown />
            </button>
            {menu === 'product' && (
              <div className="dropdown">
                {products.map(([label, id, Icon]) => (
                  <a key={id} href={'#' + id}>
                    <Icon />
                    {label}
                  </a>
                ))}
              </div>
            )}
          </div>
          {links.map(([label, id]) => (
            <a key={id} href={'#' + id}>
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
          {[...products, ...links.slice(1), ['Extensibility', 'extend']].map(
            ([label, id]) => (
              <a href={'#' + id} key={id}>
                {label}
                <ArrowRight />
              </a>
            ),
          )}
        </nav>
      )}
    </header>
  );
}

export default function HomePage() {
  const [modal, setModal] = useState('');
  const previous = useRef<HTMLElement | null>(null);
  const open = (name: string) => {
    previous.current = document.activeElement as HTMLElement;
    setModal(name);
  };
  const close = () => {
    setModal('');
    previous.current?.focus({ preventScroll: true });
  };
  const request = () => open('access');
  const cta = (
    <button className="btn primary" onClick={request}>
      Request early access <ArrowRight />
    </button>
  );
  return (
    <div id="home">
      <a href="#console" className="skip">
        Skip to interactive demo
      </a>
      <Header request={request} />
      <main>
        <div className="hero">
          <div className="intro">
            <h1>
              Your autonomous AI
              <br /> infrastructure engineer<span>.</span>
            </h1>
            <p>
              Your AI SRE team for applications and Linux infrastructure. Monitor
              services, investigate incidents, diagnose root causes, and resolve
              issues—with every infrastructure change under your control.
            </p>
            <div className="actions">
              {cta}
              <a className="btn secondary" href="#console">
                <CirclePlay />
                Explore the product
              </a>
            </div>
          </div>
          <div className="stage">
            <Field side="left" />
            <Field side="right" />
            <Console />
          </div>
          <div className="demo-note">
            Interactive demo <span>·</span> All examples on this page use
            synthetic data.
          </div>
        </div>
        <Experiences />
        <section className="closing">
          <Field side="left" />
          <Field side="right" />
          <div>
            <h2>
              Bring an AI SRE
              <br />
              to your team<span>.</span>
            </h2>
            <p>
              Explore AI for Linux infrastructure on your own servers with an
              invitation-only guided pilot.
            </p>
            {cta}
          </div>
        </section>
      </main>
      <footer>
        <div className="foot-grid">
          <Brand />
          <div>
            <strong>Product</strong>
            {products.map(([label, id]) => (
              <a key={id} href={'#' + id}>
                {label}
              </a>
            ))}
          </div>
          <div>
            <strong>Platform</strong>
            {[
              ...links.slice(1),
              ['Notifications', 'notifications'],
              ['Extensions', 'extend'],
            ].map(([label, id]) => (
              <a key={id} href={'#' + id}>
                {label}
              </a>
            ))}
          </div>
          <div>
            <strong>Sentrune</strong>
            <button onClick={request}>Request early access</button>
            <button onClick={() => open('pilot')}>Guided pilot FAQ</button>
            <button onClick={() => open('privacy')}>Demo privacy</button>
          </div>
        </div>
        <div className="copyright">
          © 2026 Sentrune <a href="#home">Back to top ↑</a>
        </div>
      </footer>
      {modal === 'access' ? (
        <Access close={close} />
      ) : (
        modal && (
          <Modal
            title={modal === 'pilot' ? 'Guided pilot FAQ' : 'Demo privacy'}
            close={close}
          >
            {modal === 'pilot' ? (
              <>
                <h3>Who can participate?</h3>
                <p>
                  Access is by invitation for teams running applications on
                  their own Linux servers.
                </p>
                <h3>What can we explore?</h3>
                <p>
                  Choose a workload, connect Edge, then investigate a real
                  question with the tools your team configures. Release
                  workflows require separate qualification.
                </p>
              </>
            ) : (
              <p>
                This demo runs in your browser. Questions and request details
                stay in memory. The only preference stored locally by this page
                is your chosen color theme. Please use sample information.
              </p>
            )}
          </Modal>
        )
      )}
    </div>
  );
}
