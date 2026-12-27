'use client';

import { CirclePlay } from 'lucide-react';
import { AccessButton } from './site';
import { Field } from './art';
import Console from './console';
import Experiences from './experiences';

export default function HomePage() {
  return (
    <>
      <div className="hero">
        <div className="intro">
          <h1>
            Your autonomous AI
            <br /> infrastructure engineer<span>.</span>
          </h1>
          <p>
            Your AI SRE team for applications and services running on Linux.
            Continuously monitor configured workloads, investigate problems
            proactively and solve everyday engineering challenges—with changes
            under your control.
          </p>
          <div className="actions">
            <AccessButton />
            <a className="btn secondary" href="/product/">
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
            <a href="/solutions/">See how teams use Sentrune</a> or explore
            one service on your own Linux servers in an invitation-only{' '}
            <a href="/docs/getting-started/">guided pilot</a>.
          </p>
          <AccessButton />
        </div>
      </section>
    </>
  );
}
