'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

/* ─── Types ─────────────────────────────────────────────────────── */
type Content = { en: Record<string, any>; hi: Record<string, any> };

/* ─── Section config ─────────────────────────────────────────────── */
const SECTIONS = [
  { key: 'Nav',         label: 'Navigation',      icon: '☰' },
  { key: 'Hero',        label: 'Hero Section',     icon: '✦' },
  { key: 'Dharma',      label: 'Dharma',           icon: '🕉' },
  { key: 'Avatars',     label: 'AI Avatars',       icon: '🪔' },
  { key: 'Mission',     label: 'Mission & Vision', icon: '◎' },
  { key: 'Commerce',    label: 'Commerce',          icon: '⚖' },
  { key: 'Trust',       label: 'Trust Stats',       icon: '★' },
  { key: 'About',       label: 'Team',              icon: '◉' },
  { key: 'Gathbandhan', label: 'Gathbandhan',       icon: '❤' },
  { key: 'NewsEvents',  label: 'News & Events',     icon: '◈' },
  { key: 'Waitlist',    label: 'Waitlist',           icon: '✉' },
  { key: 'Footer',      label: 'Footer',             icon: '▣' },
] as const;

/* ─── Utilities ──────────────────────────────────────────────────── */
function getNestedValue(obj: any, path: string): string {
  return path.split('.').reduce((o, k) => (o != null ? o[k] : undefined), obj) ?? '';
}

function setNestedValue(obj: any, path: string, value: string): any {
  const clone = JSON.parse(JSON.stringify(obj));
  const keys = path.split('.');
  let cur = clone;
  for (let i = 0; i < keys.length - 1; i++) {
    if (cur[keys[i]] == null) cur[keys[i]] = {};
    cur = cur[keys[i]];
  }
  cur[keys[keys.length - 1]] = value;
  return clone;
}

function flattenPaths(obj: any, prefix = ''): string[] {
  if (typeof obj !== 'object' || obj === null) return [];
  return Object.keys(obj).flatMap((k) => {
    const p = prefix ? `${prefix}.${k}` : k;
    return typeof obj[k] === 'string' ? [p] : flattenPaths(obj[k], p);
  });
}

function prettyLabel(segment: string): string {
  return segment
    .replace(/([A-Z])/g, ' $1')
    .replace(/_/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase())
    .trim();
}

function fieldLabel(path: string): string {
  const parts = path.split('.');
  const last = parts[parts.length - 1];
  return prettyLabel(last);
}

function groupLabel(key: string): string {
  return prettyLabel(key);
}

function isLongText(path: string, value: string): boolean {
  const longKeys = ['desc', 'bio', 'subtitle', 'p1', 'p2', 'success', 'tagline', 'copyright', 'slokaMeaning'];
  const k = path.split('.').pop() ?? '';
  return longKeys.includes(k) || (typeof value === 'string' && value.length > 80);
}

/** Group flat paths by their top-level key, separating root-level paths */
function groupPaths(paths: string[]): Array<{ group: string; paths: string[] }> {
  const map = new Map<string, string[]>();
  for (const p of paths) {
    const top = p.includes('.') ? p.split('.')[0] : '__root__';
    if (!map.has(top)) map.set(top, []);
    map.get(top)!.push(p);
  }
  return Array.from(map.entries()).map(([group, paths]) => ({ group, paths }));
}

