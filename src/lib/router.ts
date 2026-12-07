import { useEffect, useState, useCallback } from 'react';

export interface RouteState {
  /** Empty string '' represents Home, otherwise section slug e.g. 'testi', 'foto', 'progetti' */
  section: string;
  /** Optional item ID inside the section, e.g. article or project ID */
  itemId: string | null;
}

function parseHash(rawHash: string): RouteState {
  const cleaned = rawHash.replace(/^#\/?/, '').trim();
  if (!cleaned) {
    return { section: '', itemId: null };
  }
  const [section, ...rest] = cleaned.split('/').filter(Boolean);
  return {
    section: decodeURIComponent(section || ''),
    itemId: rest.length > 0 ? decodeURIComponent(rest.join('/')) : null,
  };
}

export function buildHash(section: string, itemId?: string | null): string {
  if (!section) return '#/';
  if (itemId) return `#/${encodeURIComponent(section)}/${encodeURIComponent(itemId)}`;
  return `#/${encodeURIComponent(section)}`;
}

/**
 * Lightweight hash router compatible with every static host
 * (GitHub Pages subpaths, Cloudflare Pages, Netlify, Vercel, or local static files).
 */
export function useHashRoute() {
  const [route, setRoute] = useState<RouteState>(() => parseHash(window.location.hash));

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHash(window.location.hash));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback((section: string, itemId?: string | null) => {
    const nextHash = buildHash(section, itemId);
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    } else {
      setRoute({ section, itemId: itemId ?? null });
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  return { route, navigate };
}
