'use client';

import { useEffect, useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { activeAnnouncement, announcementPath } from '../announcement';

const dismissal = 'sentrune-announcement';

export default function Announcement() {
  const [item, setItem] = useState<ReturnType<typeof activeAnnouncement>>(null);

  useEffect(() => {
    const controller = new AbortController();
    fetch(announcementPath, {
      credentials: 'omit',
      redirect: 'error',
      signal: AbortSignal.any([controller.signal, AbortSignal.timeout(4000)]),
    })
      .then(async (response) => {
        if (response.status !== 200 || !response.headers.get('content-type')?.includes('application/json')) return;
        const current = activeAnnouncement(await response.json());
        if (!current || controller.signal.aborted) return;
        try {
          if (sessionStorage.getItem(dismissal) === current.id) return;
        } catch {}
        setItem(current);
      })
      .catch(() => {}); // Static hosts and offline visits have no announcement.
    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (!item || typeof item.expiresAt !== 'string') return;
    const end = Date.parse(item.expiresAt);
    let timer: number;
    function checkExpiry() {
      const remaining = end - Date.now();
      if (remaining <= 0) setItem(null);
      else timer = window.setTimeout(checkExpiry, Math.min(remaining, 2_147_483_647));
    }
    checkExpiry();
    return () => window.clearTimeout(timer);
  }, [item]);

  if (!item) return null;
  return (
    <aside className="announcement" aria-label="Announcement">
      <div>
        <p>
          {item.message}
          {item.link && (
            <a href={item.link}>{item.linkText} <ArrowRight aria-hidden="true" /></a>
          )}
        </p>
        <button
          className="icon"
          aria-label="Dismiss announcement"
          onClick={() => {
            try {
              sessionStorage.setItem(dismissal, item.id);
            } catch {}
            setItem(null);
            document.querySelector<HTMLElement>('header .brand')?.focus({ preventScroll: true });
          }}
        >
          <X aria-hidden="true" />
        </button>
      </div>
    </aside>
  );
}