/* ─── Login Screen ───────────────────────────────────────────────── */
function LoginScreen({
  onLogin,
}: {
  onLogin: (token: string) => void;
}) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => { inputRef.current?.focus(); }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/admin/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (data.ok) {
        onLogin(data.token);
      } else {
        setError('Incorrect password. Please try again.');
      }
    } catch {
      setError('Server error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center"
      style={{ background: '#100800', fontFamily: 'Inter, sans-serif' }}
    >
      <div className="w-full max-w-sm px-4">
        {/* Logo area */}
        <div className="text-center mb-10">
          <div style={{ color: '#C59B27', fontSize: '3rem', lineHeight: 1 }}>ॐ</div>
          <h1 style={{ color: '#fff', fontSize: '1.4rem', fontWeight: 600, marginTop: '0.5rem', letterSpacing: '0.05em' }}>
            Sanatan AI
          </h1>
          <p style={{ color: '#7A5C42', fontSize: '0.8rem', marginTop: '0.25rem' }}>Content Admin Panel</p>
        </div>

        {/* Card */}
        <form
          onSubmit={submit}
          style={{
            background: '#1E1005',
            border: '1px solid rgba(197,155,39,0.2)',
            padding: '2rem',
          }}
        >
          <label
            style={{
              display: 'block',
              color: '#BDA58A',
              fontSize: '0.65rem',
              textTransform: 'uppercase',
              letterSpacing: '0.2em',
              marginBottom: '0.5rem',
            }}
          >
            Admin Password
          </label>
          <input
            ref={inputRef}
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{
              width: '100%',
              background: '#100800',
              border: '1px solid rgba(197,155,39,0.25)',
              color: '#fff',
              padding: '0.75rem 1rem',
              fontSize: '0.9rem',
              outline: 'none',
              marginBottom: '1rem',
              boxSizing: 'border-box',
            }}
            placeholder="Enter password"
          />
          {error && (
            <p style={{ color: '#E45B1A', fontSize: '0.8rem', marginBottom: '1rem' }}>{error}</p>
          )}
          <button
            type="submit"
            disabled={loading || !password}
            style={{
              width: '100%',
              background: loading || !password ? '#4A1010' : '#8B1A1A',
              color: loading || !password ? '#7A4040' : '#fff',
              border: 'none',
              padding: '0.75rem',
              fontSize: '0.75rem',
              textTransform: 'uppercase',
              letterSpacing: '0.2em',
              cursor: loading || !password ? 'default' : 'pointer',
              transition: 'background 0.2s',
            }}
          >
            {loading ? 'Verifying…' : 'Enter'}
          </button>
        </form>

        <p style={{ textAlign: 'center', color: '#4A3020', fontSize: '0.7rem', marginTop: '1.5rem' }}>
          Restricted access · Om Sanatan Trust
        </p>
      </div>
    </div>
  );
}

/* ─── Field Row ──────────────────────────────────────────────────── */
function FieldRow({
  path,
  enValue,
  hiValue,
  onChange,
}: {
  path: string;
  enValue: string;
  hiValue: string;
  onChange: (locale: 'en' | 'hi', path: string, value: string) => void;
}) {
  const long = isLongText(path, enValue) || isLongText(path, hiValue);
  const label = fieldLabel(path);

  const inputStyle: React.CSSProperties = {
    width: '100%',
    background: '#fff',
    border: '1px solid rgba(197,155,39,0.25)',
    color: '#1A0F05',
    padding: '0.45rem 0.75rem',
    fontSize: '0.85rem',
    outline: 'none',
    boxSizing: 'border-box',
    fontFamily: 'Inter, sans-serif',
    lineHeight: 1.5,
  };

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: '180px 1fr 1fr',
        gap: '1rem',
        alignItems: 'start',
        padding: '0.6rem 0',
        borderBottom: '1px solid rgba(197,155,39,0.08)',
      }}
    >
      {/* Label */}
      <div style={{ paddingTop: '0.4rem' }}>
        <div style={{ fontSize: '0.8rem', color: '#5C4033', fontWeight: 500 }}>{label}</div>
        <div style={{ fontSize: '0.6rem', color: '#BDA58A', fontFamily: 'monospace', marginTop: '0.15rem', wordBreak: 'break-all' }}>
          {path}
        </div>
      </div>

      {/* EN */}
      {long ? (
        <textarea
          value={enValue}
          onChange={(e) => onChange('en', path, e.target.value)}
          rows={3}
          style={{ ...inputStyle, resize: 'vertical' }}
        />
      ) : (
        <input
          value={enValue}
          onChange={(e) => onChange('en', path, e.target.value)}
          style={{ ...inputStyle, height: '2.1rem' }}
        />
      )}

      {/* HI */}
      {long ? (
        <textarea
          value={hiValue}
          onChange={(e) => onChange('hi', path, e.target.value)}
          rows={3}
          style={{ ...inputStyle, resize: 'vertical' }}
        />
      ) : (
        <input
          value={hiValue}
          onChange={(e) => onChange('hi', path, e.target.value)}
          style={{ ...inputStyle, height: '2.1rem' }}
        />
      )}
    </div>
  );
}

