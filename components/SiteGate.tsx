'use client';
import { useEffect, useState, type FormEvent } from 'react';

// SHA-256 of `${SALT}${password}`, inlined at build time from the SITE_PASSWORD_HASH secret.
// If it's missing, no password opens the site (it stays hidden rather than going public).
const HASH = process.env.NEXT_PUBLIC_SITE_PASSWORD_HASH ?? '';
const SALT = 'sriramkakumanu.com:';
const STORAGE_KEY = 'site-unlocked';

async function sha256(text: string) {
  const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return Array.from(new Uint8Array(bytes), (b) => b.toString(16).padStart(2, '0')).join('');
}

/**
 * Keeps casual visitors out while the site is hidden. This is not real security: the page
 * content still ships in the site's files, so anyone determined can read it.
 */
export default function SiteGate({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<'checking' | 'locked' | 'open'>('checking');
  const [error, setError] = useState('');

  useEffect(() => {
    let saved: string | null = null;
    try { saved = localStorage.getItem(STORAGE_KEY); } catch {}
    setState(HASH && saved === HASH ? 'open' : 'locked');
  }, []);

  async function unlock(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const input = new FormData(event.currentTarget).get('password');
    const hash = await sha256(`${SALT}${typeof input === 'string' ? input : ''}`);
    if (!HASH || hash !== HASH) return setError('That’s not the password.');
    try { localStorage.setItem(STORAGE_KEY, hash); } catch {}
    setState('open');
  }

  if (state === 'open') return <>{children}</>;
  if (state === 'checking') return <div className="gate" aria-busy="true" />;
  return (
    <div className="gate">
      <div className="gate-card">
        <h1>Sriram Kakumanu</h1>
        <p>This site is private for now.</p>
        <form className="gate-form" onSubmit={unlock}>
          <input
            className="gate-input"
            type="password"
            name="password"
            placeholder="Password"
            aria-label="Password"
            autoComplete="current-password"
            autoFocus
            required
            onChange={() => setError('')}
          />
          <button className="button" type="submit">Enter</button>
        </form>
        <p className="gate-error" role="alert">{error}</p>
      </div>
    </div>
  );
}
