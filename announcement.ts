import { publicRoutes } from './public-routes';

const routes = [...publicRoutes, '/docs/'];

export const announcementPath = '/api/announcements';

function timestamp(value: unknown, fallback: number) {
  if (value == null) return fallback;
  if (typeof value !== 'string' || !/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\dZ$/.test(value))
    return NaN;
  const parsed = Date.parse(value);
  return Number.isFinite(parsed) &&
    new Date(parsed).toISOString() === value.replace('Z', '.000Z')
    ? parsed
    : NaN;
}

// Only expose recognized public fields. Never render markup or arbitrary URLs.
export function activeAnnouncement(input: unknown, now = Date.now()) {
  if (!input || typeof input !== 'object') return null;
  const { id, enabled, message, link, linkText, startsAt, expiresAt } =
    input as Record<string, unknown>;
  if (
    enabled !== true ||
    typeof id !== 'string' || !/^[a-zA-Z0-9_-]{1,64}$/.test(id) ||
    typeof message !== 'string' || !message.trim() || message.length > 140 ||
    !(timestamp(startsAt, -Infinity) <= now && now < timestamp(expiresAt, Infinity))
  ) return null;

  const item = { id, enabled, message: message.trim(), startsAt, expiresAt };
  if (link == null && linkText == null) return { ...item, link: null, linkText: null };
  if (
    typeof linkText !== 'string' || !linkText.trim() || linkText.length > 36 ||
    typeof link !== 'string' || !routes.some((path) => path === link)
  ) return null;
  return { ...item, link, linkText: linkText.trim() };
}