/* ─── Section Editor ─────────────────────────────────────────────── */
function SectionEditor({
  sectionKey,
  content,
  onChange,
}: {
  sectionKey: string;
  content: Content;
  onChange: (locale: 'en' | 'hi', path: string, value: string) => void;
}) {
  const enSection = content.en[sectionKey] ?? {};
  const hiSection = content.hi[sectionKey] ?? {};
  const paths = flattenPaths(enSection);
  const groups = groupPaths(paths);

  if (paths.length === 0) {
    return (
      <p style={{ color: '#9A7A5A', fontSize: '0.9rem', padding: '2rem 0' }}>
        No editable text fields in this section.
      </p>
    );
  }

  return (
    <div>
      {/* Column headers */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '180px 1fr 1fr',
          gap: '1rem',
          marginBottom: '0.5rem',
          paddingBottom: '0.75rem',
          borderBottom: '2px solid rgba(197,155,39,0.2)',
        }}
      >
        <div />
        <div
          style={{
            fontSize: '0.65rem',
            textTransform: 'uppercase',
            letterSpacing: '0.2em',
            color: '#8B1A1A',
            fontWeight: 700,
          }}
        >
          English (EN)
        </div>
        <div
          style={{
            fontSize: '0.65rem',
            textTransform: 'uppercase',
            letterSpacing: '0.2em',
            color: '#C59B27',
            fontWeight: 700,
          }}
        >
          हिंदी (HI)
        </div>
      </div>

      {groups.map(({ group, paths: gPaths }) => (
        <div key={group} style={{ marginBottom: '1.5rem' }}>
          {/* Group header (only for non-root groups) */}
          {group !== '__root__' && (
            <div
              style={{
                fontSize: '0.7rem',
                textTransform: 'uppercase',
                letterSpacing: '0.15em',
                color: '#8B1A1A',
                fontWeight: 700,
                padding: '0.75rem 0 0.25rem',
                marginBottom: '0.25rem',
                borderTop: '1px solid rgba(139,26,26,0.15)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
              }}
            >
              <span style={{ display: 'inline-block', width: '20px', height: '1px', background: '#8B1A1A', opacity: 0.5 }} />
              {groupLabel(group)}
            </div>
          )}

          {gPaths.map((path) => (
            <FieldRow
              key={path}
              path={path}
              enValue={getNestedValue(enSection, path)}
              hiValue={getNestedValue(hiSection, path)}
              onChange={onChange}
            />
          ))}
        </div>
      ))}
    </div>
  );
}

