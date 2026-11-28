import { useEffect, useState } from 'react';
import { Monitor, Moon, ShieldCheck, Sun } from 'lucide-react';
import { getRuntimeConfig } from '@/lib/runtime-config';

type ThemePreference = 'system' | 'light' | 'dark';

const THEME_OPTIONS: Array<{ value: ThemePreference; label: string; Icon: typeof Sun }> = [
  { value: 'light', label: 'Light', Icon: Sun },
  { value: 'dark', label: 'Dark', Icon: Moon },
  { value: 'system', label: 'System', Icon: Monitor },
];

export function App() {
  const [theme, setTheme] = useState<ThemePreference>('system');
  const runtime = getRuntimeConfig();

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'system') {
      root.removeAttribute('data-theme');
    } else {
      root.setAttribute('data-theme', theme);
    }
  }, [theme]);

  return (
    <div className="min-h-screen px-6 py-10 md:px-12">
      <header className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-6">
        <div className="flex items-baseline gap-3">
          <span className="font-editorial text-3xl tracking-tight">Yeter</span>
          <span lang="he" dir="rtl" className="text-lg text-[var(--text-muted)]">
            יֶתֶר
          </span>
        </div>

        <nav aria-label="Appearance mode" className="flex items-center gap-2">
          {THEME_OPTIONS.map(({ value, label, Icon }) => {
            const active = theme === value;
            return (
              <button
                key={value}
                type="button"
                onClick={() => setTheme(value)}
                aria-pressed={active}
                className={`inline-flex min-h-12 min-w-12 items-center gap-2 rounded-lg border px-3 text-sm font-medium transition-colors ${
                  active
                    ? 'border-[var(--yeter-forest)] bg-[var(--bg-accent)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-surface)]'
                }`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                <span>{label}</span>
              </button>
            );
          })}
        </nav>
      </header>

      <main className="mx-auto mt-12 max-w-4xl space-y-8">
        <section className="space-y-4">
          <p className="inline-flex items-center gap-2 rounded-full bg-[var(--bg-accent)] px-3 py-1 text-xs font-medium tracking-wide uppercase">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            <span>Step 00 — Foundation Shell</span>
          </p>
          <h1 className="font-editorial text-4xl leading-tight md:text-5xl">
            Spoken today. Remembered tomorrow.
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-[var(--text-muted)]">
            A privacy-first, voice-first delivery ledger for rural businesses. Remember the promise,
            not the conversation.
          </p>
        </section>

        <section
          aria-label="Runtime status"
          className="grid gap-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 md:grid-cols-2"
        >
          <div>
            <h2 className="text-sm font-semibold tracking-wide uppercase text-[var(--text-muted)]">
              Operating Mode
            </h2>
            <p className="mt-2 text-lg font-medium">
              {runtime.mode === 'local'
                ? 'Mode A — Local Evaluation'
                : 'Mode B — Connected Workspace'}
            </p>
            <p className="mt-1 text-sm text-[var(--text-muted)]">
              {runtime.supabaseConfigured
                ? 'Optional Supabase environment variables detected.'
                : 'No cloud credentials required. Running in local-first mode.'}
            </p>
          </div>

          <div>
            <h2 className="text-sm font-semibold tracking-wide uppercase text-[var(--text-muted)]">
              Implementation Status
            </h2>
            <p className="mt-2 text-lg font-medium">Repository Initialized</p>
            <p className="mt-1 text-sm text-[var(--text-muted)]">
              Domain engine, voice parser, offline persistence, and reconciliation workflows are
              scheduled for upcoming steps.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
