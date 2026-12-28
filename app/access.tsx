'use client';

import Script from 'next/script';
import { ArrowRight } from 'lucide-react';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { endpoint, limits, notice, validate } from '../pilot';
import { Close } from '@radix-ui/react-dialog';
import { Modal } from './modal';

type Turnstile = {
  render(
    element: HTMLElement,
    options: {
      sitekey: string;
      action: string;
      size: string;
      theme: string;
      callback: (token: string) => void;
      'expired-callback': () => void;
      'error-callback': () => void;
    },
  ): string;
  remove(id: string): void;
  reset(id: string): void;
};

declare global {
  interface Window {
    turnstile?: Turnstile;
  }
}

export default function Access({ close }: { close: () => void }) {
  const [siteKey, setSiteKey] = useState<string | null>();
  const [paused, setPaused] = useState(false);
  const [ready, setReady] = useState(false);
  const [token, setToken] = useState('');
  const [verificationError, setVerificationError] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [accepted, setAccepted] = useState(false);
  const pending = useRef(false);
  const widget = useRef<string | null>(null);
  const container = useRef<HTMLDivElement>(null);
  const feedback = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const controller = new AbortController();
    fetch(endpoint + '/config', {
      cache: 'no-store',
      redirect: 'error',
      signal: AbortSignal.any([controller.signal, AbortSignal.timeout(6000)]),
    })
      .then(async (response) => {
        const config = response.ok ? await response.json() : null;
        setPaused(config?.paused === true);
        setSiteKey(typeof config?.siteKey === 'string' ? config.siteKey : null);
      })
      .catch(() => {
        if (!controller.signal.aborted) setSiteKey(null);
      });
    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (!ready || !siteKey || !container.current || accepted) return;
    const api = window.turnstile;
    if (!api) {
      setVerificationError(
        'Verification is unavailable. Please reload and try again.',
      );
      return;
    }
    try {
      widget.current = api.render(container.current, {
        sitekey: siteKey,
        action: 'pilot',
        size: 'compact',
        theme: document.documentElement.dataset.theme || 'light',
        callback: (value) => {
          setToken(value);
          setVerificationError('');
        },
        'expired-callback': () => setToken(''),
        'error-callback': () => {
          setToken('');
          setVerificationError(
            'Verification failed. Check your connection and try again.',
          );
        },
      });
    } catch {
      setVerificationError(
        'Verification is unavailable. Please reload and try again.',
      );
    }
    return () => {
      if (widget.current !== null) api.remove(widget.current);
      widget.current = null;
    };
  }, [ready, siteKey, accepted]);

  useEffect(() => {
    if (accepted || error) feedback.current?.focus();
  }, [accepted, error]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending.current || !siteKey || !token) return;
    const form = new FormData(event.currentTarget);
    const details = {
      name: String(form.get('name')),
      email: String(form.get('email')),
      company: String(form.get('company')),
      role: String(form.get('role')),
      servers: String(form.get('servers')),
      goal: String(form.get('goal')),
    };
    const acknowledged = form.has('acknowledged');
    const problem = validate(details, acknowledged);
    if (problem) {
      setError(problem);
      feedback.current?.focus();
      return;
    }
    pending.current = true;
    setBusy(true);
    setError('');
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        redirect: 'error',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...details, acknowledged, token }),
        signal: AbortSignal.timeout(18000),
      });
      if (
        response.status === 202 &&
        (await response.json()).accepted === true
      ) {
        setAccepted(true);
        return;
      }
      if (response.status === 429)
        setError(
          'Too many attempts. Please wait a minute before trying again.',
        );
      else if (response.status === 403)
        setError('Verification expired or failed. Please verify again.');
      else if (response.status === 503)
        setError(
          'Submission could not be confirmed. Please try again later with the same details.',
        );
      else if (response.status === 400 || response.status === 413)
        setError('Please check your details and shorten your message.');
      else throw new Error();
    } catch {
      setError(
        'We couldn’t confirm submission. Please retry with the same details.',
      );
    } finally {
      setBusy(false);
      pending.current = false;
      setToken('');
    }
    if (widget.current !== null) window.turnstile?.reset(widget.current);
  }

  return (
    <Modal
      title={accepted ? 'Enquiry submitted' : 'Request early access'}
      close={close}
      busy={busy}
    >
      {accepted ? (
        <div className="request">
          <p tabIndex={-1} ref={feedback} role="status">
            Your enquiry was accepted for delivery. Our team will review it for
            a guided pilot. This does not grant access.
          </p>
          <Close className="btn primary">Done</Close>
        </div>
      ) : !siteKey ? (
        <p role="status">
          {siteKey === undefined
            ? 'Checking guided pilot availability…'
            : paused
              ? 'Guided pilots are invitation-only. We’ve paused new enquiries for now.'
              : 'Guided pilots are invitation-only. Online enquiries are currently unavailable.'}
        </p>
      ) : (
        <form
          className="request"
          method="post"
          action={endpoint}
          onSubmit={submit}
        >
          <p>
            Guided pilots are invitation-only. Our team will review your enquiry
            to see how Sentrune could help.
          </p>
          <fieldset disabled={busy}>
            <label>
              Full name
              <input
                name="name"
                autoComplete="name"
                required
                maxLength={limits.name}
              />
            </label>
            <label>
              Work email
              <input
                name="email"
                type="email"
                autoComplete="email"
                required
                maxLength={limits.email}
              />
            </label>
            <label>
              Company
              <input
                name="company"
                autoComplete="organization"
                required
                maxLength={limits.company}
              />
            </label>
            <div className="pilot-pair">
              <label>
                Role (optional)
                <input
                  name="role"
                  autoComplete="organization-title"
                  maxLength={limits.role}
                />
              </label>
              <label>
                Linux servers (optional)
                <input
                  name="servers"
                  inputMode="numeric"
                  pattern="[0-9]{1,7}"
                  placeholder="Approx. count"
                  maxLength={limits.servers}
                />
              </label>
            </div>
            <label>
              What would you like to explore? (optional)
              <textarea
                name="goal"
                rows={2}
                maxLength={limits.goal}
                aria-describedby="pilot-warning"
              />
            </label>
            <small id="pilot-warning">
              Please omit credentials, private logs and sensitive infrastructure
              details.
            </small>
            <label className="pilot-ack">
              <input type="checkbox" name="acknowledged" required />
              <span>
                I’ve read the{' '}
                <a href={notice} target="_blank" rel="noopener noreferrer">
                  Privacy Notice
                </a>{' '}
                and understand how Sentrune and its providers process my
                details to deliver, review and respond to this enquiry.
              </span>
            </label>
          </fieldset>
          <Script
            src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
            onReady={() => setReady(true)}
            onError={() =>
              setVerificationError(
                'Verification could not load. Please reload and try again.',
              )
            }
          />
          <div className="pilot-verification">
            <div ref={container} />
            {verificationError ? (
              <p role="alert">{verificationError}</p>
            ) : (
              !token && <p role="status">Waiting for verification…</p>
            )}
          </div>
          {error && (
            <p ref={feedback} tabIndex={-1} role="alert">
              {error}
            </p>
          )}
          <span role="status" className="sr-only">
            {busy ? 'Submitting enquiry…' : ''}
          </span>
          <button
            type="submit"
            className="btn primary"
            disabled={busy || !token}
          >
            {busy ? 'Submitting…' : 'Submit enquiry'} <ArrowRight />
          </button>
        </form>
      )}
    </Modal>
  );
}