/* ─── Main Admin Dashboard ───────────────────────────────────────── */
function Dashboard({
  token,
  onLogout,
}: {
  token: string;
  onLogout: () => void;
}) {
  const [content, setContent] = useState<Content | null>(null);
  const [activeSection, setActiveSection] = useState<string>('Hero');
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveMsg, setSaveMsg] = useState('');
  const [loadError, setLoadError] = useState('');
  const [loading, setLoading] = useState(true);

  /* Load content */
  useEffect(() => {
    fetch('/api/admin/content', { headers: { 'x-admin-token': token } })
      .then((r) => r.json())
      .then((data) => {
        if (data.error) { setLoadError(data.error); return; }
        setContent(data);
      })
      .catch(() => setLoadError('Failed to connect to server.'))
      .finally(() => setLoading(false));
  }, [token]);

  const handleChange = useCallback((locale: 'en' | 'hi', path: string, value: string) => {
    setContent((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        [locale]: {
          ...prev[locale],
          [activeSection]: setNestedValue(prev[locale][activeSection] ?? {}, path, value),
        },
      };
    });
    setDirty(true);
    setSaveMsg('');
  }, [activeSection]);

  const save = async () => {
    if (!content) return;
    setSaving(true);
    try {
      const res = await fetch('/api/admin/content', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-token': token,
        },
        body: JSON.stringify(content),
      });
      if (res.ok) {
        setDirty(false);
        setSaveMsg('✓ Saved');
        setTimeout(() => setSaveMsg(''), 3000);
      } else {
        setSaveMsg('⚠ Save failed');
      }
    } catch {
      setSaveMsg('⚠ Network error');
    } finally {
      setSaving(false);
    }
  };

  const sectionLabel = SECTIONS.find((s) => s.key === activeSection)?.label ?? activeSection;
  const sectionIcon  = SECTIONS.find((s) => s.key === activeSection)?.icon ?? '';

  return (
    <div
      style={{
        display: 'flex',
        minHeight: '100vh',
        fontFamily: 'Inter, sans-serif',
        background: '#F5F0E8',
      }}
    >
      {/* ── Sidebar ───────────────────────────────────────────── */}
      <aside
        style={{
          width: '220px',
          background: '#100800',
          display: 'flex',
          flexDirection: 'column',
          flexShrink: 0,
          minHeight: '100vh',
          position: 'sticky',
          top: 0,
          height: '100vh',
          overflowY: 'auto',
        }}
      >
        {/* Logo */}
        <div
          style={{
            padding: '1.25rem 1.25rem 1rem',
            borderBottom: '1px solid rgba(197,155,39,0.15)',
          }}
        >
          <div style={{ color: '#C59B27', fontSize: '1.6rem', lineHeight: 1 }}>ॐ</div>
          <div style={{ color: '#fff', fontSize: '0.85rem', fontWeight: 600, marginTop: '0.3rem' }}>
            Admin Panel
          </div>
          <div style={{ color: '#5C4033', fontSize: '0.7rem', marginTop: '0.1rem' }}>Sanatan AI</div>
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, paddingTop: '0.5rem' }}>
          {SECTIONS.map((s) => {
            const isActive = activeSection === s.key;
            return (
              <button
                key={s.key}
                onClick={() => setActiveSection(s.key)}
                style={{
                  width: '100%',
                  textAlign: 'left',
                  padding: '0.6rem 1.25rem',
                  fontSize: '0.82rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.6rem',
                  background: isActive ? '#8B1A1A' : 'transparent',
                  color: isActive ? '#fff' : '#7A5C42',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'background 0.15s, color 0.15s',
                }}
                onMouseEnter={(e) => {
                  if (!isActive) {
                    (e.currentTarget as HTMLButtonElement).style.background = '#1E1005';
                    (e.currentTarget as HTMLButtonElement).style.color = '#BDA58A';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isActive) {
                    (e.currentTarget as HTMLButtonElement).style.background = 'transparent';
                    (e.currentTarget as HTMLButtonElement).style.color = '#7A5C42';
                  }
                }}
              >
                <span style={{ width: '18px', textAlign: 'center', fontSize: '0.9rem' }}>
                  {s.icon}
                </span>
                {s.label}
              </button>
            );
          })}
        </nav>

        {/* Logout */}
        <div style={{ padding: '1rem 1.25rem', borderTop: '1px solid rgba(197,155,39,0.12)' }}>
          <button
            onClick={onLogout}
            style={{
              width: '100%',
              background: 'transparent',
              border: '1px solid rgba(197,155,39,0.15)',
              color: '#5C4033',
              padding: '0.45rem',
              fontSize: '0.7rem',
              textTransform: 'uppercase',
              letterSpacing: '0.15em',
              cursor: 'pointer',
            }}
          >
            Logout
          </button>
        </div>
      </aside>

      {/* ── Main area ─────────────────────────────────────────── */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>

        {/* Top bar */}
        <header
          style={{
            height: '56px',
            background: '#fff',
            borderBottom: '1px solid rgba(197,155,39,0.2)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 2rem',
            flexShrink: 0,
            position: 'sticky',
            top: 0,
            zIndex: 10,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <span style={{ fontSize: '1rem' }}>{sectionIcon}</span>
            <span style={{ fontSize: '0.9rem', fontWeight: 600, color: '#1A0F05' }}>
              {sectionLabel}
            </span>
            {dirty && (
              <span
                style={{
                  fontSize: '0.7rem',
                  color: '#E45B1A',
                  background: 'rgba(228,91,26,0.08)',
                  padding: '0.2rem 0.5rem',
                  border: '1px solid rgba(228,91,26,0.2)',
                }}
              >
                Unsaved changes
              </span>
            )}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            {saveMsg && (
              <span
                style={{
                  fontSize: '0.8rem',
                  color: saveMsg.startsWith('✓') ? '#16a34a' : '#dc2626',
                }}
              >
                {saveMsg}
              </span>
            )}
            <button
              onClick={save}
              disabled={saving || !dirty}
              style={{
                background: saving || !dirty ? '#D4C4B0' : '#8B1A1A',
                color: saving || !dirty ? '#9A8A78' : '#fff',
                border: 'none',
                padding: '0.45rem 1.25rem',
                fontSize: '0.75rem',
                textTransform: 'uppercase',
                letterSpacing: '0.15em',
                cursor: saving || !dirty ? 'default' : 'pointer',
                transition: 'background 0.2s',
              }}
            >
              {saving ? 'Saving…' : 'Save Changes'}
            </button>
          </div>
        </header>

        {/* Editor area */}
        <main style={{ flex: 1, overflowY: 'auto', padding: '2rem 2.5rem' }}>
          {loading ? (
            <div style={{ color: '#9A7A5A', fontSize: '0.9rem', paddingTop: '3rem', textAlign: 'center' }}>
              <div style={{ fontSize: '1.5rem', marginBottom: '0.75rem' }}>ॐ</div>
              Loading content…
            </div>
          ) : loadError ? (
            <div
              style={{
                color: '#dc2626',
                background: '#fee2e2',
                padding: '1rem 1.5rem',
                border: '1px solid #fca5a5',
                fontSize: '0.875rem',
              }}
            >
              {loadError}
            </div>
          ) : content ? (
            <div style={{ maxWidth: '900px' }}>
              <SectionEditor
                sectionKey={activeSection}
                content={content}
                onChange={handleChange}
              />
            </div>
          ) : null}
        </main>

        {/* Footer */}
        <footer
          style={{
            padding: '0.75rem 2rem',
            background: '#fff',
            borderTop: '1px solid rgba(197,155,39,0.15)',
            fontSize: '0.7rem',
            color: '#BDA58A',
            flexShrink: 0,
          }}
        >
          Sanatan AI Admin · Om Sanatan Trust &amp; Blu Parrot · Changes are saved directly to{' '}
          <code style={{ fontFamily: 'monospace' }}>messages/</code>
        </footer>
      </div>
    </div>
  );
}

/* ─── Root Page ──────────────────────────────────────────────────── */
export default function AdminPage() {
  const [token, setToken] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);

  // Rehydrate from sessionStorage after mount
  useEffect(() => {
    const stored = sessionStorage.getItem('admin_token');
    if (stored) setToken(stored);
    setHydrated(true);
  }, []);

  const handleLogin = (t: string) => {
    sessionStorage.setItem('admin_token', t);
    setToken(t);
  };

  const handleLogout = () => {
    sessionStorage.removeItem('admin_token');
    setToken(null);
  };

  // Avoid flash of login screen before sessionStorage is read
  if (!hydrated) {
    return (
      <div
        style={{
          minHeight: '100vh',
          background: '#100800',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#C59B27',
          fontSize: '2rem',
        }}
      >
        ॐ
      </div>
    );
  }

  if (!token) return <LoginScreen onLogin={handleLogin} />;

  return <Dashboard token={token} onLogout={handleLogout} />;
}
